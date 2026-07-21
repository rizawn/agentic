import { Router } from 'express';

const router = Router();

// GET /api/graph — Get knowledge graph data
router.get('/', (_req, res) => {
  const graphData = {
    nodes: [
      { id: 'ai-orchestrator', label: 'AI Orchestrator', type: 'project' },
      { id: 'memory-module', label: 'Memory Module', type: 'concept' },
      { id: 'obsidian-vault', label: 'Obsidian Vault', type: 'tool' },
      { id: 'graphiti', label: 'Graphiti', type: 'tool' },
      { id: 'vector-search', label: 'Vector Search', type: 'tool' },
      { id: 'api-integration', label: 'API Integration', type: 'concept' },
      { id: 'dashboard-ui', label: 'Dashboard UI', type: 'concept' },
      { id: 'task-management', label: 'Task Management', type: 'concept' },
      { id: 'claude-code', label: 'Claude Code', type: 'agent' },
      { id: 'codex', label: 'Codex', type: 'agent' },
      { id: 'machine-learning', label: 'Machine Learning', type: 'note' },
      { id: 'frontend', label: 'Frontend', type: 'concept' },
      { id: 'backend', label: 'Backend', type: 'concept' },
      { id: 'token-metrics', label: 'Token Metrics', type: 'concept' },
    ],
    edges: [
      { source: 'ai-orchestrator', target: 'memory-module' },
      { source: 'ai-orchestrator', target: 'claude-code' },
      { source: 'ai-orchestrator', target: 'codex' },
      { source: 'ai-orchestrator', target: 'task-management' },
      { source: 'ai-orchestrator', target: 'dashboard-ui' },
      { source: 'memory-module', target: 'obsidian-vault' },
      { source: 'memory-module', target: 'graphiti' },
      { source: 'memory-module', target: 'vector-search' },
      { source: 'dashboard-ui', target: 'frontend' },
      { source: 'dashboard-ui', target: 'backend' },
      { source: 'dashboard-ui', target: 'token-metrics' },
      { source: 'machine-learning', target: 'memory-module' },
      { source: 'machine-learning', target: 'ai-orchestrator' },
      { source: 'task-management', target: 'claude-code' },
      { source: 'task-management', target: 'codex' },
      { source: 'api-integration', target: 'backend' },
      { source: 'claude-code', target: 'obsidian-vault' },
      { source: 'codex', target: 'graphiti' },
    ],
  };

  res.json(graphData);
});

export default router;
