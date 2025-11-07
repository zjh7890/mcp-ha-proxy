# 🎉 mcp-ha-proxy 发布成功！

## 📦 包信息

- **包名**: `mcp-ha-proxy`
- **版本**: `0.1.0`
- **作者**: zjh7890
- **License**: MIT
- **大小**: 6.7 kB (压缩后)
- **npm 地址**: https://www.npmjs.com/package/mcp-ha-proxy

## 🚀 使用方法

### 1. 基础使用
```bash
npx mcp-ha-proxy --url http://localhost:3000
```

### 2. 带超时配置
```bash
npx mcp-ha-proxy --url http://localhost:3000 --timeout 60000
```

### 3. 带日志输出
```bash
npx mcp-ha-proxy --url http://localhost:3000 --log-path ./logs/mcp.log
```

### 4. 在 Cursor 中配置

编辑 `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "my-remote-mcp": {
      "command": "npx",
      "args": [
        "mcp-ha-proxy",
        "--url",
        "http://localhost:3000"
      ]
    }
  }
}
```

## ✨ 主要特性

- ✅ 单个上游 MCP 服务器代理
- ✅ 自动重连机制（健康检查）
- ✅ 可选的日志输出（只在设置 --log-path 时启用）
- ✅ 可配置的超时时间（默认 120 秒）
- ✅ 支持所有 MCP 协议：tools、resources、prompts
- ✅ 轻量级，依赖少

## 📁 项目结构

```
mcp-ha-proxy/
├── src/
│   ├── index.ts       # 主入口文件
│   └── logger.ts      # 日志模块
├── dist/              # 编译输出
├── package.json
├── tsconfig.json
├── README.md
├── LICENSE
└── .gitignore
```

## 🔧 本地开发

```bash
cd /Users/zjh/Code/mcp-ha-proxy

# 安装依赖
npm install

# 构建
npm run build

# 本地测试
node dist/index.js --url http://localhost:3000
```

## 📝 更新版本

```bash
# 修改版本号
npm version patch  # 0.1.0 -> 0.1.1
npm version minor  # 0.1.0 -> 0.2.0
npm version major  # 0.1.0 -> 1.0.0

# 发布新版本
npm publish
```

## 🌐 相关链接

- npm 包地址: https://www.npmjs.com/package/mcp-ha-proxy
- 本地项目路径: /Users/zjh/Code/mcp-ha-proxy

## 📌 注意事项

1. **首次使用**: 刚发布后可能需要等待几分钟 npm CDN 同步
2. **日志**: 只有设置了 `--log-path` 才会写入日志，不设置则不输出任何日志
3. **超时**: 默认超时 120 秒，可以根据需要调整
4. **Node 版本**: 需要 Node.js >= 18.0.0

## 🎯 下一步计划

可以考虑的功能扩展：
- [ ] 支持多个上游服务器（故障转移）
- [ ] 添加性能监控和统计
- [ ] 支持请求重试策略
- [ ] 添加请求/响应拦截器
- [ ] 支持配置文件
- [ ] 添加测试用例

---

发布时间: 2025-11-07
