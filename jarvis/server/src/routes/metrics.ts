import { Router } from 'express';
import { findAll } from '../db/client';

const router = Router();

// GET /api/metrics/token-usage
router.get('/token-usage', (_req, res) => {
  const usage = findAll('token_usage');

  const totalTokens = usage.reduce((sum, u) => sum + (u.totalTokens as number || 0), 0);
  const totalCost = usage.reduce((sum, u) => sum + (u.estimatedCost as number || 0), 0);
  const inputTokens = usage.reduce((sum, u) => sum + (u.inputTokens as number || 0), 0);
  const outputTokens = usage.reduce((sum, u) => sum + (u.outputTokens as number || 0), 0);

  // Group by agent
  const byAgentMap = new Map<string, { tokens: number; cost: number; name: string }>();
  const agents = findAll('agents');

  usage.forEach((u) => {
    const agentId = u.agentId as string;
    const existing = byAgentMap.get(agentId) || { tokens: 0, cost: 0, name: agentId };
    existing.tokens += (u.totalTokens as number) || 0;
    existing.cost += (u.estimatedCost as number) || 0;
    const agent = agents.find((a) => a.id === agentId);
    if (agent) existing.name = agent.name as string;
    byAgentMap.set(agentId, existing);
  });

  const byAgent = Array.from(byAgentMap.entries()).map(([agentId, data]) => ({
    agentId,
    agentName: data.name,
    tokens: data.tokens,
    percentage: totalTokens > 0 ? Math.round((data.tokens / totalTokens) * 100) : 0,
    estimatedCost: Math.round(data.cost * 1000) / 1000,
  })).sort((a, b) => b.tokens - a.tokens);

  const timeline = [
    { time: '00:00', tokens: 100000 },
    { time: '03:00', tokens: 150000 },
    { time: '06:00', tokens: 220000 },
    { time: '09:00', tokens: 380000 },
    { time: '12:00', tokens: 600000 },
    { time: '15:00', tokens: 480000 },
    { time: '18:00', tokens: 260000 },
    { time: '21:00', tokens: 320000 },
    { time: '24:00', tokens: 380000 },
  ];

  res.json({
    totalTokens,
    totalCost: Math.round(totalCost * 1000) / 1000,
    inputTokens,
    outputTokens,
    contextUsagePercentage: 72,
    byAgent,
    timeline,
  });
});

export default router;
