'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon, ChevronLeft, ChevronRight,
  Clock, Bot, CheckCircle, Loader2, XCircle,
} from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchTasks } from '@/lib/api';
import { useMounted } from '@/lib/useMounted';
import { mockTasks } from '@/lib/mockData';
import type { Task } from '@/lib/types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

const STATUS_ICONS: Record<string, React.ReactElement> = {
  running: <Loader2 size={10} className="text-jarvis-cyan animate-spin" />,
  done: <CheckCircle size={10} className="text-jarvis-green" />,
  failed: <XCircle size={10} className="text-jarvis-red" />,
  waiting: <Clock size={10} className="text-jarvis-amber" />,
  queued: <Clock size={10} className="text-jarvis-amber" />,
};

export default function CalendarPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(new Date().getDate());
  const mounted = useMounted();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchTasks();
        if (data) setTasks(data);
      } catch {}
    };
    load();
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => { setCurrentDate(new Date()); setSelectedDay(today.getDate()); };

  // Map tasks to days
  const tasksByDay: Record<number, Task[]> = {};
  tasks.forEach((task) => {
    const d = new Date(task.createdAt);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const day = d.getDate();
      if (!tasksByDay[day]) tasksByDay[day] = [];
      tasksByDay[day].push(task);
    }
  });

  const selectedDayTasks = selectedDay ? (tasksByDay[selectedDay] || []) : [];

  // Build calendar grid
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  if (!mounted) {
    return (
      <JarvisShell fullWidth>
        <div className="h-full flex items-center justify-center">
          <Loader2 size={24} className="text-jarvis-cyan animate-spin" />
        </div>
      </JarvisShell>
    );
  }

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-blue/15 border border-jarvis-blue/30 flex items-center justify-center">
              <CalendarIcon size={16} className="text-jarvis-blue" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">Calendar</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                Task schedule and timeline
              </p>
            </div>
          </div>
          <button onClick={goToToday} className="btn-secondary text-xs py-1.5 px-3">Today</button>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_320px] gap-4">
          {/* Calendar Grid */}
          <div className="hud-panel flex flex-col min-h-0">
            {/* Month Navigation */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-jarvis-border">
              <button onClick={prevMonth} className="p-1.5 rounded text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan/[0.05] transition-all">
                <ChevronLeft size={16} />
              </button>
              <h2 className="text-sm font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider">
                {MONTHS[month]} {year}
              </h2>
              <button onClick={nextMonth} className="p-1.5 rounded text-jarvis-text-muted hover:text-jarvis-cyan hover:bg-jarvis-cyan/[0.05] transition-all">
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 border-b border-jarvis-border-subtle">
              {DAYS.map((day) => (
                <div key={day} className="text-center py-2 text-[10px] font-semibold text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 grid grid-cols-7 auto-rows-fr overflow-hidden">
              {calendarDays.map((day, idx) => {
                const isToday = isCurrentMonth && day === today.getDate();
                const isSelected = day === selectedDay;
                const dayTasks = day ? (tasksByDay[day] || []) : [];

                return (
                  <button
                    key={idx}
                    onClick={() => day && setSelectedDay(day)}
                    disabled={!day}
                    className={`relative p-1.5 border-b border-r border-jarvis-border-subtle text-left transition-all ${
                      isSelected ? 'bg-jarvis-cyan/[0.06]' : day ? 'hover:bg-jarvis-cyan/[0.02]' : ''
                    }`}
                  >
                    {day && (
                      <>
                        <span className={`text-[11px] font-medium font-[family-name:var(--font-heading)] ${
                          isToday
                            ? 'text-jarvis-cyan font-bold'
                            : isSelected
                            ? 'text-jarvis-text-primary'
                            : 'text-jarvis-text-secondary'
                        }`}>
                          {isToday ? (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-jarvis-cyan/20 border border-jarvis-cyan/30">
                              {day}
                            </span>
                          ) : day}
                        </span>
                        {dayTasks.length > 0 && (
                          <div className="flex gap-0.5 mt-1 flex-wrap">
                            {dayTasks.slice(0, 3).map((task) => (
                              <div
                                key={task.id}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  task.status === 'done' ? 'bg-jarvis-green' :
                                  task.status === 'running' ? 'bg-jarvis-cyan' :
                                  task.status === 'failed' ? 'bg-jarvis-red' :
                                  'bg-jarvis-amber'
                                }`}
                              />
                            ))}
                            {dayTasks.length > 3 && (
                              <span className="text-[7px] text-jarvis-text-muted font-[family-name:var(--font-mono)]">+{dayTasks.length - 3}</span>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Day Tasks */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="hud-panel-header">
              <h3>{selectedDay ? `${MONTHS[month]} ${selectedDay}` : 'Select a day'}</h3>
              <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">
                {selectedDayTasks.length} tasks
              </span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {selectedDayTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-jarvis-text-muted">
                  <CalendarIcon size={24} className="mb-2 opacity-20" />
                  <p className="text-xs font-[family-name:var(--font-heading)]">No tasks on this day</p>
                </div>
              ) : (
                selectedDayTasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 px-4 py-3 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors">
                    <div className="mt-0.5 shrink-0">
                      {STATUS_ICONS[task.status] || <Clock size={10} className="text-jarvis-text-muted" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-medium text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{task.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Bot size={9} className="text-jarvis-text-muted" />
                        <span className="text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">
                          {task.agentId === 'claude-code' ? 'Claude Code' : 'Codex'}
                        </span>
                      </div>
                      {task.status === 'running' && (
                        <div className="mt-1.5">
                          <div className="progress-bar" style={{ height: 2 }}>
                            <div className="progress-bar-fill" style={{ width: `${task.progress}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                    <span className={`status-badge ${
                      task.status === 'done' ? 'badge-done' :
                      task.status === 'running' ? 'badge-running' :
                      task.status === 'failed' ? 'badge-failed' :
                      'badge-waiting'
                    }`} style={{ fontSize: '8px' }}>
                      {task.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
