'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Calendar, Mic, Play, ChevronRight } from 'lucide-react';

const commands = [
  { id: 'new-task', label: 'Start New Task', icon: Plus, color: 'text-jarvis-cyan' },
  { id: 'calendar', label: 'Open Calendar', icon: Calendar, color: 'text-jarvis-blue' },
  { id: 'voice', label: 'Start Voice Chat', icon: Mic, color: 'text-jarvis-green' },
  { id: 'workflow', label: 'Run Workflow', icon: Play, color: 'text-jarvis-amber' },
];

export default function QuickCommandsPanel() {
  const router = useRouter();

  const handleClick = (id: string) => {
    switch (id) {
      case 'new-task':
        window.dispatchEvent(new CustomEvent('jarvis:new-task'));
        break;
      case 'calendar':
        router.push('/calendar');
        break;
      case 'voice':
        router.push('/conversations');
        break;
      case 'workflow':
        router.push('/tasks');
        break;
    }
  };

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>Quick Commands</h3>
      </div>
      <div className="flex-1 p-3 space-y-2 overflow-y-auto">
        {commands.map((cmd) => {
          const Icon = cmd.icon;
          return (
            <button
              key={cmd.id}
              onClick={() => handleClick(cmd.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md border border-jarvis-border-subtle hover:border-jarvis-cyan/30 hover:bg-jarvis-cyan/[0.03] transition-all group text-left"
            >
              <div className="w-7 h-7 rounded flex items-center justify-center bg-jarvis-bg/50 group-hover:bg-jarvis-cyan/10 transition-colors">
                <Icon size={14} className={`${cmd.color} group-hover:text-jarvis-cyan transition-colors`} />
              </div>
              <span className="flex-1 text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">
                {cmd.label}
              </span>
              <ChevronRight size={12} className="text-jarvis-text-muted group-hover:text-jarvis-cyan transition-colors" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
