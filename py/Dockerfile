FROM python:3.11-slim

WORKDIR /app

# 创建非 root 用户（安全最佳实践）
RUN useradd -m -u 1000 mcpuser

# 设置环境变量
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    BASE_DIR=/app/data

# 创建数据目录并赋予权限
RUN mkdir -p /app/data && chown -R mcpuser:mcpuser /app

# 复制依赖并安装
COPY pyproject.toml .
RUN pip install --no-cache-dir -e .

# 复制应用代码
COPY . .

# 切换到非 root 用户
USER mcpuser

# 启动服务
CMD ["python", "main.py"]
