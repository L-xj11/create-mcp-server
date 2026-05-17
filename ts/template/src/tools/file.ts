import { z } from 'zod';
import * as fs from 'fs';
import * as path from 'path';
import { ENV } from '../config';
import { logger } from '../logger';

function resolveSafePath(userPath: string): string {
  const baseDir = path.resolve(ENV.BASE_DIR);
  const requestedPath = path.resolve(baseDir, userPath);

  // 安全检查：必须在 BASE_DIR 内
  if (!requestedPath.startsWith(baseDir)) {
    throw new Error(`Access denied: Path '${userPath}' is outside of allowed directory`);
  }

  return requestedPath;
}

export const fileTools = [
  {
    name: 'read_file',
    description: '安全读取 BASE_DIR 内的文件',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '文件路径（相对于沙箱目录）' },
      },
      required: ['path'],
    },
    handler: async (args: { path: string }) => {
      const safePath = resolveSafePath(args.path);
      logger.info({ path: safePath }, 'Reading file');

      if (!fs.existsSync(safePath)) {
        return { error: `File not found: ${args.path}` };
      }
      if (!fs.statSync(safePath).isFile()) {
        return { error: `Not a file: ${args.path}` };
      }

      const content = fs.readFileSync(safePath, 'utf-8');
      return { path: args.path, content, size: content.length };
    },
  },
  {
    name: 'write_file',
    description: '安全写入文件到 BASE_DIR',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '文件路径（相对于沙箱目录）' },
        content: { type: 'string', description: '文件内容' },
      },
      required: ['path', 'content'],
    },
    handler: async (args: { path: string; content: string }) => {
      const safePath = resolveSafePath(args.path);
      logger.info({ path: safePath }, 'Writing file');

      fs.mkdirSync(path.dirname(safePath), { recursive: true });
      fs.writeFileSync(safePath, args.content, 'utf-8');
      return { path: args.path, size: args.content.length, status: 'written' };
    },
  },
  {
    name: 'list_files',
    description: '列出 BASE_DIR 内的文件',
    inputSchema: {
      type: 'object',
      properties: {
        dir: { type: 'string', description: '目录路径（相对于沙箱目录，默认根目录）' },
      },
    },
    handler: async (args: { dir?: string }) => {
      const safePath = resolveSafePath(args.dir || '.');
      logger.info({ path: safePath }, 'Listing directory');

      if (!fs.existsSync(safePath)) {
        return { error: `Directory not found: ${args.dir || '.'}` };
      }

      const entries = fs.readdirSync(safePath);
      return { directory: args.dir || '.', files: entries };
    },
  },
];
