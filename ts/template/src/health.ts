import { ENV } from './config';

export interface HealthStatus {
  status: 'ok' | 'degraded' | 'error';
  service: string;
  uptime: number;
  timestamp: string;
  version: string;
}

const startTime = Date.now();

export function getHealthStatus(): HealthStatus {
  return {
    status: 'ok',
    service: 'mcp-server',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  };
}
