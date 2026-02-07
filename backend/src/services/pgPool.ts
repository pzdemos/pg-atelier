import { Pool } from 'pg';
import { ConnectionConfig } from '../types';

const pools = new Map<string, Pool>();

function buildPool(config: ConnectionConfig) {
  return new Pool({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: config.database,
    ssl: { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 30_000,
  });
}

export function getPool(key: string, config: ConnectionConfig) {
  if (!pools.has(key)) {
    pools.set(key, buildPool(config));
  }
  return pools.get(key)!;
}

export async function testConnection(config: ConnectionConfig) {
  const pool = buildPool(config);
  try {
    const start = Date.now();
    await pool.query('select 1');
    return { ok: true, latency: Date.now() - start };
  } finally {
    await pool.end();
  }
}
