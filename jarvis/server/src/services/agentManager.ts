import { findAll, findById, update } from '../db/client';

export function getAgentStatus(agentId: string) {
  return findById('agents', agentId);
}

export function updateAgentStatus(agentId: string, status: string, currentTaskId?: string | null) {
  const now = new Date().toISOString();
  return update('agents', agentId, {
    status,
    currentTaskId: currentTaskId ?? null,
    lastActivityAt: now,
    updatedAt: now,
  });
}

export function getAllAgents() {
  return findAll('agents');
}
