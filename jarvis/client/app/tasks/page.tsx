'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  ListTodo, Search, Plus, X, AlertCircle,
  Clock, CheckCircle, XCircle, MoreHorizontal,
  Loader2, ArrowUpDown,
} from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchTasks, cancelTask } from '@/lib/api';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { mockTasks } from '@/lib/mockData';
import type { Task } from '@/lib/types';

const TABS = ['All', 'Running', 'Waiting', 'Done', 'Failed'] as const;
const PRIORITY_COLORS: Record<string, string> = {
  high: 'text-jarvis-red',
  medium: 'text-jarvis-amber',
  low: 'text-jarvis-text-muted',
};
const PRIORITY_DOT: Record<string, string> = {
  high: 'bg-jarvis-red',
  medium: 'bg-jarvis-amber',
  low: 'bg-jarvis-text-muted',
};

const statusFilterMap: Record<string, string[]> = {
  All: [],
  Running: ['running'],
  Waiting: ['waiting', 'queued', 'waiting_approval'],
  Done: ['done'],
  Failed: ['failed', 'cancelled'],
};

function formatDate(ts?: string): string {
  if (!ts) return '';
  try {
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  } catch {
    return ts;
  }
}

function formatDuration(start?: string, end?: string): string {
  if (!start || !end) return '';
  const diff = new Date(end).getTime() - new Date(start).getTime();
  if (diff < 60000) return `${Math.round(diff / 1000)}s`;
  return `${Math.round(diff / 60000)}m`;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'priority'>('newest');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchTasks();
        if (data) setTasks(data);
      } catch {}
    };
    load();

    connectWebSocket();
    const remove = addWSListener((event) => {
      if (event.type === 'task_update') {
        setTasks((prev) => {
          // New task not in the list yet (created via Ctrl+N / another page) — refetch
          if (!prev.some((t) => t.id === event.taskId)) {
            load();
            return prev;
          }
          return prev.map((t) => t.id === event.taskId ? { ...t, status: event.status, progress: event.progress } : t);
        });
      }
    });

    return () => { remove(); disconnectWebSocket(); };
  }, []);

  // Escape clears selection (Ctrl+N / New Task modal handled globally by JarvisShell)
  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTask(null);
    };
    window.addEventListener('keydown', kd);
    return () => window.removeEventListener('keydown', kd);
  }, []);

  const handleCancelTask = useCallback(async (taskId: string) => {
    try {
      await cancelTask(taskId);
      setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, status: 'cancelled', progress: t.progress } : t));
    } catch {}
  }, []);

  // Filtering
  let filteredTasks = activeTab === 'All'
    ? tasks
    : tasks.filter((t) => statusFilterMap[activeTab]?.includes(t.status));

  if (searchQuery) {
    filteredTasks = filteredTasks.filter((t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sorting
  filteredTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    const prio = { high: 3, medium: 2, low: 1 };
    return (prio[b.priority] || 0) - (prio[a.priority] || 0);
  });

  const getTabCount = (tab: string): number => {
    if (tab === 'All') return tasks.length;
    return tasks.filter((t) => statusFilterMap[tab]?.includes(t.status)).length;
  };

  const getStatusBadge = (status: string) => {
    const labels: Record<string, string> = { running: 'Running', waiting: 'Waiting', queued: 'Queued', waiting_approval: 'Approval', done: 'Done', failed: 'Failed', cancelled: 'Cancelled' };
    const badgeClass: Record<string, string> = { running: 'badge-running', waiting: 'badge-waiting', queued: 'badge-queued', waiting_approval: 'badge-waiting', done: 'badge-done', failed: 'badge-failed', cancelled: 'badge-cancelled' };
    return <span className={`status-badge ${badgeClass[status] || 'badge-queued'}`}>{labels[status] || status}</span>;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Loader2 size={14} className="text-jarvis-cyan animate-spin" />;
      case 'done': return <CheckCircle size={14} className="text-jarvis-green" />;
      case 'failed': return <XCircle size={14} className="text-jarvis-red" />;
      case 'waiting': case 'queued': return <Clock size={14} className="text-jarvis-amber" />;
      default: return <Clock size={14} className="text-jarvis-text-muted" />;
    }
  };

  const selectedTaskData = tasks.find((t) => t.id === selectedTask);

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Page Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-cyan/15 border border-jarvis-cyan/30 flex items-center justify-center">
              <ListTodo size={16} className="text-jarvis-cyan" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Task Queue</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                {tasks.filter((t) => t.status === 'running').length} Running • {tasks.filter((t) => ['waiting', 'queued'].includes(t.status)).length} Queued
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
                className="form-input pl-9 w-56 text-xs py-2"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-jarvis-text-muted hover:text-jarvis-cyan">
                  <X size={12} />
                </button>
              )}
            </div>
            <button
              onClick={() => setSortBy(sortBy === 'newest' ? 'oldest' : sortBy === 'oldest' ? 'priority' : 'newest')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-jarvis-border text-xs text-jarvis-text-secondary hover:bg-white/4 transition-all font-[family-name:var(--font-heading)]"
            >
              <ArrowUpDown size={12} />
              {sortBy === 'newest' ? 'Newest' : sortBy === 'oldest' ? 'Oldest' : 'Priority'}
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('jarvis:new-task'))}
              className="btn-primary flex items-center gap-2 text-xs py-2 px-4"
            >
              <Plus size={14} />
              New Task
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 shrink-0">
          {TABS.map((tab) => {
            const count = getTabCount(tab);
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-all font-[family-name:var(--font-heading)] tracking-wider ${
                  activeTab === tab
                    ? 'text-jarvis-cyan bg-jarvis-cyan-dim border border-jarvis-cyan/20'
                    : 'text-jarvis-text-muted hover:text-jarvis-text-secondary border border-transparent'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_380px] gap-4">
          {/* Task List */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto">
              {filteredTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-jarvis-text-muted">
                  <ListTodo size={32} className="mb-3 opacity-20" />
                  <p className="text-sm font-[family-name:var(--font-heading)]">No tasks found</p>
                  <p className="text-[10px] mt-1">Try a different filter or create a new task</p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => setSelectedTask(task.id)}
                    className={`w-full text-left px-4 py-3.5 border-b border-jarvis-border-subtle transition-all ${
                      selectedTask === task.id
                        ? 'bg-jarvis-cyan/[0.06] border-l-2 border-l-jarvis-cyan'
                        : 'hover:bg-jarvis-cyan/[0.02]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="mt-0.5 shrink-0">{getStatusIcon(task.status)}</div>
                        <div className="min-w-0 flex-1">
                          <h4 className={`text-[12.5px] font-medium font-[family-name:var(--font-heading)] leading-tight truncate ${
                            task.status === 'failed' ? 'text-jarvis-red' : 'text-jarvis-text-primary'
                          }`}>
                            {task.title}
                            {task.status === 'failed' && <AlertCircle size={11} className="inline ml-1 -mt-0.5" />}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] font-medium ${
                              task.agentId === 'claude-code' ? 'text-jarvis-cyan' : 'text-jarvis-blue'
                            } font-[family-name:var(--font-heading)]`}>
                              {task.agentId === 'claude-code' ? 'Claude Code' : 'Codex'}
                            </span>
                            <span className="text-jarvis-text-muted text-[10px]">•</span>
                            <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">
                              {formatDate(task.createdAt)}
                            </span>
                            <span className="text-jarvis-text-muted text-[10px]">•</span>
                            <div className="flex items-center gap-1">
                              <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[task.priority]}`} />
                              <span className={`text-[10px] font-[family-name:var(--font-heading)] ${PRIORITY_COLORS[task.priority]}`}>
                                {task.priority}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0">{getStatusBadge(task.status)}</div>
                    </div>

                    {task.status === 'running' && (
                      <div className="mt-2.5 ml-[26px]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">Progress</span>
                          <span className="text-[10px] font-bold text-jarvis-cyan font-[family-name:var(--font-mono)]">{task.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-bar-fill" style={{ width: `${task.progress}%` }} />
                        </div>
                      </div>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Task Detail Panel */}
          <div className="hud-panel flex flex-col min-h-0">
            {selectedTaskData ? (
              <>
                <div className="hud-panel-header">
                  <h3>Task Detail</h3>
                  <button onClick={() => setSelectedTask(null)} className="p-1.5 rounded text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan/[0.05] transition-all">
                    <X size={14} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Title & Status */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      {getStatusBadge(selectedTaskData.status)}
                      <div className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[selectedTaskData.priority]}`} />
                        <span className={`text-[10px] font-semibold ${PRIORITY_COLORS[selectedTaskData.priority]} uppercase font-[family-name:var(--font-heading)]`}>
                          {selectedTaskData.priority}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedTaskData.title}</h3>
                    {selectedTaskData.description && (
                      <p className="text-[11px] text-jarvis-text-muted mt-2 leading-relaxed">{selectedTaskData.description}</p>
                    )}
                  </div>

                  {/* Progress */}
                  {selectedTaskData.status === 'running' && (
                    <div className="p-3 rounded border border-jarvis-cyan/20 bg-jarvis-cyan/[0.03]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Progress</span>
                        <span className="text-lg font-bold text-jarvis-cyan font-[family-name:var(--font-display)]">{selectedTaskData.progress}%</span>
                      </div>
                      <div className="progress-bar" style={{ height: 4 }}>
                        <div className="progress-bar-fill" style={{ width: `${selectedTaskData.progress}%` }} />
                      </div>
                    </div>
                  )}

                  {/* Failed reason */}
                  {selectedTaskData.status === 'failed' && selectedTaskData.failedReason && (
                    <div className="p-3 rounded border border-jarvis-red/20 bg-jarvis-red/[0.05]">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertCircle size={12} className="text-jarvis-red" />
                        <span className="text-[10px] font-semibold text-jarvis-red font-[family-name:var(--font-heading)] uppercase tracking-wider">Error</span>
                      </div>
                      <p className="text-[11px] text-jarvis-red/80 font-[family-name:var(--font-mono)]">{selectedTaskData.failedReason}</p>
                    </div>
                  )}

                  {/* Details Grid */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                      <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Agent</span>
                      <span className={`text-[11px] font-medium ${selectedTaskData.agentId === 'claude-code' ? 'text-jarvis-cyan' : 'text-jarvis-blue'} font-[family-name:var(--font-heading)]`}>
                        {selectedTaskData.agentId === 'claude-code' ? 'Claude Code' : 'Codex'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                      <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Memory</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedTaskData.memoryMode}</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                      <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Permission</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-heading)]">{selectedTaskData.permissionMode}</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                      <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Created</span>
                      <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">{formatDate(selectedTaskData.createdAt)}</span>
                    </div>
                    {selectedTaskData.startedAt && (
                      <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                        <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Started</span>
                        <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">{formatDate(selectedTaskData.startedAt)}</span>
                      </div>
                    )}
                    {selectedTaskData.completedAt && (
                      <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                        <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Completed</span>
                        <span className="text-[11px] text-jarvis-text-primary font-[family-name:var(--font-mono)]">{formatDate(selectedTaskData.completedAt)}</span>
                      </div>
                    )}
                    {selectedTaskData.startedAt && selectedTaskData.completedAt && (
                      <div className="flex items-center justify-between py-1.5 border-b border-jarvis-border-subtle">
                        <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">Duration</span>
                        <span className="text-[11px] text-jarvis-green font-[family-name:var(--font-mono)]">{formatDuration(selectedTaskData.startedAt, selectedTaskData.completedAt)}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  {(selectedTaskData.status === 'running' || selectedTaskData.status === 'waiting' || selectedTaskData.status === 'queued') && (
                    <button
                      onClick={() => handleCancelTask(selectedTaskData.id)}
                      className="w-full flex items-center justify-center gap-2 py-2 rounded border border-jarvis-red/30 text-jarvis-red text-xs font-[family-name:var(--font-heading)] hover:bg-jarvis-red/10 transition-all"
                    >
                      <XCircle size={14} />
                      Cancel Task
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MoreHorizontal size={32} className="text-jarvis-text-muted mx-auto mb-3 opacity-20" />
                  <p className="text-sm text-jarvis-text-muted font-[family-name:var(--font-heading)]">Select a task to view details</p>
                  <p className="text-[10px] text-jarvis-text-muted mt-1">Or press Ctrl+N to create a new task</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
