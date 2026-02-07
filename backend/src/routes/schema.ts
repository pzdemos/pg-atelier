import { Router } from 'express';
import { z } from 'zod';
import { getPool } from '../services/pgPool';

const schema = z.object({ sessionId: z.string(), config: z.any().optional() });

export const schemaRouter = Router();

schemaRouter.post('/list', async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.message });

  const { sessionId, config } = parsed.data;
  if (!config) return res.json([]);

  const pool = getPool(sessionId, config);
  const sql = `select schemaname, tablename from pg_catalog.pg_tables where schemaname not in ('pg_catalog','information_schema') order by schemaname, tablename`;
  const result = await pool.query(sql);
  const grouped: Record<string, string[]> = {};
  result.rows.forEach((r) => {
    grouped[r.schemaname] = grouped[r.schemaname] || [];
    grouped[r.schemaname].push(r.tablename);
  });
  const tree = Object.entries(grouped).map(([schemaName, tables]) => ({
    name: schemaName,
    type: 'schema',
    children: tables.map((t) => ({ name: t, schema: schemaName, type: 'table' })),
  }));
  res.json(tree);
});
