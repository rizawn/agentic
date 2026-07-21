'use client';

import React, { useState, useEffect } from 'react';
import {
  Cpu, Zap, Activity, Layers, Radio, TrendingUp,
} from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchAgents, fetchTokenUsage } from '@/lib/api';
import { useMounted } from '@/lib/useMounted';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { mockAgents, mockTokenMetrics } from '@/lib/mockData';
import type { Agent, TokenUsageSummary } from '@/lib/types';

function formatTokens(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}K`;
  return n.toString();
}

const LLM_MODELS = [
  { id: 'claude-sonnet', name: 'Claude Sonnet 4', provider: 'Anthropic', status: 'active' as const, latency: '1.2s', color: '#D4A574' },
  { id: 'claude-opus', name: 'Claude Opus 4', provider: 'Anthropic', status: 'active' as const, latency: '2.8s', color: '#D4A574' },
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'OpenAI', status: 'active' as const, latency: '0.9s', color: '#10A37F' },
  { id: 'codex', name: 'Codex', provider: 'OpenAI', status: 'standby' as const, latency: '1.5s', color: '#10A37F' },
  { id: 'gemini-pro', name: 'Gemini 2.5 Pro', provider: 'Google', status: 'active' as const, latency: '1.1s', color: '#4285F4' },
  { id: 'groq-llama', name: 'Llama 4 (Groq)', provider: 'Groq', status: 'standby' as const, latency: '0.3s', color: '#F55036' },
];

export default function AICorePage() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [metrics, setMetrics] = useState<TokenUsageSummary>(mockTokenMetrics);
  const mounted = useMounted();

  useEffect(() => {
    const load = async () => {
      try {
        const [a, m] = await Promise.all([
          fetchAgents().catch(() => null),
          fetchTokenUsage().catch(() => null),
        ]);
        if (a) setAgents(a);
        if (m) setMetrics(m);
      } catch {}
    };
    load();

    connectWebSocket();
    const remove = addWSListener((event) => {
      if (event.type === 'agent_status') {
        setAgents((prev) => prev.map((ag) => ag.id === event.agentId ? { ...ag, status: event.status } : ag));
      }
    });
    return () => { remove(); disconnectWebSocket(); };
  }, []);

  const activeModels = LLM_MODELS.filter((m) => m.status === 'active').length;
  const runningAgents = agents.filter((a) => a.status === 'running').length;

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-cyan/15 border border-jarvis-cyan/30 flex items-center justify-center">
              <Cpu size={16} className="text-jarvis-cyan" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">AI Core</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                Central intelligence system management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-jarvis-green/30 bg-jarvis-green/5">
              <Radio size={10} className="text-jarvis-green animate-pulse" />
              <span className="text-[10px] font-bold text-jarvis-green uppercase font-[family-name:var(--font-heading)] tracking-wider">System Online</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-3 shrink-0">
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Layers size={12} className="text-jarvis-cyan" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">LLM Models</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{mounted ? activeModels : '—'}</p>
            <p className="text-[10px] text-jarvis-green font-[family-name:var(--font-heading)]">{mounted ? `${LLM_MODELS.length} registered` : ''}</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Activity size={12} className="text-jarvis-teal" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Active Agents</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{mounted ? runningAgents : '—'}</p>
            <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{mounted ? `${agents.length} total` : ''}</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Zap size={12} className="text-jarvis-amber" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Tokens Today</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{mounted ? formatTokens(metrics.totalTokens) : '—'}</p>
            <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{mounted ? `$${metrics.totalCost.toFixed(3)}` : ''}</p>
          </div>
          <div className="hud-panel p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp size={12} className="text-jarvis-green" />
              <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">Context Usage</span>
            </div>
            <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">{mounted ? `${metrics.contextUsagePercentage}%` : '—'}</p>
            <div className="progress-bar mt-1"><div className="progress-bar-fill" style={{ width: mounted ? `${metrics.contextUsagePercentage}%` : '0%' }} /></div>
          </div>
        </div>

        {/* Main: LLM Models Grid */}
        <div className="flex-1 min-h-0 hud-panel flex flex-col">
          <div className="hud-panel-header">
            <h3>Registered LLM Models</h3>
            <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{activeModels} active</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 grid grid-cols-3 gap-3 content-start">
            {LLM_MODELS.map((model) => (
              <div
                key={model.id}
                className={`p-4 rounded-lg border transition-all ${
                  model.status === 'active'
                    ? 'border-jarvis-border hover:border-jarvis-border-glow bg-jarvis-bg/30'
                    : 'border-jarvis-border-subtle bg-jarvis-bg/10 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: `${model.color}15`, color: model.color, border: `1px solid ${model.color}30` }}
                  >
                    {model.name.charAt(0)}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`status-dot ${model.status === 'active' ? 'status-dot-running' : 'status-dot-idle'}`} style={{ width: 6, height: 6 }} />
                    <span className={`text-[8px] font-semibold uppercase tracking-wider font-[family-name:var(--font-heading)] ${
                      model.status === 'active' ? 'text-jarvis-green' : 'text-jarvis-text-muted'
                    }`}>
                      {model.status}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] font-semibold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{model.name}</p>
                <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] mt-0.5">{model.provider}</p>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-jarvis-border-subtle">
                  <span className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Avg Latency</span>
                  <span className="text-[10px] font-bold text-jarvis-text-primary font-[family-name:var(--font-mono)]">{model.latency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
