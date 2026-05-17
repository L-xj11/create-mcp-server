FROM node:20-alpine

WORKDIR /app

# 创建非 root 用户
RUN addgroup -g 1000 mcpuser && adduser -u 1000 -G mcpuser -s /bin/sh -D mcpuser

# 创建文件沙箱目录
RUN mkdir -p /app/data && chown -R mcpuser:mcpuser /app

# 复制依赖并安装
COPY package.json .
RUN npm install --production

# 复制应用代码
COPY . .
RUN npm run build

# 切换到非 root 用户
USER mcpuser

# 环境变量
ENV BASE_DIR=/app/data
ENV MCP_MODE=sse

EXPOSE 3000

CMD ["node", "dist/index.js"]
