import { insert, update, findById } from '../db/client';
import { broadcast } from '../websocket/logsSocket';
import { v4 as uuidv4 } from 'uuid';

const activeRunners = new Map<string, NodeJS.Timeout[]>();

const mockLogSequences = [
  'Analyzing task requirements...',
  'Loading relevant context from memory...',
  'Found related notes in Obsidian vault',
  'Loading Graphiti context...',
  'Searching similar implementations...',
  'Planning code changes...',
  'Reading existing source files...',
  'Creating module architecture...',
  'Writing implementation code...',
  'Creating unit tests...',
  'Running test suite...',
  'Tests passed: All tests green ✓',
  'Updating documentation...',
  'Formatting code...',
  'Final review completed',
  '✓ Task completed successfully',
];

export function startMockTaskRunner(taskId: string, agentId: string): void {
  const timers: NodeJS.Timeout[] = [];
  const logs = mockLogSequences;
  const totalSteps = logs.length;

  // Set task to running after a short delay
  const startTimer = setTimeout(() => {
    const now = new Date().toISOString();
    update('tasks', taskId, { status: 'running', startedAt: now });
    update('agents', agentId, { status: 'running', currentTaskId: taskId, lastActivityAt: now });

    broadcast({ type: 'task_update', taskId, status: 'running', progress: 0 });
    broadcast({ type: 'agent_status', agentId, status: 'running' });
  }, 1000);
  timers.push(startTimer);

  // Stream logs progressively — cumulative delay keeps steps in order
  // (independent random delays let later steps fire before earlier ones)
  let cumulativeDelay = 2000;
  logs.forEach((message, index) => {
    cumulativeDelay += 800 + Math.random() * 1200;
    const delay = cumulativeDelay;
    const timer = setTimeout(() => {
      const now = new Date();
      const timestamp = now.toTimeString().slice(0, 8);
      const progress = Math.round(((index + 1) / totalSteps) * 100);
      const isSuccess = message.startsWith('✓') || message.includes('passed');
      const level = isSuccess ? 'success' : 'info';

      insert('logs', {
        id: uuidv4(), taskId, agentId, level,
        message: `Claude: ${message}`, timestamp: now.toISOString(),
      });

      broadcast({ type: 'log', taskId, agentId, timestamp, level, message: `Claude: ${message}` });

      update('tasks', taskId, { progress });
      broadcast({ type: 'task_update', taskId, status: 'running', progress });

      // Mock approval request before the write step (ask-before-write tasks only).
      // Non-blocking for MVP — "approve"/"reject" terminal commands respond via WS.
      if (message === 'Writing implementation code...') {
        const task = findById('tasks', taskId);
        if (task?.permissionMode === 'ask-before-write') {
          const agentName = agentId === 'claude-code' ? 'Claude Code' : 'Codex';
          broadcast({
            type: 'approval_request', taskId, agentId, riskLevel: 'medium',
            message: `${agentName} wants to write files in the workspace. Risk Level: Medium — reply "approve" or "reject" in the terminal.`,
          });
        }
      }

      // Complete on last step
      if (index === totalSteps - 1) {
        const completedAt = new Date().toISOString();
        update('tasks', taskId, { status: 'done', progress: 100, completedAt });
        update('agents', agentId, { status: 'idle', currentTaskId: null });

        const inputTokens = 15000 + Math.floor(Math.random() * 30000);
        const outputTokens = 5000 + Math.floor(Math.random() * 15000);
        const totalTokens = inputTokens + outputTokens;
        const cost = Math.round(totalTokens * 0.000003 * 1000) / 1000;

        insert('token_usage', {
          id: uuidv4(), taskId, agentId,
          provider: agentId === 'claude-code' ? 'anthropic' : 'openai',
          inputTokens, outputTokens, totalTokens,
          estimatedCost: cost, createdAt: completedAt,
        });

        broadcast({ type: 'task_update', taskId, status: 'done', progress: 100 });
        broadcast({ type: 'agent_status', agentId, status: 'idle' });
        broadcast({ type: 'token_usage_update', taskId, agentId, inputTokens, outputTokens, estimatedCost: cost });

        activeRunners.delete(taskId);
      }
    }, delay);
    timers.push(timer);
  });

  activeRunners.set(taskId, timers);
}

export function stopMockTaskRunner(taskId: string): void {
  const timers = activeRunners.get(taskId);
  if (timers) {
    timers.forEach(clearTimeout);
    activeRunners.delete(taskId);
  }
}
