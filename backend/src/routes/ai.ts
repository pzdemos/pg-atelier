import { Router } from 'express';
import { z } from 'zod';

export const aiRouter = Router();

aiRouter.post('/sql', (req, res) => {
  const body = z.object({ prompt: z.string() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: body.error.message });
  // TODO: integrate real LLM provider. Placeholder just echoes SELECT.
  const sql = `-- TODO: AI 生成 SQL\nSELECT 1 WHERE '${body.data.prompt.replace(/'/g, "''")}' IS NOT NULL;`;
  res.json({ sql, warnings: ['示例返回，请接入 AI 服务端点'] });
});

aiRouter.post('/explain', (req, res) => {
  const body = z.object({ sql: z.string() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: body.error.message });
  res.json({ explanation: '示例解释：此处返回 SQL 语义说明，需对接 AI。' });
});

aiRouter.post('/optimize', (req, res) => {
  const body = z.object({ sql: z.string() }).safeParse(req.body);
  if (!body.success) return res.status(400).json({ error: body.error.message });
  res.json({ suggestion: '示例优化：添加合适索引或 WHERE 条件。' });
});
