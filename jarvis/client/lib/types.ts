// ============================================================
// JARVIS — Shared TypeScript Types
// ============================================================

// --- Agent Types ---
export type AgentStatus = 'idle' | 'running' | 'waiting_approval' | 'error' | 'offline';
export type AgentId = 'claude-code' | 'codex' | 'auto';

export interface Agent {
  id: 'claude-code' | 'codex';
  name: string;
  type: 'coding-agent';
  status: AgentStatus;
  currentTaskId?: string | null;
  workspacePath?: string;
  lastActivityAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

// --- Task Types ---
export type TaskStatus = 'queued' | 'running' | 'waiting' | 'waiting_approval' | 'done' | 'failed' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high';
export type MemoryMode = 'none' | 'obsidian' | 'graphiti' | 'obsidian-graphiti';
export type PermissionMode = 'read-only' | 'ask-before-write' | 'sandbox-auto-write';

export interface Task {
  id: string;
  title: string;
  description: string;
  agentId: AgentId;
  status: TaskStatus;
  priority: Priority;
  memoryMode: MemoryMode;
  permissionMode: PermissionMode;
  workspacePath?: string;
  progress: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  failedReason?: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  agentId: AgentId;
  priority: Priority;
  memoryMode: MemoryMode;
  permissionMode: PermissionMode;
  workspacePath?: string;
}

// --- Log Types ---
export type LogLevel = 'info' | 'success' | 'warning' | 'error' | 'command' | 'approval' | 'system';

export interface LogEntry {
  id: string;
  taskId?: string;
  agentId?: string;
  level: LogLevel;
  message: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

// --- Memory Types ---
export type MemorySourceStatus = 'connected' | 'disconnected' | 'indexing' | 'error';

export interface MemorySource {
  id: string;
  name: string;
  type: 'markdown-vault' | 'knowledge-graph' | 'vector-search' | 'database';
  status: MemorySourceStatus;
  path?: string;
  endpoint?: string;
  lastIndexedAt?: string;
  noteCount?: number;
  nodeCount?: number;
  edgeCount?: number;
}

export interface MemoryNote {
  id: string;
  title: string;
  path: string;
  content: string;
  links: string[];
  tags: string[];
  updatedAt: string;
}

// --- Graph Types ---
export type GraphNodeType = 'project' | 'agent' | 'tool' | 'concept' | 'file' | 'note' | 'task';

export interface GraphNode {
  id: string;
  label: string;
  type: GraphNodeType;
}

export interface GraphEdge {
  id?: string;
  source: string;
  target: string;
  label?: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// --- Token Usage Types ---
export interface TokenUsageRecord {
  id: string;
  taskId?: string;
  agentId: string;
  provider: 'anthropic' | 'openai' | 'mock' | 'other';
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost: number;
  createdAt: string;
}

export interface TokenUsageByAgent {
  agentId: string;
  agentName: string;
  tokens: number;
  percentage: number;
  estimatedCost: number;
}

export interface TokenTimelinePoint {
  time: string;
  tokens: number;
}

export interface TokenUsageSummary {
  totalTokens: number;
  totalCost: number;
  inputTokens: number;
  outputTokens: number;
  contextUsagePercentage: number;
  byAgent: TokenUsageByAgent[];
  timeline: TokenTimelinePoint[];
}

// --- System Events ---
export type EventSeverity = 'info' | 'warning' | 'error' | 'critical';

export interface SystemEvent {
  id: string;
  eventType: string;
  severity: EventSeverity;
  message: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

// --- WebSocket Event Types ---
export type WSEventType = 'log' | 'task_update' | 'agent_status' | 'approval_request' | 'token_usage_update';

export interface WSLogEvent {
  type: 'log';
  taskId: string;
  agentId: string;
  timestamp: string;
  level: LogLevel;
  message: string;
}

export interface WSTaskUpdateEvent {
  type: 'task_update';
  taskId: string;
  status: TaskStatus;
  progress: number;
}

export interface WSAgentStatusEvent {
  type: 'agent_status';
  agentId: string;
  status: AgentStatus;
}

export interface WSApprovalRequestEvent {
  type: 'approval_request';
  taskId: string;
  agentId: string;
  riskLevel: 'low' | 'medium' | 'high';
  action: string;
  message: string;
}

export interface WSTokenUsageEvent {
  type: 'token_usage_update';
  taskId: string;
  agentId: string;
  inputTokens: number;
  outputTokens: number;
  estimatedCost: number;
}

export type WSEvent =
  | WSLogEvent
  | WSTaskUpdateEvent
  | WSAgentStatusEvent
  | WSApprovalRequestEvent
  | WSTokenUsageEvent;
