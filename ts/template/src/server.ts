import express from 'express';
import { createSSETransport } from '@modelcontextprotocol/sdk/server/express.js';
import { mcpCore } from './core';
import { ENV, checkRequiredEnv } from './config';
import { logger } from './logger';
import { getHealthStatus } from './health';

export async function startServer() {
  checkRequiredEnv();
  const app = express();

  // SSE 传输绑定
  const sseTransport = createSSETransport({
    path: '/mcp',
    server: app,
  });

  // 连接 MCP 核心
  mcpCore.connect(sseTransport);

  // 健康检查
  app.get('/health', (_req, res) => {
    res.json(getHealthStatus());
  });

  // 启动服务
  app.listen(ENV.PORT, () => {
    logger.info(`✅ SSE 模式服务已启动: http://localhost:${ENV.PORT}/mcp`);
    logger.info(`   Health: http://localhost:${ENV.PORT}/health`);
  });
}
