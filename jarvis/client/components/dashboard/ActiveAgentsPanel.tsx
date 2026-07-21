'use client';

import React from 'react';
import { Code2, Search, Brain, Cog, CheckCircle } from 'lucide-react';
import type { Agent } from '@/lib/types';

interface ActiveAgentsPanelProps {
  agents: Agent[];
}

const AGENT_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'claude-code': Code2,
  'codex': Cog,
};

const AGENT_DISPLAY: Record<string, { label: string; role: string }> = {
  'claude-code': { label: 'Coding Agent', role: 'Primary' },
  'codex': { label: 'Research Agent', role: 'Secondary' },
};

// Additional mock agents for the grid
const additionalAgents = [
  { id: 'memory-agent', name: 'Memory Agent', status: 'idle', role: 'Memory', icon: Brain },
  { id: 'browser-agent', name: 'Browser Agent', status: 'idle', role: 'Browser', icon: Search },
  { id: 'task-agent', name: 'Task Agent', status: 'idle', role: 'Tasks', icon: CheckCircle },
  { id: 'system-agent', name: 'System Agent', status: 'idle', role: 'System', icon: Cog },
];

export default function ActiveAgentsPanel({ agents }: ActiveAgentsPanelProps) {
  const allAgents = [
    ...agents.map(a => ({
      id: a.id,
      name: a.name,
      status: a.status,
      role: AGENT_DISPLAY[a.id]?.role || 'Agent',
      icon: AGENT_ICONS[a.id] || Cog,
    })),
    ...additionalAgents.map(a => ({
      ...a,
      icon: a.icon,
    })),
  ];

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>Active Agents</h3>
        <button className="text-[10px] text-jarvis-cyan font-semibold font-[family-name:var(--font-heading)] tracking-wider hover:text-jarvis-cyan/80 transition-colors">
          View All →
        </button>
      </div>
      <div className="flex-1 p-3 grid grid-cols-3 gap-2 content-start overflow-y-auto">
        {allAgents.slice(0, 6).map((agent) => {
          const Icon = agent.icon;
          const isActive = agent.status === 'running';
          return (
            <div
              key={agent.id}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-md border transition-all cursor-default ${
                isActive
                  ? 'border-jarvis-cyan/30 bg-jarvis-cyan/[0.04] hover:border-jarvis-cyan/50'
                  : 'border-jarvis-border-subtle hover:border-jarvis-border-glow bg-jarvis-bg/30'
              }`}
            >
              <div className={`w-8 h-8 rounded-md flex items-center justify-center ${
                isActive ? 'bg-jarvis-cyan/15' : 'bg-jarvis-text-muted/10'
              }`}>
                <Icon size={16} className={isActive ? 'text-jarvis-cyan' : 'text-jarvis-text-muted'} />
              </div>
              <p className="text-[10px] font-medium text-jarvis-text-primary text-center font-[family-name:var(--font-heading)] leading-tight">
                {agent.name}
              </p>
              <div className="flex items-center gap-1">
                <span className={`status-dot ${isActive ? 'status-dot-running' : 'status-dot-idle'}`} style={{ width: 5, height: 5 }} />
                <span className={`text-[8px] font-semibold font-[family-name:var(--font-heading)] tracking-wider ${
                  isActive ? 'text-jarvis-green' : 'text-jarvis-text-muted'
                }`}>
                  {isActive ? 'Active' : 'Standby'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
