import { Router } from 'express';
import { z } from 'zod';
import { testConnection } from '../services/pgPool';

const connectionSchema = z.object({
  name: z.string().optional(),
  host: z.string(),
  port: z.number().int(),
  user: z.string(),
  password: z.string(),
  database: z.string(),
  readonly: z.boolean().optional(),
});

export const connectionsRouter = Router();

connectionsRouter.post('/test', async (req, res) => {
  const parsed = connectionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, error: parsed.error.message });
  }
  try {
    const result = await testConnection(parsed.data);
    res.json(result);
  } catch (e: any) {
    res.status(500).json({ ok: false, error: e?.message });
  }
});
