from fastapi import Header, HTTPException, status
from config import settings
import hmac

async def verify_api_key(x_api_key: str = Header(...)):
    """使用 hmac.compare_digest 防范时序攻击"""
    if not x_api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing API Key"
        )

    # 常量时间比较，防止响应时间差推测 API Key
    if not hmac.compare_digest(x_api_key, settings.API_KEY):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid API Key"
        )
