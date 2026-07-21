'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Radio } from 'lucide-react';
import TerminalInput from '@/components/terminal/TerminalInput';
import type { LogEntry } from '@/lib/types';

interface LiveIntelligenceFeedProps {
  logs: LogEntry[];
  onSendCommand?: (command: string) => void;
}

const FEED_LABELS: Record<string, { text: string; color: string; bg: string }> = {
  info: { text: 'INFO', color: 'text-jarvis-blue', bg: 'bg-jarvis-blue/15' },
  success: { text: 'DONE', color: 'text-jarvis-green', bg: 'bg-jarvis-green/15' },
  warning: { text: 'WARN', color: 'text-jarvis-amber', bg: 'bg-jarvis-amber/15' },
  error: { text: 'ALERT', color: 'text-jarvis-red', bg: 'bg-jarvis-red/15' },
  command: { text: 'CMD', color: 'text-jarvis-cyan', bg: 'bg-jarvis-cyan/15' },
  approval: { text: 'WARN', color: 'text-jarvis-amber', bg: 'bg-jarvis-amber/15' },
  system: { text: 'LIVE', color: 'text-jarvis-green', bg: 'bg-jarvis-green/15' },
};

export default function LiveIntelligenceFeed({ logs, onSendCommand }: LiveIntelligenceFeedProps) {
  const router = useRouter();
  const recentLogs = logs.slice(-8).reverse();

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>Live Intelligence Feed</h3>
        <div className="flex items-center gap-1.5">
          <Radio size={10} className="text-jarvis-red animate-pulse" />
          <span className="text-[9px] font-bold text-jarvis-red uppercase font-[family-name:var(--font-heading)] tracking-wider">
            Live
          </span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {recentLogs.map((log, idx) => {
          const labelConfig = FEED_LABELS[log.level] || FEED_LABELS.info;
          return (
            <div
              key={log.id || idx}
              className="flex items-start gap-2 px-3 py-2 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-jarvis-text-primary leading-tight truncate">
                  {log.message.replace(/^(Claude: |> User: |> Task: )/, '')}
                </p>
                <p className="text-[9px] text-jarvis-text-muted mt-0.5 font-[family-name:var(--font-mono)]">
                  {log.agentId || 'system'}
                </p>
              </div>
              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${labelConfig.bg} ${labelConfig.color} font-[family-name:var(--font-heading)] tracking-wider shrink-0`}>
                {labelConfig.text}
              </span>
            </div>
          );
        })}
      </div>
      <div className="px-3 py-2 border-t border-jarvis-border">
        <button
          onClick={() => router.push('/logs')}
          className="text-[10px] text-jarvis-cyan font-semibold font-[family-name:var(--font-heading)] tracking-wider hover:text-jarvis-cyan/80 transition-colors"
        >
          View All Intelligence →
        </button>
      </div>
      {onSendCommand && <TerminalInput onSend={onSendCommand} />}
    </div>
  );
}
