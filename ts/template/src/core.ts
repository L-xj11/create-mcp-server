import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { postgresTools } from './tools/postgres';
import { fileTools } from './tools/file';
import { validateApiKey } from './config';

export function createMcpCore() {
  const server = new McpServer({
    name: 'Secure-MCP-Server',
    version: '1.0.0',
  });

  // 全局认证中间件
  server.use(async (ctx, next) => {
    const apiKey = ctx.request.headers['x-api-key'] as string;
    if (!validateApiKey(apiKey)) {
      throw new Error('未授权：无效的 API Key');
    }
    await next();
  });

  // 注册全部工具
  [...postgresTools, ...fileTools].forEach(tool => {
    server.tool(
      tool.name,
      tool.description,
      tool.inputSchema,
      tool.handler
    );
  });

  return server;
}

export const mcpCore = createMcpCore();
