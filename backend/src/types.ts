export type ConnectionConfig = {
  name?: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  readonly?: boolean;
  sslmode?: string;
  channel_binding?: string;
};
