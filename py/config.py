from pydantic_settings import BaseSettings
from pathlib import Path

class Settings(BaseSettings):
    # 基础配置
    APP_NAME: str = "SecureMCP"
    LOG_LEVEL: str = "INFO"

    # 安全配置
    API_KEY: str = "dev-secret-key"  # 生产环境请通过环境变量注入
    BASE_DIR: Path = Path("/app/data")  # 文件系统沙箱根目录

    # 数据库配置
    DATABASE_URL: str = "postgresql://user:pass@localhost:5432/db"

    # 服务配置
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()
