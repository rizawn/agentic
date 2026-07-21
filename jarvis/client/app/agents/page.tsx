'use client';

import React, { useState, useEffect } from 'react';
import {
  Bot, Code2, Cog, Activity, Clock, FolderOpen,
  Cpu, Zap, Shield, RefreshCw, ChevronRight, Radio,
  Brain, Search, CheckCircle, CircleDot,
} from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchAgents, fetchTasks } from '@/lib/api';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { mockAgents, mockTasks } from '@/lib/mockData';
import type { Agent, Task } from '@/lib/types';

const AGENT_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'claude-code': Code2,
  'codex': Cog,
};

const AGENT_META: Record<string, { color: string; provider: string; model: string; role: string }> = {
  'claude-code': { color: '#D4A574', provider: 'Anthropic', model: 'Claude Sonnet 4', role: 'Primary Coding Agent' },
  'codex': { color: '#10A37F', provider: 'OpenAI', model: 'Codex', role: 'Research & Analysis Agent' },
};

// Additional mock agents for the grid
const ADDITIONAL_AGENTS = [
  { id: 'memory-agent', name: 'Memory Agent', status: 'idle' as const, role: 'Memory Retrieval', icon: Brain, color: '#8B5CF6', provider: 'Internal', model: 'Custom' },
  { id: 'browser-agent', name: 'Browser Agent', status: 'idle' as const, role: 'Web Research', icon: Search, color: '#1E90FF', provider: 'Internal', model: 'Custom' },
  { id: 'task-agent', name: 'Task Agent', status: 'idle' as const, role: 'Task Orchestration', icon: CheckCircle, color: '#00FF88', provider: 'Internal', model: 'Custom' },
  { id: 'system-agent', name: 'System Agent', status: 'idle' as const, role: 'System Monitoring', icon: Cpu, color: '#FFB800', provider: 'Internal', model: 'Custom' },
];

function formatTimeAgo(iso?: string): string {
  if (!iso) return 'N/A';
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [selectedAgent, setSelectedAgent] = useState<string | null>('claude-code');

  useEffect(() => {
    const load = async () => {
      try {
        const [a, t] = await Promise.all([
          fetchAgents().catch(() => null),
          fetchTasks().catch(() => null),
        ]);
        if (a) setAgents(a);
        if (t) setTasks(t);
      } catch {}
    };
    load();

    connectWebSocket();
    const remove = addWSListener((event) => {
      if (event.type === 'agent_status') {
        setAgents((prev) =>
          prev.map((ag) => ag.id === event.agentId ? { ...ag, status: event.status } : ag)
        );
      }
      if (event.type === 'task_update') {
        setTasks((prev) =>
          prev.map((t) => t.id === event.taskId ? { ...t, status: event.status, progress: event.progress } : t)
        );
      }
    });

    return () => { remove(); disconnectWebSocket(); };
  }, []);

  const selectedAgentData = agents.find((a) => a.id === selectedAgent);
  const selectedMeta = selectedAgent ? AGENT_META[selectedAgent] : null;
  const currentTask = selectedAgentData?.currentTaskId
    ? tasks.find((t) => t.id === selectedAgentData.currentTaskId)
    : null;
  const agentTasks = tasks.filter((t) => t.agentId === selectedAgent);

  const getStatusDotClass = (status: string) => {
    switch (status) {
      case 'running': return 'status-dot-running';
      case 'idle': return 'status-dot-idle';
      case 'waiting_approval': return 'status-dot-waiting';
      case 'error': return 'status-dot-error';
      default: return 'status-dot-idle';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'running': return 'Active';
      case 'idle': return 'Standby';
      case 'waiting_approval': return 'Awaiting Approval';
      case 'error': return 'Error';
      case 'offline': return 'Offline';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-jarvis-green';
      case 'idle': return 'text-jarvis-text-muted';
      case 'waiting_approval': return 'text-jarvis-amber';
      case 'error': return 'text-jarvis-red';
      default: return 'text-jarvis-text-muted';
    }
  };

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Page Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-purple/15 border border-jarvis-purple/30 flex items-center justify-center">
              <Bot size={16} className="text-jarvis-purple" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Agent Registry</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                {agents.filter((a) => a.status === 'running').length} Active • {agents.length + ADDITIONAL_AGENTS.length} Total Registered
              </p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2 text-xs py-2 px-4">
            <RefreshCw size={12} />
            Refresh Status
          </button>
        </div>

        {/* Main Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-[340px_1fr] gap-4">
          {/* Left: Agent List */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="hud-panel-header">
              <h3>Registered Agents</h3>
              <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">
                {agents.length + ADDITIONAL_AGENTS.length}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {/* Real agents */}
              {agents.map((agent) => {
                const Icon = AGENT_ICONS[agent.id] || Cog;
                const meta = AGENT_META[agent.id];
                const isSelected = selectedAgent === agent.id;
                return (
                  <button
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 border-b border-jarvis-border-subtle transition-all text-left ${
                      isSelected
                        ? 'bg-jarvis-cyan/[0.06] border-l-2 border-l-jarvis-cyan'
                        : 'hover:bg-jarvis-cyan/[0.02]'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${meta?.color || '#4A6380'}15`, border: `1px solid ${meta?.color || '#4A6380'}30` }}
                    >
                      <span style={{ color: meta?.color || '#4A6380' }}><Icon size={16} /></span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{agent.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`status-dot ${getStatusDotClass(agent.status)}`} style={{ width: 5, height: 5 }} />
                        <span className={`text-[9px] font-semibold ${getStatusColor(agent.status)} font-[family-name:var(--font-heading)] tracking-wider uppercase`}>
                          {getStatusLabel(agent.status)}
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={14} className={isSelected ? 'text-jarvis-cyan' : 'text-jarvis-text-muted'} />
                  </button>
                );
              })}
              {/* Additional mock agents */}
              {ADDITIONAL_AGENTS.map((agent) => {
                const Icon = agent.icon;
                const isSelected = selectedAgent === agent.id;
                return (
                  <button
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 border-b border-jarvis-border-subtle transition-all text-left ${
                      isSelected
                        ? 'bg-jarvis-cyan/[0.06] border-l-2 border-l-jarvis-cyan'
                        : 'hover:bg-jarvis-cyan/[0.02]'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${agent.color}15`, border: `1px solid ${agent.color}30` }}
                    >
                      <span style={{ color: agent.color }}><Icon size={16} /></span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{agent.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="status-dot status-dot-idle" style={{ width: 5, height: 5 }} />
                        <span className="text-[9px] font-semibold text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider uppercase">
                          Standby
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={14} className={isSelected ? 'text-jarvis-cyan' : 'text-jarvis-text-muted'} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Agent Detail */}
          <div className="flex flex-col gap-4 min-h-0 overflow-y-auto" style={{ paddingBottom: 'var(--statusbar-height)' }}>
            {selectedAgentData ? (
              <>
                {/* Agent Header Card */}
                <div className="hud-panel p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${selectedMeta?.color || '#4A6380'}15`,
                          border: `1px solid ${selectedMeta?.color || '#4A6380'}30`,
                          boxShadow: `0 0 20px ${selectedMeta?.color || '#4A6380'}15`,
                        }}
                      >
                        <span style={{ color: selectedMeta?.color }}>{React.createElement(AGENT_ICONS[selectedAgentData.id] || Cog, { size: 24 })}</span>
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider">{selectedAgentData.name}</h2>
                        <p className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">{selectedMeta?.role}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={`status-dot ${getStatusDotClass(selectedAgentData.status)}`} />
                          <span className={`text-xs font-semibold ${getStatusColor(selectedAgentData.status)} font-[family-name:var(--font-heading)] tracking-wider uppercase`}>
                            {getStatusLabel(selectedAgentData.status)}
                          </span>
                          {selectedAgentData.status === 'running' && (
                            <Radio size={10} className="text-jarvis-green animate-pulse ml-1" />
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn-secondary text-xs py-1.5 px-3">Configure</button>
                      <button className="btn-primary text-xs py-1.5 px-3">Assign Task</button>
                    </div>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="hud-panel p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu size={12} className="text-jarvis-cyan" />
                      <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Provider</span>
                    </div>
                    <p className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{selectedMeta?.provider}</p>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{selectedMeta?.model}</p>
                  </div>
                  <div className="hud-panel p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity size={12} className="text-jarvis-teal" />
                      <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Last Activity</span>
                    </div>
                    <p className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{formatTimeAgo(selectedAgentData.lastActivityAt)}</p>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Recent action</p>
                  </div>
                  <div className="hud-panel p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap size={12} className="text-jarvis-amber" />
                      <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Tasks Done</span>
                    </div>
                    <p className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{agentTasks.filter((t) => t.status === 'done').length}</p>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Completed total</p>
                  </div>
                  <div className="hud-panel p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield size={12} className="text-jarvis-green" />
                      <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Permission</span>
                    </div>
                    <p className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">Ask</p>
                    <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Before write</p>
                  </div>
                </div>

                {/* Current Task + Workspace */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Current Task */}
                  <div className="hud-panel flex flex-col">
                    <div className="hud-panel-header">
                      <h3>Current Task</h3>
                      {currentTask && (
                        <span className={`status-badge ${currentTask.status === 'running' ? 'badge-running' : 'badge-waiting'}`}>
                          {currentTask.status}
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex-1">
                      {currentTask ? (
                        <div>
                          <p className="text-[13px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)] mb-2">{currentTask.title}</p>
                          <p className="text-[11px] text-jarvis-text-muted mb-3 leading-relaxed">{currentTask.description}</p>
                          {currentTask.status === 'running' && (
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Progress</span>
                                <span className="text-[11px] font-bold text-jarvis-cyan font-[family-name:var(--font-mono)]">{currentTask.progress}%</span>
                              </div>
                              <div className="progress-bar">
                                <div className="progress-bar-fill" style={{ width: `${currentTask.progress}%` }} />
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-jarvis-text-muted">
                          <CircleDot size={20} className="mb-2 opacity-30" />
                          <p className="text-[11px] font-[family-name:var(--font-heading)]">No active task</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Workspace */}
                  <div className="hud-panel flex flex-col">
                    <div className="hud-panel-header">
                      <h3>Workspace</h3>
                    </div>
                    <div className="p-4 flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <FolderOpen size={14} className="text-jarvis-cyan shrink-0" />
                        <code className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)] truncate">
                          {selectedAgentData.workspacePath || 'Not configured'}
                        </code>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div className="p-2 rounded border border-jarvis-border-subtle bg-jarvis-bg/30">
                          <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Memory</p>
                          <p className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-heading)] mt-0.5">Obsidian + Graphiti</p>
                        </div>
                        <div className="p-2 rounded border border-jarvis-border-subtle bg-jarvis-bg/30">
                          <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Sandbox</p>
                          <p className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-heading)] mt-0.5">Ask Before Write</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Task History */}
                <div className="hud-panel flex flex-col">
                  <div className="hud-panel-header">
                    <h3>Task History</h3>
                    <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{agentTasks.length} tasks</span>
                  </div>
                  <div className="overflow-y-auto" style={{ maxHeight: '200px' }}>
                    {agentTasks.length === 0 ? (
                      <div className="flex items-center justify-center py-8 text-jarvis-text-muted text-xs font-[family-name:var(--font-heading)]">
                        No tasks assigned yet
                      </div>
                    ) : (
                      agentTasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-3 px-4 py-2.5 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors">
                          <Clock size={12} className="text-jarvis-text-muted shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{task.title}</p>
                          </div>
                          <span className={`status-badge ${
                            task.status === 'done' ? 'badge-done' :
                            task.status === 'running' ? 'badge-running' :
                            task.status === 'failed' ? 'badge-failed' :
                            'badge-waiting'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            ) : (
              /* No agent selected - show for additional mock agents */
              <div className="hud-panel flex-1 flex items-center justify-center">
                <div className="text-center">
                  <Bot size={32} className="text-jarvis-text-muted mx-auto mb-3 opacity-30" />
                  <p className="text-sm text-jarvis-text-muted font-[family-name:var(--font-heading)]">Select an agent to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
