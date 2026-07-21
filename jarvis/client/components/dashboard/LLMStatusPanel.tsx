'use client';

import React from 'react';

interface LLMProvider {
  id: string;
  name: string;
  status: 'connected' | 'not-linked' | 'error';
  color: string;
}

const providers: LLMProvider[] = [
  { id: 'claude', name: 'Claude', status: 'connected', color: '#D4A574' },
  { id: 'openai', name: 'OpenAI', status: 'connected', color: '#10A37F' },
  { id: 'groq', name: 'Groq', status: 'connected', color: '#F55036' },
  { id: 'gemini', name: 'Gemini', status: 'connected', color: '#4285F4' },
  { id: 'openrouter', name: 'OpenRouter', status: 'not-linked', color: '#6366F1' },
  { id: 'ollama', name: 'Ollama', status: 'not-linked', color: '#FFFFFF' },
  { id: 'claude-code', name: 'Claude Code', status: 'connected', color: '#D4A574' },
  { id: 'cursor', name: 'Cursor', status: 'not-linked', color: '#00D4FF' },
  { id: 'copilot', name: 'Copilot', status: 'not-linked', color: '#6E40C9' },
];

export default function LLMStatusPanel() {
  const connectedCount = providers.filter(p => p.status === 'connected').length;

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>LLM Status</h3>
        <span className="text-[10px] text-jarvis-green font-semibold font-[family-name:var(--font-heading)] tracking-wider">
          {connectedCount} Connected
        </span>
      </div>
      <div className="flex-1 p-3 grid grid-cols-3 gap-2 content-start overflow-y-auto">
        {providers.map((provider) => (
          <div
            key={provider.id}
            className={`flex flex-col items-center gap-1 p-2 rounded border transition-all ${
              provider.status === 'connected'
                ? 'border-jarvis-border bg-jarvis-bg/30 hover:border-jarvis-border-glow'
                : 'border-jarvis-border-subtle bg-jarvis-bg/10 opacity-50'
            }`}
          >
            {/* Provider icon (colored dot) */}
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold"
              style={{ backgroundColor: `${provider.color}20`, color: provider.color }}
            >
              {provider.name.charAt(0)}
            </div>
            <p className="text-[9px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)] text-center leading-tight">
              {provider.name}
            </p>
            <p className={`text-[7px] font-semibold uppercase tracking-wider font-[family-name:var(--font-heading)] ${
              provider.status === 'connected' ? 'text-jarvis-green' : 'text-jarvis-text-muted'
            }`}>
              {provider.status === 'connected' ? 'Connected' : 'Not Linked'}
            </p>
          </div>
        ))}
      </div>
      <div className="px-3 py-2 border-t border-jarvis-border">
        <button className="text-[10px] text-jarvis-cyan font-semibold font-[family-name:var(--font-heading)] tracking-wider hover:text-jarvis-cyan/80 transition-colors">
          Manage Providers →
        </button>
      </div>
    </div>
  );
}
