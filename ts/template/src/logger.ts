import pino from 'pino';
import { ENV } from './config';

export const logger = pino({
  level: ENV.LOG_LEVEL,
  transport: {
    target: 'pino/file',
    options: { destination: 1 }, // stdout
  },
});
