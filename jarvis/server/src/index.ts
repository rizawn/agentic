import express from 'express';
import cors from 'cors';
import http from 'http';
import { createSchema } from './db/schema';
import { seedDatabase } from './db/seed';
import { setupWebSocket } from './websocket/logsSocket';
import agentsRouter from './routes/agents';
import tasksRouter from './routes/tasks';
import logsRouter from './routes/logs';
import metricsRouter from './routes/metrics';
import memoryRouter from './routes/memory';
import graphRouter from './routes/graph';
import systemEventsRouter from './routes/systemEvents';

const app = express();
const PORT = process.env.PORT || 4000;

// CORS origins are configurable for deployment via CORS_ORIGIN (comma-separated).
// Defaults to localhost for local dev.
const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// Behind a reverse proxy (Render/Railway/Fly/Nginx) so req.ip / secure cookies work.
app.set('trust proxy', 1);

// Middleware
app.use(cors({
  origin: corsOrigins,
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', name: 'JARVIS Server', version: '1.0.0' });
});

// API Routes
app.use('/api/agents', agentsRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/logs', logsRouter);
app.use('/api/metrics', metricsRouter);
app.use('/api/memory', memoryRouter);
app.use('/api/graph', graphRouter);
app.use('/api/system', systemEventsRouter);

// 404 for unknown API routes
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Central error handler — a thrown route must not crash the process
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Initialize database
createSchema();
seedDatabase();

// Create HTTP server and attach WebSocket
const server = http.createServer(app);
setupWebSocket(server);

// Graceful shutdown — platforms send SIGTERM on deploy/scale-down
function shutdown(signal: string) {
  console.log(`\n[${signal}] Shutting down gracefully...`);
  server.close(() => process.exit(0));
  // Force-exit if connections don't drain in time
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

server.listen(PORT, () => {
  console.log(`\n  ╔══════════════════════════════════════╗`);
  console.log(`  ║         JARVIS — Backend Server      ║`);
  console.log(`  ║    Agent Control Room API v1.0.0      ║`);
  console.log(`  ╠══════════════════════════════════════╣`);
  console.log(`  ║  REST API:  http://localhost:${PORT}     ║`);
  console.log(`  ║  WebSocket: ws://localhost:${PORT}/ws    ║`);
  console.log(`  ╚══════════════════════════════════════╝\n`);
});

export default app;
