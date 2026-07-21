'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Cpu,
  Bot,
  ListTodo,
  Calendar,
  Brain,
  MessageSquare,
  BookOpen,
  Wrench,
  GitBranch,
  Activity,
  Mic,
  Focus,
  } from 'lucide-react';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  agents: { id: string; name: string; status: string }[];
  memorySources: { id: string; name: string; status: string }[];
}

const navItems = [
  { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
  { id: 'aicore', label: 'AI Core', icon: Cpu },
  { id: 'agents', label: 'Agents', icon: Bot, badge: null },
  { id: 'tasks', label: 'Tasks', icon: ListTodo, badge: 5 },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'memory', label: 'Memory', icon: Brain },
  { id: 'conversations', label: 'Conversations', icon: MessageSquare, badge: 12 },
  { id: 'graph', label: 'Knowledge Base', icon: BookOpen },
  { id: 'logs', label: 'Tools & Skills', icon: Wrench, badge: 18 },
  { id: 'settings', label: 'Workflows', icon: GitBranch },
  { id: 'monitor', label: 'System Monitor', icon: Activity },
];

export default function Sidebar({ activePage, onNavigate, agents }: SidebarProps) {
  const [isListening, setIsListening] = useState(false);

  // Count running agents for badge
  const runningAgents = agents.filter(a => a.status === 'running').length;
  const navItemsWithDynamic = navItems.map(item => {
    if (item.id === 'agents') return { ...item, badge: runningAgents > 0 ? runningAgents : null };
    return item;
  });

  return (
    <aside className="flex flex-col h-full bg-jarvis-panel-solid border-r border-jarvis-border" style={{ width: 'var(--sidebar-width)', minWidth: 'var(--sidebar-width)' }}>
      {/* Arc Reactor Branding */}
      <div className="px-4 pt-5 pb-4 border-b border-jarvis-border">
        <div className="flex items-center gap-3">
          {/* Arc Reactor Icon */}
          <div className="relative w-9 h-9 shrink-0">
            <div className="absolute inset-0 rounded-full border border-jarvis-cyan/30 animate-rotate-slow" />
            <div className="absolute inset-1 rounded-full border border-jarvis-cyan/20" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
            <div className="absolute inset-2 rounded-full bg-jarvis-cyan/10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-jarvis-cyan/60 shadow-[0_0_10px_rgba(0,240,255,0.6)]" />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-[0.2em] text-jarvis-cyan font-[family-name:var(--font-display)] hud-text-glow">
              JARVIS
            </h1>
            <p className="text-[9px] font-semibold tracking-[0.15em] text-jarvis-text-muted uppercase font-[family-name:var(--font-heading)]">
              Command Center
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItemsWithDynamic.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`sidebar-item w-full text-left ${isActive ? 'sidebar-item-active' : ''}`}
            >
              <Icon size={15} strokeWidth={1.6} className={isActive ? 'text-jarvis-cyan' : ''} />
              <span className="flex-1 text-[12.5px]">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-jarvis-cyan-dim text-jarvis-cyan font-[family-name:var(--font-heading)]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Voice Status Section */}
      <div className="border-t border-jarvis-border px-3 py-3">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold tracking-[0.12em] text-jarvis-cyan uppercase font-[family-name:var(--font-heading)]">
            Voice Status
          </span>
          <span className="text-jarvis-cyan text-xs">›</span>
        </div>

        {/* Waveform */}
        <div className="voice-waveform mb-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="voice-waveform-bar"
              style={{
                animationDelay: `${i * 0.08}s`,
                opacity: isListening ? 0.8 : 0.2,
                height: isListening ? undefined : '3px',
              }}
            />
          ))}
        </div>

        <p className="text-[10px] text-jarvis-text-muted text-center mb-3 font-[family-name:var(--font-heading)] tracking-wider">
          {isListening ? 'Listening...' : 'Tap to Speak'}
        </p>

        {/* Mic Button */}
        <button
          onClick={() => setIsListening(!isListening)}
          className={`w-12 h-12 mx-auto flex items-center justify-center rounded-full border transition-all ${
            isListening
              ? 'border-jarvis-cyan bg-jarvis-cyan/10 shadow-[0_0_20px_rgba(0,240,255,0.3)] animate-glow-pulse'
              : 'border-jarvis-border bg-jarvis-bg hover:border-jarvis-cyan/40'
          }`}
        >
          <Mic size={18} className={isListening ? 'text-jarvis-cyan' : 'text-jarvis-text-muted'} />
        </button>

        {/* Focus Mode Toggle */}
        <button className="flex items-center gap-2 mt-3 px-3 py-1.5 rounded border border-jarvis-border text-[10px] text-jarvis-text-muted hover:text-jarvis-text-primary hover:border-jarvis-border-glow transition-all w-full justify-center font-[family-name:var(--font-heading)] tracking-wider uppercase">
          <Focus size={11} />
          Focus Mode
        </button>
      </div>
    </aside>
  );
}
