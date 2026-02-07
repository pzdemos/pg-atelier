export type Connection = {
  id: string;
  name: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  readonly?: boolean;
  status?: 'connected' | 'disconnected' | 'connecting' | 'error';
};

export type SchemaNode = {
  name: string;
  schema?: string;
  type: 'table' | 'view' | 'function' | 'trigger' | 'sequence';
  children?: SchemaNode[];
};

export type QueryResult = {
  columns: string[];
  rows: Array<Record<string, unknown>>;
  timeMs?: number;
};

export type QueryHistoryItem = {
  id: string;
  sql: string;
  connectionId: string;
  createdAt: string;
  tags?: string[];
};
