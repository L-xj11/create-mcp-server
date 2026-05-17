from mcp.server.fastmcp import FastMCP
from config import settings
from pathlib import Path

mcp = FastMCP("FileServer")

def resolve_safe_path(user_path: str) -> Path:
    """安全路径解析：确保解析后的绝对路径在 BASE_DIR 内部"""
    base_dir = settings.BASE_DIR.resolve()
    requested_path = (base_dir / user_path).resolve()

    try:
        requested_path.relative_to(base_dir)
    except ValueError:
        raise PermissionError(
            f"Access denied: Path '{user_path}' is outside of allowed directory."
        )

    return requested_path

@mcp.tool()
def read_file(path: str) -> str:
    """安全读取 BASE_DIR 内的文件"""
    safe_path = resolve_safe_path(path)
    if not safe_path.exists():
        return f"Error: File not found - {safe_path}"
    if not safe_path.is_file():
        return f"Error: Not a file - {safe_path}"
    return safe_path.read_text(encoding="utf-8")

@mcp.tool()
def write_file(path: str, content: str) -> str:
    """安全写入文件到 BASE_DIR"""
    safe_path = resolve_safe_path(path)
    safe_path.parent.mkdir(parents=True, exist_ok=True)
    safe_path.write_text(content, encoding="utf-8")
    return f"Successfully wrote to {safe_path}"
