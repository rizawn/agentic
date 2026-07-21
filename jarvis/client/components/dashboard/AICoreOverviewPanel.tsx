'use client';

import React from 'react';
import { Cpu, Brain, Mic2, Bot, Blocks, Shield } from 'lucide-react';
import { useMounted } from '@/lib/useMounted';
import type { Agent, MemorySource } from '@/lib/types';

interface AICoreOverviewPanelProps {
  agents: Agent[];
  memorySources: MemorySource[];
}

function formatNum(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export default function AICoreOverviewPanel({ agents, memorySources }: AICoreOverviewPanelProps) {
  const mounted = useMounted();

  const runningAgents = agents.filter(a => a.status === 'running').length;
  const connectedSources = memorySources.filter(m => m.status === 'connected').length;
  const totalMemory = memorySources.reduce((acc, m) => acc + (m.noteCount || m.nodeCount || 0), 0);

  const subsystems = [
    { icon: Cpu, label: 'AI Core', value: 'Active', color: 'text-jarvis-green', bg: 'bg-jarvis-green/10' },
    { icon: Brain, label: 'Memory', value: mounted ? `${formatNum(totalMemory)} Stored` : '— Stored', color: 'text-jarvis-cyan', bg: 'bg-jarvis-cyan/10' },
    { icon: Mic2, label: 'Voice', value: 'Online', color: 'text-jarvis-green', bg: 'bg-jarvis-green/10' },
    { icon: Bot, label: 'Agents', value: mounted ? `${runningAgents} Running` : '— Running', color: 'text-jarvis-amber', bg: 'bg-jarvis-amber/10' },
    { icon: Blocks, label: 'LLMs', value: mounted ? `${connectedSources} Connected` : '— Connected', color: 'text-jarvis-blue', bg: 'bg-jarvis-blue/10' },
    { icon: Shield, label: 'System', value: 'Optimal', color: 'text-jarvis-green', bg: 'bg-jarvis-green/10' },
  ];

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>AI Core Overview</h3>
      </div>
      <div className="flex-1 p-3 space-y-1.5 overflow-y-auto">
        {subsystems.map((sys) => {
          const Icon = sys.icon;
          return (
            <div
              key={sys.label}
              className="flex items-center gap-3 px-3 py-2.5 rounded-md border border-jarvis-border-subtle hover:border-jarvis-border-glow hover:bg-jarvis-cyan/[0.02] transition-all cursor-default"
            >
              <div className={`w-7 h-7 rounded flex items-center justify-center ${sys.bg}`}>
                <Icon size={14} className={sys.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">
                  {sys.label}
                </p>
                <p className={`text-[10px] font-semibold ${sys.color} font-[family-name:var(--font-heading)] tracking-wider`}>
                  {sys.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
