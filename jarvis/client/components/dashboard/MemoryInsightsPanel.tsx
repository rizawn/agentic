'use client';

import React from 'react';
import { Brain, MessageSquare, Wrench } from 'lucide-react';
import type { MemorySource } from '@/lib/types';

interface MemoryInsightsPanelProps {
  memorySources: MemorySource[];
}

function formatNum(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export default function MemoryInsightsPanel({ memorySources }: MemoryInsightsPanelProps) {
  const totalMemories = memorySources.reduce((acc, m) => acc + (m.noteCount || m.nodeCount || 0), 0);

  const stats = [
    { icon: Brain, label: 'Memories', value: formatNum(totalMemories), color: 'text-jarvis-cyan' },
    { icon: MessageSquare, label: 'Session Turns', value: '22', color: 'text-jarvis-teal' },
    { icon: Wrench, label: 'Tool Calls', value: '14', color: 'text-jarvis-blue' },
  ];

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>Memory Insights</h3>
      </div>
      <div className="flex-1 p-3 flex flex-col justify-center">
        {/* Memory visualization placeholder */}
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            {/* Concentric circles representing memory */}
            <div className="w-16 h-16 rounded-full border border-jarvis-cyan/10 flex items-center justify-center">
              <div className="w-11 h-11 rounded-full border border-jarvis-cyan/20 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-jarvis-cyan/15 flex items-center justify-center">
                  <Brain size={12} className="text-jarvis-cyan" />
                </div>
              </div>
            </div>
            {/* Orbiting dots */}
            <div className="absolute inset-0 animate-rotate-slow">
              <div className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full bg-jarvis-cyan/50" />
            </div>
            <div className="absolute inset-0" style={{ animation: 'rotate-slow 12s linear infinite reverse' }}>
              <div className="absolute bottom-0 right-0 w-1 h-1 rounded-full bg-jarvis-teal/50" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2.5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon size={12} className={stat.color} />
                  <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-heading)]">
                    {stat.label}
                  </span>
                </div>
                <span className={`text-sm font-bold ${stat.color} font-[family-name:var(--font-display)]`}>
                  {stat.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="px-3 py-2 border-t border-jarvis-border">
        <button className="text-[10px] text-jarvis-cyan font-semibold font-[family-name:var(--font-heading)] tracking-wider hover:text-jarvis-cyan/80 transition-colors">
          View Memory Map →
        </button>
      </div>
    </div>
  );
}
