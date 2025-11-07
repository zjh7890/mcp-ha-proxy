# mcp-ha-proxy 使用说明

## ✅ 问题已解决

`mcp-ha-proxy@0.1.2` 使用 esbuild 打包所有依赖，完全正常工作！

## 📦 安装

### 方式 1：全局安装（推荐）

```bash
npm install -g mcp-ha-proxy
```

### 方式 2：使用 npx（可能有缓存问题）

```bash
npx mcp-ha-proxy@0.1.2 --url http://localhost:3000
```

注意：如果 npx 有缓存问题，请使用全局安装方式。

## 🚀 使用

### 命令行使用

```bash
# 基础使用
mcp-ha-proxy --url http://127.0.0.1:12306/mcp

# 带超时配置
mcp-ha-proxy --url http://127.0.0.1:12306/mcp --timeout 60000

# 带日志
mcp-ha-proxy --url http://127.0.0.1:12306/mcp --log-path ./logs/proxy.log
```

### 在 Cursor 中配置

编辑 `~/.cursor/mcp.json`:

**方式 1：使用全局安装的命令（推荐）**

```json
{
  "mcpServers": {
    "remote-mcp": {
      "command": "/Users/你的用户名/.nvm/versions/node/v22.21.1/bin/mcp-ha-proxy",
      "args": ["--url", "http://127.0.0.1:12306/mcp"]
    }
  }
}
```

找到你的安装路径：
```bash
which mcp-ha-proxy
# 输出：/Users/zjh/.nvm/versions/node/v22.21.1/bin/mcp-ha-proxy
```

**方式 2：使用 npx**

```json
{
  "mcpServers": {
    "remote-mcp": {
      "command": "npx",
      "args": ["-y", "mcp-ha-proxy@0.1.2", "--url", "http://127.0.0.1:12306/mcp"]
    }
  }
}
```

## ✨ 版本历史

### v0.1.2（当前版本，推荐）
- ✅ 使用 esbuild 打包所有依赖
- ✅ 解决 npx 依赖解析问题
- ✅ 包大小：250KB（打包后）
- ✅ 完全正常工作

### v0.1.1
- ❌ 锁定 SDK 版本但仍有依赖问题

### v0.1.0
- ❌ 初始版本，npx 有依赖解析问题

## 🧪 测试

```bash
# 安装
npm install -g mcp-ha-proxy@0.1.2

# 测试
mcp-ha-proxy --help

# 实际运行（需要上游 MCP 服务器）
mcp-ha-proxy --url http://127.0.0.1:12306/mcp
```

## 📊 技术细节

- **依赖打包**：使用 esbuild 将所有依赖打包到单文件
- **包大小**：250KB（压缩后），506KB（源码）
- **Node 版本**：>= 18.0.0
- **依赖**：@modelcontextprotocol/sdk@1.21.0（打包）

## 🎯 当前配置

您的 Cursor 配置（`~/.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "remote-mcp": {
      "command": "/Users/zjh/.nvm/versions/node/v22.21.1/bin/mcp-ha-proxy",
      "args": ["--url", "http://127.0.0.1:12306/mcp"]
    }
  }
}
```

✅ 配置正确，重启 Cursor 即可使用！

## 🔧 故障排除

### 问题：npx 提示 "command not found"

**原因**：npx 缓存或依赖解析问题

**解决方案**：
```bash
# 清理 npx 缓存
npx clear-npx-cache

# 使用全局安装
npm install -g mcp-ha-proxy@0.1.2

# 更新 Cursor 配置使用完整路径
which mcp-ha-proxy  # 复制输出路径到配置
```

### 问题：连接失败

**检查**：
1. 上游 MCP 服务器是否运行
2. URL 是否正确
3. 查看日志（使用 --log-path 参数）

### 问题：Cursor 无法加载

**解决**：
1. 确认 mcp-ha-proxy 已全局安装
2. 使用 `which mcp-ha-proxy` 获取完整路径
3. 在 mcp.json 中使用完整路径
4. 重启 Cursor

## 📝 开发

```bash
cd /Users/zjh/Code/mcp-ha-proxy

# 安装依赖
npm install

# 构建
npm run build

# 本地测试
node dist/index.js --url http://127.0.0.1:12306/mcp

# 发布新版本
npm version patch  # 或 minor, major
npm publish
```

---

**发布时间**：2025-11-07  
**当前版本**：0.1.2  
**状态**：✅ 完全正常工作
