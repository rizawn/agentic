import { Router } from 'express';
import { findAll, findById, insert, update } from '../db/client';
import { v4 as uuidv4 } from 'uuid';
import { startMockTaskRunner, stopMockTaskRunner } from '../services/mockTaskRunner';
import { broadcast } from '../websocket/logsSocket';

const router = Router();

// GET /api/tasks
router.get('/', (req, res) => {
  let tasks = findAll('tasks');
  const { status, agentId } = req.query;
  if (status) tasks = tasks.filter((t) => t.status === status);
  if (agentId) tasks = tasks.filter((t) => t.agentId === agentId);
  // Sort by createdAt descending
  tasks.sort((a, b) => new Date(b.createdAt as string).getTime() - new Date(a.createdAt as string).getTime());
  res.json(tasks);
});

// GET /api/tasks/:id
router.get('/:id', (req, res) => {
  const task = findById('tasks', req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// POST /api/tasks
router.post('/', (req, res) => {
  const { title, description, agentId, priority, memoryMode, permissionMode, workspacePath } = req.body;
  if (!title || !agentId) return res.status(400).json({ error: 'Title and agentId are required' });

  const id = `task_${uuidv4().slice(0, 8)}`;
  const now = new Date().toISOString();
  const resolvedAgent = agentId === 'auto' ? 'claude-code' : agentId;

  const task = {
    id, title, description: description || '', agentId: resolvedAgent,
    status: 'queued', priority: priority || 'medium', progress: 0,
    memoryMode: memoryMode || 'none', permissionMode: permissionMode || 'ask-before-write',
    workspacePath: workspacePath || '', createdAt: now,
  };

  insert('tasks', task);
  startMockTaskRunner(id, resolvedAgent);
  res.status(201).json({ id, status: 'queued', message: 'Task created successfully' });
});

// PATCH /api/tasks/:id
router.patch('/:id', (req, res) => {
  const { status, progress, failedReason } = req.body;
  const now = new Date().toISOString();
  const updates: Record<string, unknown> = {};
  if (status !== undefined) {
    updates.status = status;
    if (status === 'running') updates.startedAt = now;
    if (['done', 'failed', 'cancelled'].includes(status)) {
      updates.completedAt = now;
      stopMockTaskRunner(req.params.id);
    }
  }
  if (progress !== undefined) updates.progress = progress;
  if (failedReason !== undefined) updates.failedReason = failedReason;

  const updated = update('tasks', req.params.id, updates);
  if (!updated) return res.status(404).json({ error: 'Task not found' });
  res.json(updated);
});

// POST /api/tasks/:id/cancel
router.post('/:id/cancel', (req, res) => {
  const task = findById('tasks', req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (!['queued', 'running', 'waiting'].includes(task.status as string)) {
    return res.status(400).json({ error: 'Task cannot be cancelled' });
  }
  stopMockTaskRunner(req.params.id);
  update('tasks', req.params.id, { status: 'cancelled', completedAt: new Date().toISOString() });

  // Free the agent if it was working on this task
  const agent = findById('agents', task.agentId as string);
  if (agent && agent.currentTaskId === req.params.id) {
    update('agents', agent.id as string, { status: 'idle', currentTaskId: null });
    broadcast({ type: 'agent_status', agentId: agent.id, status: 'idle' });
  }

  broadcast({ type: 'task_update', taskId: req.params.id, status: 'cancelled', progress: task.progress });
  broadcast({
    type: 'log', taskId: req.params.id, agentId: task.agentId,
    timestamp: new Date().toTimeString().slice(0, 8),
    level: 'warning', message: `Task "${task.title}" cancelled by user`,
  });
  res.json({ message: 'Task cancelled' });
});

export default router;
