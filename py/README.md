# Secure MCP Server

基于 Python 的生产级 MCP (Model Context Protocol) Server 脚手架，内置安全最佳实践。

## 安全特性

1. **文件系统沙箱**: 所有文件操作被严格限制在 `BASE_DIR` 内，防止路径遍历攻击。
2. **防时序攻击**: API Key 验证使用 `hmac.compare_digest` 确保常量时间比较。
3. **SQL 注入防御**: 数据库工具强制使用参数化查询，且仅允许 `SELECT` 操作。
4. **最小权限原则**: Docker 容器内使用非 root 用户运行。
5. **配置集中化**: 使用 `pydantic-settings` 统一管理环境变量。

## 快速开始

### 本地运行

```bash
# 安装依赖
pip install -e .

# 配置环境变量
cp .env.example .env
# 编辑 .env 填入你的配置

# 运行 MCP Server
python main.py
```

### Docker 运行

```bash
docker-compose up -d
```

## 项目结构

```
secure-mcp-server/
├── main.py              # FastMCP 主入口
├── config.py            # pydantic-settings 集中配置
├── auth.py              # hmac.compare_digest API Key 验证
├── tools/
│   ├── file_server.py   # 文件沙箱 Tool
│   └── db_server.py     # 参数化查询 DB Tool
├── Dockerfile           # 非 root 用户 + 安全配置
├── docker-compose.yml   # PostgreSQL + MCP Server
├── .github/workflows/   # Bandit + Safety CI 安全扫描
└── .env.example         # 环境变量模板
```

## 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| API_KEY | API 密钥（生产必改） | dev-secret-key |
| DATABASE_URL | PostgreSQL 连接串 | postgresql://... |
| BASE_DIR | 文件沙箱根目录 | /app/data |
| HOST | 监听地址 | 0.0.0.0 |
| PORT | 监听端口 | 8000 |
| LOG_LEVEL | 日志级别 | INFO |
