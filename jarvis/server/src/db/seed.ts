import { getStore, insert } from './client';
import { v4 as uuidv4 } from 'uuid';

export function seedDatabase(): void {
  const store = getStore();

  // Check if already seeded
  if (store.agents.length > 0) {
    console.log('[DB] Already seeded, skipping...');
    return;
  }

  console.log('[DB] Seeding with mock data...');
  const now = new Date().toISOString();

  // --- Agents ---
  insert('agents', {
    id: 'claude-code', name: 'Claude Code', type: 'coding-agent', status: 'running',
    currentTaskId: 'task_001', workspacePath: 'D:\\AI-Orchestrator',
    lastActivityAt: now, createdAt: now, updatedAt: now,
  });
  insert('agents', {
    id: 'codex', name: 'Codex', type: 'coding-agent', status: 'idle',
    currentTaskId: null, workspacePath: 'D:\\AI-Orchestrator',
    lastActivityAt: new Date(Date.now() - 840000).toISOString(), createdAt: now, updatedAt: now,
  });

  // --- Tasks ---
  insert('tasks', {
    id: 'task_001', title: 'Buat memory retrieval module untuk project ML',
    description: 'Build memory retrieval module that scans Obsidian markdown notes, resolves wikilinks, and prepares relevant context.',
    agentId: 'claude-code', status: 'running', priority: 'high', progress: 65,
    memoryMode: 'obsidian-graphiti', permissionMode: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 600000).toISOString(),
    startedAt: new Date(Date.now() - 300000).toISOString(),
  });
  insert('tasks', {
    id: 'task_002', title: 'Implement vector search integration',
    description: 'Add vector search capability for semantic memory retrieval.',
    agentId: 'codex', status: 'waiting', priority: 'medium', progress: 0,
    memoryMode: 'graphiti', permissionMode: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 900000).toISOString(),
  });
  insert('tasks', {
    id: 'task_003', title: 'Update dashboard UI design',
    description: 'Redesign the dashboard with the new dark theme and terminal-first layout.',
    agentId: 'claude-code', status: 'waiting', priority: 'medium', progress: 0,
    memoryMode: 'obsidian', permissionMode: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 1200000).toISOString(),
  });
  insert('tasks', {
    id: 'task_004', title: 'Fix graph visualization bug',
    description: 'Fix rendering issue where graph nodes overlap on small screens.',
    agentId: 'claude-code', status: 'done', priority: 'low', progress: 100,
    memoryMode: 'none', permissionMode: 'read-only',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    startedAt: new Date(Date.now() - 3000000).toISOString(),
    completedAt: new Date(Date.now() - 2400000).toISOString(),
  });
  insert('tasks', {
    id: 'task_005', title: 'Add authentication system',
    description: 'Implement JWT-based authentication with refresh tokens.',
    agentId: 'codex', status: 'done', priority: 'high', progress: 100,
    memoryMode: 'obsidian-graphiti', permissionMode: 'sandbox-auto-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    completedAt: new Date(Date.now() - 5400000).toISOString(),
  });
  insert('tasks', {
    id: 'task_006', title: 'Refactor task management module',
    description: 'Refactor task management to use event-driven architecture.',
    agentId: 'claude-code', status: 'done', priority: 'medium', progress: 100,
    memoryMode: 'obsidian', permissionMode: 'ask-before-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    completedAt: new Date(Date.now() - 8400000).toISOString(),
  });
  insert('tasks', {
    id: 'task_007', title: 'Deploy to production',
    description: 'Deploy the latest build to the production server.',
    agentId: 'codex', status: 'failed', priority: 'high', progress: 45,
    memoryMode: 'none', permissionMode: 'sandbox-auto-write',
    workspacePath: 'D:\\AI-Orchestrator',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
    failedReason: 'Connection timeout: production server unreachable',
  });

  // --- Memory Sources ---
  insert('memory_sources', { id: 'obsidian', name: 'Obsidian Vault', type: 'markdown-vault', status: 'connected', path: 'D:\\Obsidian\\life2', noteCount: 128, nodeCount: 128, edgeCount: 341 });
  insert('memory_sources', { id: 'graphiti', name: 'Graphiti', type: 'knowledge-graph', status: 'connected', endpoint: 'http://localhost:8000', nodeCount: 48, edgeCount: 156 });
  insert('memory_sources', { id: 'vector-search', name: 'Vector Search', type: 'vector-search', status: 'connected', endpoint: 'http://localhost:6333', nodeCount: 1024 });
  insert('memory_sources', { id: 'sqlite-memory', name: 'SQLite Memory', type: 'database', status: 'connected', path: 'D:\\AI-Orchestrator\\data\\memory.db', noteCount: 256 });

  // --- Token Usage ---
  insert('token_usage', { id: uuidv4(), taskId: 'task_001', agentId: 'claude-code', provider: 'anthropic', inputTokens: 280000, outputTokens: 140000, totalTokens: 420000, estimatedCost: 0.012, createdAt: now });
  insert('token_usage', { id: uuidv4(), taskId: 'task_004', agentId: 'claude-code', provider: 'anthropic', inputTokens: 180000, outputTokens: 80000, totalTokens: 260000, estimatedCost: 0.007, createdAt: now });
  insert('token_usage', { id: uuidv4(), taskId: 'task_006', agentId: 'claude-code', provider: 'anthropic', inputTokens: 95000, outputTokens: 45000, totalTokens: 140000, estimatedCost: 0.005, createdAt: now });
  insert('token_usage', { id: uuidv4(), taskId: 'task_002', agentId: 'codex', provider: 'openai', inputTokens: 150000, outputTokens: 70000, totalTokens: 220000, estimatedCost: 0.005, createdAt: now });
  insert('token_usage', { id: uuidv4(), taskId: 'task_005', agentId: 'codex', provider: 'openai', inputTokens: 65000, outputTokens: 35000, totalTokens: 100000, estimatedCost: 0.003, createdAt: now });
  insert('token_usage', { id: uuidv4(), agentId: 'other', provider: 'mock', inputTokens: 40000, outputTokens: 20000, totalTokens: 60000, estimatedCost: 0.002, createdAt: now });

  // --- Logs ---
  const logMessages = [
    { level: 'info', message: 'Initializing Claude Code agent...' },
    { level: 'info', message: 'Connecting to workspace: D:\\AI-Orchestrator' },
    { level: 'info', message: 'Loading context from memory...' },
    { level: 'info', message: 'Found 12 relevant notes in Obsidian vault' },
    { level: 'info', message: 'Graphiti context: 48 nodes, 156 relationships' },
    { level: 'info', message: 'System prompt loaded: coding-agent-system-prompt.md' },
    { level: 'success', message: '✓ Context loaded successfully' },
    { level: 'command', message: '> Task: Buat memory retrieval module untuk project ML' },
    { level: 'info', message: 'Claude: Analyzing task requirements...' },
    { level: 'info', message: 'Claude: Searching similar implementations...' },
    { level: 'info', message: 'Claude: Found 3 similar modules in previous projects' },
    { level: 'info', message: 'Claude: Reading related files...' },
    { level: 'info', message: 'Claude: Creating memory retrieval architecture...' },
    { level: 'info', message: 'Claude: Writing code to src/memory/retrieval.py' },
    { level: 'info', message: 'Claude: Creating tests in tests/test_retrieval.py' },
    { level: 'info', message: 'Claude: Updating documentation in docs/memory.md' },
  ];

  const baseTime = Date.now() - 300000;
  logMessages.forEach((log, i) => {
    insert('logs', {
      id: uuidv4(), taskId: 'task_001', agentId: 'claude-code',
      level: log.level, message: log.message,
      timestamp: new Date(baseTime + i * 1000).toISOString(),
    });
  });

  // --- System Events ---
  insert('system_events', { id: uuidv4(), eventType: 'agent_started', severity: 'info', message: 'Claude Code agent initialized', createdAt: now });
  insert('system_events', { id: uuidv4(), eventType: 'memory_connected', severity: 'info', message: 'Obsidian Vault connected successfully', createdAt: now });
  insert('system_events', { id: uuidv4(), eventType: 'memory_connected', severity: 'info', message: 'Graphiti knowledge graph connected', createdAt: now });
  insert('system_events', { id: uuidv4(), eventType: 'task_created', severity: 'info', message: 'New task created: Buat memory retrieval module untuk project ML', createdAt: now });
  insert('system_events', { id: uuidv4(), eventType: 'websocket_connected', severity: 'info', message: 'WebSocket log streaming active', createdAt: now });

  console.log('[DB] Seed completed successfully');
}

if (require.main === module) {
  seedDatabase();
  process.exit(0);
}
