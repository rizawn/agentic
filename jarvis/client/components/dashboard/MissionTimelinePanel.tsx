'use client';

import React from 'react';
import type { Task } from '@/lib/types';

interface MissionTimelinePanelProps {
  tasks: Task[];
}

export default function MissionTimelinePanel({ tasks }: MissionTimelinePanelProps) {
  const formatTime = (ts?: string) => {
    if (!ts) return '';
    try {
      const d = new Date(ts);
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    } catch {
      return ts;
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'done': return { label: 'Done', color: 'text-jarvis-green', dot: 'bg-jarvis-green' };
      case 'running': return { label: 'In Progress', color: 'text-jarvis-cyan', dot: 'bg-jarvis-cyan' };
      case 'waiting': case 'queued': return { label: 'Waiting', color: 'text-jarvis-amber', dot: 'bg-jarvis-amber' };
      case 'failed': return { label: 'Failed', color: 'text-jarvis-red', dot: 'bg-jarvis-red' };
      default: return { label: status, color: 'text-jarvis-text-muted', dot: 'bg-jarvis-text-muted' };
    }
  };

  // Sort tasks by startedAt or createdAt for timeline
  const sortedTasks = [...tasks].sort((a, b) => {
    const ta = new Date(a.startedAt || a.createdAt).getTime();
    const tb = new Date(b.startedAt || b.createdAt).getTime();
    return tb - ta;
  }).slice(0, 5);

  return (
    <div className="hud-panel flex flex-col h-full">
      <div className="hud-panel-header">
        <h3>Mission Timeline</h3>
        <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
          Today
        </span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {sortedTasks.map((task) => {
          const statusInfo = getStatusInfo(task.status);
          const time = formatTime(task.startedAt || task.createdAt);
          const duration = task.status === 'done' && task.completedAt && task.startedAt
            ? `${Math.round((new Date(task.completedAt).getTime() - new Date(task.startedAt).getTime()) / 60000)}m`
            : task.status === 'running'
            ? `${task.progress}%`
            : '';
          return (
            <div
              key={task.id}
              className="flex items-center gap-3 px-3 py-2.5 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors"
            >
              {/* Time */}
              <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-mono)] w-10 shrink-0">
                {time}
              </span>

              {/* Timeline dot + line */}
              <div className="flex flex-col items-center">
                <div className={`w-2 h-2 rounded-full ${statusInfo.dot} shadow-[0_0_6px_currentColor]`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-jarvis-text-primary truncate font-[family-name:var(--font-heading)]">
                  {task.title}
                </p>
              </div>

              {/* Status */}
              <div className="text-right shrink-0">
                <p className={`text-[9px] font-semibold ${statusInfo.color} font-[family-name:var(--font-heading)] tracking-wider`}>
                  {statusInfo.label}
                </p>
                {duration && (
                  <p className="text-[8px] text-jarvis-text-muted font-[family-name:var(--font-mono)]">
                    {duration}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="px-3 py-2 border-t border-jarvis-border">
        <button className="text-[10px] text-jarvis-cyan font-semibold font-[family-name:var(--font-heading)] tracking-wider hover:text-jarvis-cyan/80 transition-colors">
          View Full Schedule →
        </button>
      </div>
    </div>
  );
}
