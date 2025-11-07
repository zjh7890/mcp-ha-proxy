#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import {
  CallToolRequestSchema,
  CallToolResult,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { logger } from './logger.js';

interface Config {
  url: string;
  timeout: number;
}

let mcpClient: Client | null = null;
let config: Config;

// Parse command line arguments
const parseArgs = (): Config => {
  const args = process.argv.slice(2);
  const result: Partial<Config> = {
    timeout: 120000, // Default 2 minutes
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === '--url' && i + 1 < args.length) {
      result.url = args[++i];
    } else if (arg === '--timeout' && i + 1 < args.length) {
      result.timeout = parseInt(args[++i], 10);
    } else if (arg === '--log-path' && i + 1 < args.length) {
      logger.setLogPath(args[++i]);
    } else if (arg === '--help' || arg === '-h') {
      console.log(`
mcp-ha-proxy - MCP Stdio to Streamable HTTP Proxy

Usage:
  npx mcp-ha-proxy --url <url> [options]

Options:
  --url <url>          MCP server URL (required)
  --timeout <ms>       Request timeout in milliseconds (default: 120000)
  --log-path <path>    Log file path (optional, logging disabled if not set)
  --help, -h           Show this help message

Example:
  npx mcp-ha-proxy --url http://localhost:3000
  npx mcp-ha-proxy --url http://localhost:3000 --timeout 60000 --log-path ./logs/mcp.log
`);
      process.exit(0);
    }
  }

  if (!result.url) {
    console.error('Error: --url is required');
    console.error('Run with --help for usage information');
    process.exit(1);
  }

  return result as Config;
};

// Ensure MCP client connection with auto-reconnect
const ensureMcpClient = async (): Promise<Client> => {
  try {
    if (mcpClient) {
      try {
        await mcpClient.ping();
        return mcpClient;
      } catch (pingError) {
        logger.warn('MCP client ping failed, reconnecting...');
        mcpClient.close();
        mcpClient = null;
      }
    }

    logger.info(`Connecting to MCP server at ${config.url}`);
    mcpClient = new Client(
      { name: 'mcp-ha-proxy', version: '0.1.0' },
      { capabilities: {} }
    );
    
    const transport = new StreamableHTTPClientTransport(new URL(config.url), {});
    await mcpClient.connect(transport);
    
    logger.info('Successfully connected to MCP server');
    return mcpClient;
  } catch (error) {
    mcpClient?.close();
    mcpClient = null;
    logger.error(`Failed to connect to MCP server: ${error}`);
    throw error;
  }
};

// Setup request handlers
const setupServer = (server: Server) => {
  // List tools handler
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    try {
      logger.debug('Handling list tools request');
      const client = await ensureMcpClient();
      const result = await client.listTools();
      logger.info(`List tools successful, found ${result.tools?.length || 0} tools`);
      return result;
    } catch (error: any) {
      logger.error(`Error listing tools: ${error}`);
      return { tools: [] };
    }
  });

  // Call tool handler
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
      const { name, arguments: args } = request.params;
      logger.debug(`Calling tool: ${name}`);
      
      const client = await ensureMcpClient();
      const result = await client.callTool(
        { name, arguments: args || {} },
        undefined,
        { timeout: config.timeout }
      );
      
      logger.info(`Tool call successful: ${name}`);
      return result as CallToolResult;
    } catch (error: any) {
      logger.error(`Error calling tool ${request.params.name}: ${error.message}`);
      return {
        content: [
          {
            type: 'text',
            text: `Error calling tool: ${error.message}`,
          },
        ],
        isError: true,
      };
    }
  });

  // List resources handler
  server.setRequestHandler(ListResourcesRequestSchema, async () => {
    try {
      logger.debug('Handling list resources request');
      const client = await ensureMcpClient();
      const result = await client.listResources();
      logger.info(`List resources successful, found ${result.resources?.length || 0} resources`);
      return result;
    } catch (error: any) {
      logger.error(`Error listing resources: ${error}`);
      return { resources: [] };
    }
  });

  // Read resource handler
  server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    try {
      logger.debug(`Reading resource: ${request.params.uri}`);
      const client = await ensureMcpClient();
      const result = await client.readResource(request.params);
      logger.info(`Read resource successful: ${request.params.uri}`);
      return result;
    } catch (error: any) {
      logger.error(`Error reading resource ${request.params.uri}: ${error}`);
      throw error;
    }
  });

  // List prompts handler
  server.setRequestHandler(ListPromptsRequestSchema, async () => {
    try {
      logger.debug('Handling list prompts request');
      const client = await ensureMcpClient();
      const result = await client.listPrompts();
      logger.info(`List prompts successful, found ${result.prompts?.length || 0} prompts`);
      return result;
    } catch (error: any) {
      logger.error(`Error listing prompts: ${error}`);
      return { prompts: [] };
    }
  });

  // Get prompt handler
  server.setRequestHandler(GetPromptRequestSchema, async (request) => {
    try {
      logger.debug(`Getting prompt: ${request.params.name}`);
      const client = await ensureMcpClient();
      const result = await client.getPrompt(request.params);
      logger.info(`Get prompt successful: ${request.params.name}`);
      return result;
    } catch (error: any) {
      logger.error(`Error getting prompt ${request.params.name}: ${error}`);
      throw error;
    }
  });
};

// Main function
async function main() {
  // Parse configuration
  config = parseArgs();
  
  logger.info('Starting mcp-ha-proxy');
  logger.info(`Target MCP server: ${config.url}`);
  logger.info(`Timeout: ${config.timeout}ms`);

  // Create MCP server
  const server = new Server(
    {
      name: 'mcp-ha-proxy',
      version: '0.1.0',
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
    }
  );

  setupServer(server);

  // Connect to stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  logger.info('mcp-ha-proxy started successfully');

  // Cleanup on exit
  process.on('SIGINT', () => {
    logger.info('Shutting down mcp-ha-proxy');
    mcpClient?.close();
    logger.close();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    logger.info('Shutting down mcp-ha-proxy');
    mcpClient?.close();
    logger.close();
    process.exit(0);
  });
}

main().catch((error) => {
  logger.error(`Fatal error in mcp-ha-proxy: ${error}`);
  logger.close();
  process.exit(1);
});
