import { Router } from 'express';
import { findAll, findWhere, insert } from '../db/client';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// GET /api/logs
router.get('/', (req, res) => {
  const { taskId, agentId, level, limit } = req.query;
  let logs = findAll('logs');

  if (taskId) logs = logs.filter((l) => l.taskId === taskId);
  if (agentId) logs = logs.filter((l) => l.agentId === agentId);
  if (level) logs = logs.filter((l) => l.level === level);

  // Sort by timestamp ascending
  logs.sort((a, b) => new Date(a.timestamp as string).getTime() - new Date(b.timestamp as string).getTime());

  const maxLogs = Math.min(Number(limit) || 200, 1000);
  res.json(logs.slice(-maxLogs));
});

// POST /api/logs
router.post('/', (req, res) => {
  const { taskId, agentId, level, message, metadata } = req.body;
  const id = uuidv4();
  const now = new Date().toISOString();

  insert('logs', {
    id, taskId: taskId || null, agentId: agentId || null,
    level: level || 'info', message, timestamp: now,
    metadataJson: metadata ? JSON.stringify(metadata) : null,
  });

  res.status(201).json({ id, timestamp: now });
});

export default router;
