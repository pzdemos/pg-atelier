import { Router } from 'express';
import { z } from 'zod';
import { getPool } from '../services/pgPool';

const runSchema = z.object({
  sessionId: z.string(),
  sql: z.string(),
  limit: z.number().optional(),
  offset: z.number().optional(),
  config: z.any().optional(),
});

export const queryRouter = Router();

queryRouter.post('/run', async (req, res) => {
  const parsed = runSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.message });
  const { sessionId, sql, limit, offset, config } = parsed.data;

  // 如果未传入连接配置，返回示例数据以便前端演示
  if (!config) {
    return res.json({
      columns: ['demo'],
      rows: [{ demo: '未绑定真实连接，需传入 config 才能执行' }],
      timeMs: 0,
    });
  }

  const pool = getPool(sessionId, config);
  const start = Date.now();
  const paginatedSql = limit ? `${sql} limit ${limit} offset ${offset || 0}` : sql;
  try {
    const result = await pool.query(paginatedSql);
    res.json({
      columns: result.fields.map((f) => f.name),
      rows: result.rows,
      timeMs: Date.now() - start,
    });
  } catch (e: any) {
    res.status(500).json({ error: e?.message });
  }
});
