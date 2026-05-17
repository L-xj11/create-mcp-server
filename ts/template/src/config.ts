import * as crypto from 'crypto';

export interface EnvConfig {
  API_KEY: string;
  DATABASE_URL: string;
  BASE_DIR: string;
  PORT: number;
  LOG_LEVEL: string;
}

function requireEnv(name: string, fallback?: string): string {
  const val = process.env[name] || fallback;
  if (!val) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return val;
}

export function loadConfig(): EnvConfig {
  return {
    API_KEY: requireEnv('API_KEY', 'dev-secret-key'),
    DATABASE_URL: requireEnv('DATABASE_URL', 'postgresql://user:pass@localhost:5432/db'),
    BASE_DIR: requireEnv('BASE_DIR', './file-sandbox'),
    PORT: parseInt(process.env.PORT || '3000', 10),
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  };
}

export function checkRequiredEnv(): void {
  const missing: string[] = [];
  if (!process.env.API_KEY) missing.push('API_KEY');
  if (!process.env.DATABASE_URL) missing.push('DATABASE_URL');
  if (missing.length > 0) {
    throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  }
}

// 时序安全比较，防止 API Key 爆破
export function validateApiKey(key: string): boolean {
  const config = loadConfig();
  try {
    return crypto.timingSafeEqual(
      Buffer.from(key),
      Buffer.from(config.API_KEY)
    );
  } catch {
    return false;
  }
}

export const ENV = loadConfig();
