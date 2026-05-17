# create-mcp-server

生产级 MCP (Model Context Protocol) Server 脚手架。Python + TypeScript 双版本，三分钟跑起来。

## 版本

| 版本 | 目录 | 技术栈 |
|------|------|--------|
| Python | `py/` | FastAPI + pydantic-settings + psycopg2 + mcp |
| TypeScript | `ts/` | Express + @modelcontextprotocol/sdk + pino + zod |

## 核心特性

- API Key 认证（防时序攻击）
- 结构化日志
- 健康检查端点
- Docker + docker-compose 一键部署
- GitHub CI 自动测试
- 双传输协议：HTTP + STDIO

## 快速开始

### Python 版

```bash
cd py
pip install -e .
cp .env.example .env
python main.py
```

### TypeScript 版

```bash
cd ts
npm install
cp .env.example .env
npm run dev
```

## 许可证

MIT
