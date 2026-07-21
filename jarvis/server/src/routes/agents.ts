import { Router } from 'express';
import { findAll, findById, update } from '../db/client';

const router = Router();

// GET /api/agents
router.get('/', (_req, res) => {
  const agents = findAll('agents');
  res.json(agents);
});

// GET /api/agents/:id
router.get('/:id', (req, res) => {
  const agent = findById('agents', req.params.id);
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json(agent);
});

// PATCH /api/agents/:id
router.patch('/:id', (req, res) => {
  const { status, currentTaskId } = req.body;
  const now = new Date().toISOString();
  const updated = update('agents', req.params.id, {
    ...(status !== undefined && { status }),
    ...(currentTaskId !== undefined && { currentTaskId }),
    lastActivityAt: now,
    updatedAt: now,
  });
  if (!updated) return res.status(404).json({ error: 'Agent not found' });
  res.json(updated);
});

export default router;
