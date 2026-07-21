'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  FileText, Search, Trash2, Pause, Play, X, Radio, ArrowDown, } from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { fetchLogs } from '@/lib/api';
import { connectWebSocket, addWSListener, disconnectWebSocket } from '@/lib/websocket';
import { mockLogs } from '@/lib/mockData';
import type { LogEntry } from '@/lib/types';

const LEVEL_STYLES: Record<string, { label: string; color: string; bg: string; textClass: string }> = {
  info:     { label: 'INFO',     color: '#1E90FF', bg: 'bg-jarvis-blue/15',   textClass: 'terminal-line-info' },
  success:  { label: 'SUCCESS',  color: '#00FF88', bg: 'bg-jarvis-green/15',  textClass: 'terminal-line-success' },
  warning:  { label: 'WARN',     color: '#FFB800', bg: 'bg-jarvis-amber/15',  textClass: 'terminal-line-warning' },
  error:    { label: 'ERROR',    color: '#FF3B5C', bg: 'bg-jarvis-red/15',    textClass: 'terminal-line-error' },
  command:  { label: 'CMD',      color: '#00F0FF', bg: 'bg-jarvis-cyan/15',   textClass: 'terminal-line-command' },
  approval: { label: 'APPROVAL', color: '#FFB800', bg: 'bg-jarvis-amber/15',  textClass: 'terminal-line-approval' },
  system:   { label: 'SYSTEM',   color: '#1E90FF', bg: 'bg-jarvis-blue/15',   textClass: 'terminal-line-system' },
};

const AGENT_FILTERS = [
  { value: '', label: 'All Agents' },
  { value: 'claude-code', label: 'Claude Code' },
  { value: 'codex', label: 'Codex' },
  { value: 'system', label: 'System' },
];

const LEVEL_FILTERS: { value: string; label: string }[] = [
  { value: '', label: 'All Levels' },
  { value: 'info', label: 'Info' },
  { value: 'success', label: 'Success' },
  { value: 'warning', label: 'Warning' },
  { value: 'error', label: 'Error' },
  { value: 'command', label: 'Command' },
  { value: 'system', label: 'System' },
];

export default function LogsPage() {
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [agentFilter, setAgentFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const logIdCounter = useRef(200);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchLogs({ limit: 500 });
        if (data && data.length > 0) setLogs(data);
      } catch {}
    };
    load();
  }, []);

  useEffect(() => {
    connectWebSocket();
    const remove = addWSListener((event) => {
      if (isPaused) return;
      if (event.type === 'log') {
        const newLog: LogEntry = {
          id: `ws_log_${++logIdCounter.current}`,
          taskId: event.taskId,
          agentId: event.agentId,
          level: event.level,
          message: event.message,
          timestamp: event.timestamp,
        };
        setLogs((prev) => [...prev, newLog]);
      }
    });

    return () => { remove(); disconnectWebSocket(); };
  }, [isPaused]);

  // Auto-scroll
  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const handleClearLogs = useCallback(() => setLogs([]), []);

  // Filtering
  let filteredLogs = logs;
  if (agentFilter) {
    filteredLogs = filteredLogs.filter((l) => l.agentId === agentFilter);
  }
  if (levelFilter) {
    filteredLogs = filteredLogs.filter((l) => l.level === levelFilter);
  }
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredLogs = filteredLogs.filter((l) => l.message.toLowerCase().includes(query));
  }

  const formatTimestamp = (ts: string) => {
    if (ts.includes(':') && ts.length <= 8) return ts;
    try {
      const d = new Date(ts);
      return d.toTimeString().slice(0, 8);
    } catch {
      return ts;
    }
  };

  // Count by level
  const levelCounts: Record<string, number> = {};
  logs.forEach((l) => { levelCounts[l.level] = (levelCounts[l.level] || 0) + 1; });

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-3">
        {/* Page Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-blue/15 border border-jarvis-blue/30 flex items-center justify-center">
              <FileText size={16} className="text-jarvis-blue" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">System Logs</h1>
              <div className="flex items-center gap-2">
                <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                  {filteredLogs.length} entries
                  {filteredLogs.length !== logs.length && ` (${logs.length} total)`}
                </p>
                {!isPaused && (
                  <div className="flex items-center gap-1">
                    <Radio size={8} className="text-jarvis-red animate-pulse" />
                    <span className="text-[9px] font-bold text-jarvis-red uppercase font-[family-name:var(--font-heading)] tracking-wider">Live</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-jarvis-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search logs..."
                className="form-input pl-9 w-52 text-xs py-1.5"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-jarvis-text-muted hover:text-jarvis-cyan">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Agent Filter */}
            <select
              value={agentFilter}
              onChange={(e) => setAgentFilter(e.target.value)}
              className="form-select text-xs py-1.5 w-32"
            >
              {AGENT_FILTERS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>

            {/* Level Filter */}
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="form-select text-xs py-1.5 w-28"
            >
              {LEVEL_FILTERS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>

            {/* Pause/Play */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-[family-name:var(--font-heading)] transition-all ${
                isPaused
                  ? 'border-jarvis-amber/40 text-jarvis-amber bg-jarvis-amber/[0.05]'
                  : 'border-jarvis-border text-jarvis-text-secondary hover:bg-white/4'
              }`}
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>

            {/* Auto-scroll */}
            <button
              onClick={() => setAutoScroll(!autoScroll)}
              className={`p-1.5 rounded border transition-all ${
                autoScroll
                  ? 'border-jarvis-cyan/30 text-jarvis-cyan bg-jarvis-cyan/[0.05]'
                  : 'border-jarvis-border text-jarvis-text-muted hover:text-jarvis-text-secondary'
              }`}
              title={autoScroll ? 'Auto-scroll ON' : 'Auto-scroll OFF'}
            >
              <ArrowDown size={14} />
            </button>

            {/* Clear */}
            <button
              onClick={handleClearLogs}
              className="p-1.5 rounded border border-jarvis-border text-jarvis-text-muted hover:text-jarvis-red hover:border-jarvis-red/30 transition-all"
              title="Clear logs"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {/* Level Summary Bar */}
        <div className="flex items-center gap-3 shrink-0">
          {Object.entries(LEVEL_STYLES).map(([level, style]) => {
            const count = levelCounts[level] || 0;
            if (count === 0) return null;
            return (
              <button
                key={level}
                onClick={() => setLevelFilter(levelFilter === level ? '' : level)}
                className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-[family-name:var(--font-heading)] transition-all ${
                  levelFilter === level
                    ? `${style.bg} border border-current`
                    : 'text-jarvis-text-muted hover:text-jarvis-text-secondary'
                }`}
                style={levelFilter === level ? { color: style.color } : undefined}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.color }} />
                <span className="tracking-wider uppercase">{style.label}</span>
                <span className="font-bold font-[family-name:var(--font-mono)]">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Log Output */}
        <div className="flex-1 min-h-0 hud-panel scan-line-overlay flex flex-col">
          <div
            ref={logContainerRef}
            className="flex-1 overflow-y-auto terminal-output p-4"
            onScroll={() => {
              if (logContainerRef.current) {
                const { scrollTop, scrollHeight, clientHeight } = logContainerRef.current;
                if (scrollHeight - scrollTop - clientHeight > 50) {
                  setAutoScroll(false);
                }
              }
            }}
          >
            {filteredLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-jarvis-text-muted">
                <FileText size={32} className="mb-3 opacity-20" />
                <p className="text-sm font-[family-name:var(--font-heading)]">
                  {logs.length === 0 ? 'No logs yet' : 'No matching logs'}
                </p>
                <p className="text-[10px] mt-1">
                  {logs.length === 0 ? 'Logs will appear as agents process tasks' : 'Try adjusting your filters'}
                </p>
              </div>
            ) : (
              filteredLogs.map((log, idx) => {
                const style = LEVEL_STYLES[log.level] || LEVEL_STYLES.info;
                return (
                  <div
                    key={log.id || idx}
                    className="flex items-start gap-3 py-[3px] hover:bg-jarvis-cyan/[0.015] transition-colors group"
                  >
                    {/* Timestamp */}
                    <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-mono)] shrink-0 w-[68px] opacity-50 group-hover:opacity-80">
                      {formatTimestamp(log.timestamp)}
                    </span>

                    {/* Level Badge */}
                    <span
                      className={`text-[8px] font-bold px-1.5 py-0.5 rounded shrink-0 w-[52px] text-center tracking-wider ${style.bg}`}
                      style={{ color: style.color }}
                    >
                      {style.label}
                    </span>

                    {/* Agent */}
                    <span className={`text-[10px] font-semibold shrink-0 w-[80px] truncate font-[family-name:var(--font-heading)] ${
                      log.agentId === 'claude-code' ? 'text-jarvis-cyan/70' :
                      log.agentId === 'codex' ? 'text-jarvis-blue/70' :
                      'text-jarvis-text-muted/50'
                    }`}>
                      {log.agentId || 'system'}
                    </span>

                    {/* Message */}
                    <span className={`flex-1 text-[12.5px] ${style.textClass}`}>
                      {log.message}
                    </span>
                  </div>
                );
              })
            )}

            {/* Scroll-to-bottom anchor */}
            {!autoScroll && filteredLogs.length > 0 && (
              <div className="sticky bottom-2 flex justify-center mt-2">
                <button
                  onClick={() => {
                    setAutoScroll(true);
                    if (logContainerRef.current) {
                      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
                    }
                  }}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-jarvis-cyan/20 border border-jarvis-cyan/30 text-jarvis-cyan text-[10px] font-[family-name:var(--font-heading)] hover:bg-jarvis-cyan/30 transition-all shadow-lg"
                >
                  <ArrowDown size={11} />
                  Scroll to bottom
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
