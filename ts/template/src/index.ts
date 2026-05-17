import { startServer } from './server';
import { startStdio } from './stdio';
import { logger } from './logger';

const mode = process.argv[2] || process.env.MCP_MODE || 'stdio';

(async () => {
  try {
    if (mode === 'sse' || mode === 'http') {
      await startServer();
    } else {
      await startStdio();
    }
  } catch (err) {
    logger.error({ err }, '❌ 启动失败');
    process.exit(1);
  }
})();
