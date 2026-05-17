# MCP Server (TypeScript)

生产级 MCP (Model Context Protocol) Server 脚手架，TypeScript 实现，支持 SSE 和 STDIO 双模式。

## 安全特性

1. **预定义查询**: 不暴露裸 SQL，只通过命名工具执行预设查询
2. **文件系统沙箱**: 所有文件操作限制在 `BASE_DIR` 内
3. **时序安全**: API Key 使用 `crypto.timingSafeEqual` 验证
4. **架构解耦**: MCP 核心与传输层分离，支持多协议

## 快速开始

```bash
# 安装依赖
npm install

# STDIO 模式（默认）
npm run dev

# SSE / HTTP 模式
npm run dev:sse
```

## 项目结构

```
src/
├── index.ts       # 统一入口（根据 MCP_MODE 切换）
├── core.ts        # MCP 核心 + Tool 注册
├── server.ts      # Express/SSE 适配
├── stdio.ts       # STDIO 模式
├── config.ts      # 环境变量 + 时序安全比较
├── logger.ts      # Pino 日志
├── health.ts      # /health 健康检查
└── tools/
    ├── file.ts       # 沙箱文件操作
    └── postgres.ts   # 预定义查询
```

## 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| API_KEY | API 密钥（生产必改） | dev-secret-key |
| DATABASE_URL | PostgreSQL 连接串 | postgresql://... |
| BASE_DIR | 文件沙箱根目录 | ./data |
| PORT | 监听端口 | 3000 |
| LOG_LEVEL | 日志级别 | info |
| MCP_MODE | 模式(stdio/sse) | stdio |
