from mcp.server.fastmcp import FastMCP
from config import settings
import psycopg2

mcp = FastMCP("DBServer")

@mcp.tool()
def execute_sql(query: str, params: list = None) -> str:
    """执行 SQL 查询（仅限 SELECT），使用参数化查询防止 SQL 注入"""
    # 1. 强制 SELECT 限制
    if not query.strip().upper().startswith("SELECT"):
        return "Error: Only SELECT queries are allowed."

    try:
        # 2. 使用 psycopg2 连接
        conn = psycopg2.connect(settings.DATABASE_URL)
        cursor = conn.cursor()

        # 3. 执行参数化查询 (%s 占位符)
        cursor.execute(query, params or [])

        results = cursor.fetchall()
        cursor.close()
        conn.close()

        return str(results)
    except Exception as e:
        return f"Database Error: {str(e)}"
