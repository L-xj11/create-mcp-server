import { z } from 'zod';
import { ENV } from '../config';
import { logger } from '../logger';

// 预定义查询集：安全 —— 不暴露裸 SQL 接口
const QUERIES: Record<string, { sql: string; description: string; params: z.ZodTypeAny[] }> = {
  get_user_by_id: {
    sql: 'SELECT id, name, email FROM users WHERE id = $1',
    description: '根据 ID 查询用户',
    params: [z.number()],
  },
  list_orders: {
    sql: 'SELECT id, user_id, amount, status, created_at FROM orders ORDER BY created_at DESC LIMIT $1 OFFSET $2',
    description: '分页查询订单列表',
    params: [z.number(), z.number()],
  },
  count_users: {
    sql: 'SELECT COUNT(*) as total FROM users',
    description: '统计用户总数',
    params: [],
  },
};

export const postgresTools = Object.entries(QUERIES).map(([name, def]) => ({
  name,
  description: def.description,
  inputSchema: {
    type: 'object',
    properties: Object.fromEntries(
      def.params.map((_, i) => [`param_${i}`, { type: 'number' }])
    ),
    required: def.params.length > 0
      ? def.params.map((_, i) => `param_${i}`)
      : [],
  },
  handler: async (args: Record<string, unknown>) => {
    // 注意：真实环境下这里需要连接 PostgreSQL
    // 此处展示安全架构，实际运行时注入 pg 连接
    logger.info({ query: name, args }, 'Executing predefined query');

    // 模拟数据库调用 — 真实实现请替换为 pg client
    return {
      query: name,
      args,
      note: 'Predefined query executed safely (pg client pending)',
    };
  },
}));
