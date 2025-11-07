import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({ name: 'test', version: '1.0.0' }, { capabilities: {} });

const transport = new StdioClientTransport({
  command: 'mcp-ha-proxy',
  args: ['--url', 'http://127.0.0.1:12306/mcp']
});

try {
  console.log('✅ 使用全局安装的 mcp-ha-proxy 连接中...');
  await client.connect(transport);
  console.log('✅ 已连接！');
  
  const tools = await client.listTools();
  console.log(`✅ 成功！找到 ${tools.tools?.length || 0} 个工具`);
  
  console.log('\n🎉 mcp-ha-proxy@0.1.2 完全正常工作！');
} catch (error) {
  console.error('❌ 错误:', error.message);
  process.exit(1);
} finally {
  await client.close();
  process.exit(0);
}
