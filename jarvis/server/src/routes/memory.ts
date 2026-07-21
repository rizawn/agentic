import { Router } from 'express';
import { findAll } from '../db/client';

const router = Router();

// GET /api/memory/sources
router.get('/sources', (_req, res) => {
  res.json(findAll('memory_sources'));
});

// POST /api/memory/scan (mock)
router.post('/scan', (_req, res) => {
  res.json({
    status: 'completed', notesScanned: 128, linksResolved: 341,
    message: 'Vault scan completed successfully',
  });
});

// POST /api/memory/search (mock)
router.post('/search', (req, res) => {
  const { query } = req.body;
  const results = [
    { id: 'note_001', title: 'Machine Learning 01 - Overview', path: 'machine-learning-notes/Machine Learning 01 - Overview.md', relevance: 0.92, excerpt: 'Overview of machine learning concepts...', links: ['Machine Learning 02 - Dataset', 'AI Orchestrator'] },
    { id: 'note_002', title: 'Memory Module Architecture', path: '06_Architecture.md', relevance: 0.87, excerpt: 'The memory module handles context retrieval...', links: ['Obsidian Vault', 'Graphiti', 'Vector Search'] },
    { id: 'note_003', title: 'AI Orchestrator', path: '01_Project_Overview.md', relevance: 0.78, excerpt: 'Central orchestration system...', links: ['Claude Code Rules', 'Memory Module Architecture'] },
  ];
  res.json({ query, results, totalResults: results.length });
});

export default router;
