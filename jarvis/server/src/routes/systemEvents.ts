import { Router } from 'express';
import { findAll } from '../db/client';

const router = Router();

// GET /api/system/events
router.get('/events', (req, res) => {
  let events = findAll('system_events');
  events.sort((a, b) => new Date(b.createdAt as string).getTime() - new Date(a.createdAt as string).getTime());
  const limit = Math.min(Number(req.query.limit) || 50, 200);
  res.json(events.slice(0, limit));
});

// GET /api/system/status
router.get('/status', (_req, res) => {
  res.json({
    status: 'operational',
    memoryUsage: { used: 2.4, total: 8, unit: 'GB' },
    connectors: { connected: 3, total: 3 },
    mode: 'local',
    version: '1.0.0',
    uptime: process.uptime(),
  });
});

export default router;
