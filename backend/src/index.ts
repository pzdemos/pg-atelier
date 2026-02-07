import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { json } from 'express';
import { connectionsRouter } from './routes/connections';
import { schemaRouter } from './routes/schema';
import { queryRouter } from './routes/query';
import { aiRouter } from './routes/ai';

const app = express();
app.use(cors());
app.use(json());

app.get('/health', (_req, res) => res.json({ ok: true, uptime: process.uptime() }));
app.use('/connections', connectionsRouter);
app.use('/schema', schemaRouter);
app.use('/query', queryRouter);
app.use('/ai', aiRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
