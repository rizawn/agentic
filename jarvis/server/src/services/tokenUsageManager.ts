import { insert, findAll } from '../db/client';
import { v4 as uuidv4 } from 'uuid';

// TODO: Read real usage metadata from provider if available
// TODO: Estimate usage from text if metadata unavailable

export interface TokenUsageRecord {
  taskId?: string;
  agentId: string;
  provider: 'anthropic' | 'openai' | 'mock' | 'other';
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost: number;
}

export interface TokenEstimate {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost: number;
}

export interface TokenUsageSummary {
  totalTokens: number;
  totalCost: number;
  inputTokens: number;
  outputTokens: number;
}

export async function recordTokenUsage(data: TokenUsageRecord): Promise<void> {
  insert('token_usage', {
    id: uuidv4(),
    taskId: data.taskId || null,
    agentId: data.agentId,
    provider: data.provider,
    inputTokens: data.inputTokens,
    outputTokens: data.outputTokens,
    totalTokens: data.totalTokens,
    estimatedCost: data.estimatedCost,
    createdAt: new Date().toISOString(),
  });
}

export async function getDailyTokenUsage(): Promise<TokenUsageSummary> {
  const all = findAll('token_usage');
  const today = new Date().toISOString().slice(0, 10);

  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let totalCost = 0;

  for (const u of all) {
    const createdAt = (u.createdAt as string) || '';
    if (createdAt.slice(0, 10) === today) {
      inputTokens += (u.inputTokens as number) || 0;
      outputTokens += (u.outputTokens as number) || 0;
      totalTokens += (u.totalTokens as number) || 0;
      totalCost += (u.estimatedCost as number) || 0;
    }
  }

  return { totalTokens, totalCost, inputTokens, outputTokens };
}

export function estimateTokenUsageFromText(input: string, output: string): TokenEstimate {
  // Rough estimation: ~4 chars per token
  const inputTokens = Math.ceil(input.length / 4);
  const outputTokens = Math.ceil(output.length / 4);
  const totalTokens = inputTokens + outputTokens;
  const estimatedCost = totalTokens * 0.000003; // ~$3 per million tokens average

  return { inputTokens, outputTokens, totalTokens, estimatedCost };
}
