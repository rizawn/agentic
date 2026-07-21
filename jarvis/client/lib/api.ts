import type {
  Agent, Task, CreateTaskRequest, LogEntry, MemorySource,
  GraphData, TokenUsageSummary, SystemEvent,
} from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// --- Agents ---
export function fetchAgents() {
  return fetchJSON<Agent[]>('/api/agents');
}

// --- Tasks ---
export function fetchTasks(status?: string) {
  const qs = status ? `?status=${status}` : '';
  return fetchJSON<Task[]>(`/api/tasks${qs}`);
}

export function createTask(data: CreateTaskRequest) {
  return fetchJSON<{ id: string; status: string; message: string }>('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function cancelTask(taskId: string) {
  return fetchJSON<{ message: string }>(`/api/tasks/${taskId}/cancel`, { method: 'POST' });
}

// --- Logs ---
export function fetchLogs(params?: { taskId?: string; agentId?: string; limit?: number }) {
  const qs = new URLSearchParams();
  if (params?.taskId) qs.set('taskId', params.taskId);
  if (params?.agentId) qs.set('agentId', params.agentId);
  if (params?.limit) qs.set('limit', params.limit.toString());
  const query = qs.toString();
  return fetchJSON<LogEntry[]>(`/api/logs${query ? '?' + query : ''}`);
}

// --- Metrics ---
export function fetchTokenUsage() {
  return fetchJSON<TokenUsageSummary>('/api/metrics/token-usage');
}

// --- Memory ---
export function fetchMemorySources() {
  return fetchJSON<MemorySource[]>('/api/memory/sources');
}

export interface MemorySearchResult {
  query: string;
  results: { id: string; title: string; path: string; relevance: number; excerpt: string; links: string[] }[];
  totalResults: number;
}

export function searchMemory(query: string) {
  return fetchJSON<MemorySearchResult>('/api/memory/search', {
    method: 'POST',
    body: JSON.stringify({ query }),
  });
}

// --- Graph ---
export function fetchGraphData() {
  return fetchJSON<GraphData>('/api/graph');
}

// --- System ---
export function fetchSystemEvents() {
  return fetchJSON<SystemEvent[]>('/api/system/events');
}

export interface SystemStatus {
  status: string;
  memoryUsage: { used: number; total: number; unit: string };
  connectors: { connected: number; total: number };
  mode: string;
  version: string;
  uptime: number;
}

export function fetchSystemStatus() {
  return fetchJSON<SystemStatus>('/api/system/status');
}
