import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { mcpCore } from './core';
import { checkRequiredEnv } from './config';
import { logger } from './logger';

export async function startStdio() {
  checkRequiredEnv();
  const transport = new StdioServerTransport();
  await mcpCore.connect(transport);
  logger.info('✅ STDIO 模式已启动');
}
