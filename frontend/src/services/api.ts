import axios from 'axios';
import { QueryResult, SchemaNode, Connection } from '../types';

const client = axios.create({ baseURL: 'http://localhost:4000' });

export async function testConnection(payload: Record<string, unknown>) {
  const { data } = await client.post('/connections/test', payload);
  return data as { ok: boolean; latency?: number };
}

export async function fetchSchema(sessionId: string, config?: Connection) {
  const { data } = await client.post('/schema/list', { sessionId, config });
  return data as SchemaNode[];
}

export async function runQuery(
  sessionId: string,
  sql: string,
  pagination?: { limit?: number; offset?: number },
  config?: Connection
) {
  const { data } = await client.post('/query/run', { sessionId, sql, ...pagination, config });
  return data as QueryResult;
}

export async function aiToSql(prompt: string, schema?: SchemaNode[]) {
  const { data } = await client.post('/ai/sql', { prompt, schema });
  return data as { sql: string; warnings?: string[] };
}

export async function explainSql(sql: string) {
  const { data } = await client.post('/ai/explain', { sql });
  return data as { explanation: string };
}

export async function optimizeSql(sql: string) {
  const { data } = await client.post('/ai/optimize', { sql });
  return data as { suggestion: string };
}
