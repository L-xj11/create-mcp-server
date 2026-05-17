from mcp.server.fastmcp import FastMCP
from config import settings
from tools import file_server, db_server

# 创建主 MCP 服务
mcp = FastMCP(settings.APP_NAME)

@mcp.tool()
def get_server_info():
    """获取服务器基本信息"""
    return {
        "app_name": settings.APP_NAME,
        "base_dir": str(settings.BASE_DIR),
        "log_level": settings.LOG_LEVEL
    }

def main():
    mcp.run()

if __name__ == "__main__":
    main()
