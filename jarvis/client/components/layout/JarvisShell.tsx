'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Search, Bell, Settings, Grid3X3, User } from 'lucide-react';
import Sidebar from './Sidebar';
import StatusBar from './StatusBar';
import NewTaskModal from '@/components/dashboard/NewTaskModal';
import {
  fetchAgents, fetchMemorySources, createTask,
} from '@/lib/api';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { useMounted } from '@/lib/useMounted';
import { mockAgents, mockMemorySources } from '@/lib/mockData';
import type { Agent, MemorySource, CreateTaskRequest } from '@/lib/types';

interface JarvisShellProps {
  children: React.ReactNode;
  /** Set to true for sub-pages that don't use the 2-column dashboard layout */
  fullWidth?: boolean;
}

function LiveClock() {
  const mounted = useMounted();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (d: Date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const pad = (n: number) => n.toString().padStart(2, '0');

  const formatTime = (d: Date) => {
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };

  const period = time.getHours() >= 12 ? 'pm' : 'am';

  if (!mounted) {
    return (
      <div className="text-center">
        <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">&nbsp;</p>
        <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)] tracking-[0.1em] hud-text-glow">&nbsp;</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
        {formatDate(time)}
      </p>
      <p className="text-xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)] tracking-[0.1em] hud-text-glow">
        {formatTime(time)}
        <span className="text-xs text-jarvis-text-muted ml-1 font-normal">{period}</span>
      </p>
    </div>
  );
}

export default function JarvisShell({ children, fullWidth = false }: JarvisShellProps) {
  const router = useRouter();
  const pathname = usePathname();

  const activePage = pathname === '/' ? 'dashboard' : pathname.replace('/', '') || 'dashboard';
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [memorySources, setMemorySources] = useState<MemorySource[]>(mockMemorySources);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [a, m] = await Promise.all([
          fetchAgents().catch(() => null),
          fetchMemorySources().catch(() => null),
        ]);
        if (a) setAgents(a);
        if (m) setMemorySources(m);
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
    });

    return () => {
      remove();
      disconnectWebSocket();
    };
  }, []);

  // Keyboard shortcut + global "jarvis:new-task" event (dispatched by page buttons)
  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') { e.preventDefault(); setIsTaskModalOpen(true); }
      if (e.key === 'Escape') setIsTaskModalOpen(false);
    };
    const openModal = () => setIsTaskModalOpen(true);
    window.addEventListener('keydown', kd);
    window.addEventListener('jarvis:new-task', openModal);
    return () => {
      window.removeEventListener('keydown', kd);
      window.removeEventListener('jarvis:new-task', openModal);
    };
  }, []);

  const handleCreateTask = async (data: CreateTaskRequest) => {
    try { await createTask(data); } catch {}
  };

  return (
    <div className="dashboard-shell bg-jarvis-bg">
      {/* Sidebar — spans full height (grid-row: 1 / -1) */}
      <div className="shell-sidebar">
        <Sidebar
          activePage={activePage}
          onNavigate={(page) => router.push(page === 'dashboard' ? '/' : `/${page}`)}
          agents={agents}
          memorySources={memorySources}
        />
      </div>

      {/* Top Bar — fixed height row */}
      <header className="shell-topbar flex items-center justify-between px-4 border-b border-jarvis-border bg-jarvis-panel-solid/80 backdrop-blur-md">
        {/* Left: System Status */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-jarvis-green/30 bg-jarvis-green/5">
            <span className="text-[10px] font-bold tracking-[0.1em] text-jarvis-text-primary uppercase font-[family-name:var(--font-heading)]">
              System Status
            </span>
            <span className="status-dot status-dot-connected" style={{ width: 6, height: 6 }} />
            <span className="text-[10px] font-semibold text-jarvis-green uppercase font-[family-name:var(--font-heading)] tracking-wider">
              Optimal
            </span>
          </div>
        </div>

        {/* Center: Live Clock */}
        <div className="shrink-0">
          <LiveClock />
        </div>

        {/* Right: Search + Actions + User */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Search */}
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
            <input
              type="text"
              placeholder="Search..."
              className="w-36 pl-8 pr-3 py-1.5 rounded border border-jarvis-border bg-jarvis-bg/50 text-xs text-jarvis-text-primary placeholder:text-jarvis-text-muted focus:border-jarvis-cyan/40 focus:outline-none transition-colors font-[family-name:var(--font-heading)]"
            />
          </div>

          {/* Icon Buttons */}
          <button className="p-2 rounded hover:bg-jarvis-cyan-dim text-jarvis-text-muted hover:text-jarvis-cyan transition-all relative">
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-jarvis-red" />
          </button>
          <button className="p-2 rounded hover:bg-jarvis-cyan-dim text-jarvis-text-muted hover:text-jarvis-cyan transition-all">
            <Grid3X3 size={15} />
          </button>
          <button className="p-2 rounded hover:bg-jarvis-cyan-dim text-jarvis-text-muted hover:text-jarvis-cyan transition-all">
            <Settings size={15} />
          </button>

          {/* User */}
          <div className="flex items-center gap-2 pl-2 ml-1 border-l border-jarvis-border">
            <div className="text-right">
              <p className="text-[11px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)]">Operator</p>
              <p className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">Commander</p>
            </div>
            <div className="w-8 h-8 rounded-full border border-jarvis-cyan/30 bg-jarvis-cyan/10 flex items-center justify-center">
              <User size={14} className="text-jarvis-cyan" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Body — remaining space */}
      {fullWidth ? (
        <div className="shell-body-full">
          {children}
        </div>
      ) : (
        <div className="shell-body">
          {children}
        </div>
      )}

      {/* Fixed Status Bar at bottom */}
      <StatusBar />

      <NewTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} onSubmit={handleCreateTask} />
    </div>
  );
}
