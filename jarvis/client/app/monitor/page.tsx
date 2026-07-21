'use client';

import React, { useState, useEffect } from 'react';
import {
  Activity, Cpu, HardDrive, Zap, Server, Wifi, Radio,
  } from 'lucide-react';
import JarvisShell from '@/components/layout/JarvisShell';
import { connectWebSocket, addWSListener, disconnectWebSocket, getWSStatus } from '@/lib/websocket';
import { useMounted } from '@/lib/useMounted';

interface SystemMetric {
  label: string;
  value: string;
  unit: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  percentage?: number;
}

export default function MonitorPage() {
  const mounted = useMounted();
  const [uptime, setUptime] = useState(0);
  const [wsConnected, setWsConnected] = useState(false);

  useEffect(() => {
    // Uptime counter + real WS status poll
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1);
      setWsConnected(getWSStatus());
    }, 1000);

    connectWebSocket();
    const remove = addWSListener(() => {
      setWsConnected(true);
    });

    return () => {
      clearInterval(interval);
      remove();
      disconnectWebSocket();
    };
  }, []);

  const formatUptime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const metrics: SystemMetric[] = [
    { label: 'CPU Usage', value: '24', unit: '%', icon: Cpu, color: '#00F0FF', percentage: 24 },
    { label: 'Memory', value: '1.2', unit: 'GB', icon: HardDrive, color: '#00D4AA', percentage: 38 },
    { label: 'API Latency', value: '45', unit: 'ms', icon: Zap, color: '#FFB800', percentage: 15 },
    { label: 'WebSocket', value: wsConnected ? 'Connected' : 'Disconnected', unit: '', icon: Wifi, color: wsConnected ? '#00FF88' : '#FF3B5C', percentage: wsConnected ? 100 : 0 },
  ];

  const services = [
    { name: 'Express API Server', status: 'running', port: 4000, uptime: '99.9%' },
    { name: 'WebSocket Server', status: 'running', port: 4000, uptime: '99.8%' },
    { name: 'Obsidian Vault Watcher', status: 'running', port: null, uptime: '99.9%' },
    { name: 'Graphiti Service', status: 'stopped', port: 8000, uptime: '—' },
    { name: 'Vector Search (Qdrant)', status: 'stopped', port: 6333, uptime: '—' },
    { name: 'Token Usage Tracker', status: 'running', port: null, uptime: '100%' },
  ];

  const recentEvents = [
    { time: '14:32:05', event: 'Task completed: Auth Module Implementation', level: 'success' },
    { time: '14:28:12', event: 'Agent claude-code resumed from idle', level: 'info' },
    { time: '14:25:00', event: 'WebSocket client connected', level: 'info' },
    { time: '14:20:15', event: 'Memory re-index completed (128 notes)', level: 'success' },
    { time: '14:15:30', event: 'API rate limit warning: 80% quota used', level: 'warning' },
    { time: '14:10:00', event: 'Server started on port 4000', level: 'info' },
  ];

  const LEVEL_COLORS: Record<string, string> = {
    success: 'text-jarvis-green',
    info: 'text-jarvis-blue',
    warning: 'text-jarvis-amber',
    error: 'text-jarvis-red',
  };

  return (
    <JarvisShell fullWidth>
      <div className="h-full flex flex-col p-4 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-jarvis-green/15 border border-jarvis-green/30 flex items-center justify-center">
              <Activity size={16} className="text-jarvis-green" />
            </div>
            <div>
              <h1 className="text-base font-bold text-jarvis-text-primary font-[family-name:var(--font-heading)] tracking-wider uppercase">System Monitor</h1>
              <p className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] tracking-wider">
                Real-time infrastructure health
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Radio size={10} className="text-jarvis-green animate-pulse" />
              <span className="text-[10px] font-bold text-jarvis-green uppercase font-[family-name:var(--font-heading)] tracking-wider">All Systems Operational</span>
            </div>
            <div className="px-3 py-1.5 rounded border border-jarvis-border bg-jarvis-bg/50">
              <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-heading)] mr-1.5">Uptime:</span>
              <span className="text-[11px] font-bold text-jarvis-cyan font-[family-name:var(--font-mono)]">{mounted ? formatUptime(uptime) : '00:00:00'}</span>
            </div>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-4 gap-3 shrink-0">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="hud-panel p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span style={{ color: metric.color }}><Icon size={14} /></span>
                    <span className="text-[10px] text-jarvis-text-muted uppercase tracking-wider font-[family-name:var(--font-heading)]">{metric.label}</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-2xl font-bold text-jarvis-text-primary font-[family-name:var(--font-display)]">
                    {mounted ? metric.value : '—'}
                  </span>
                  {metric.unit && <span className="text-[11px] text-jarvis-text-muted font-[family-name:var(--font-heading)]">{metric.unit}</span>}
                </div>
                {metric.percentage !== undefined && (
                  <div className="progress-bar" style={{ height: 3 }}>
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: mounted ? `${metric.percentage}%` : '0%',
                        backgroundColor: metric.color,
                        boxShadow: `0 0 8px ${metric.color}50`,
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 grid grid-cols-[1fr_400px] gap-4">
          {/* Services Table */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="hud-panel-header">
              <h3>Services</h3>
              <span className="text-[10px] text-jarvis-green font-[family-name:var(--font-heading)]">
                {services.filter((s) => s.status === 'running').length}/{services.length} running
              </span>
            </div>
            <div className="flex-1 overflow-y-auto">
              {/* Table Header */}
              <div className="grid grid-cols-[1fr_100px_80px_80px] gap-3 px-4 py-2 border-b border-jarvis-border text-[9px] text-jarvis-text-muted font-[family-name:var(--font-heading)] uppercase tracking-wider">
                <span>Service</span>
                <span>Status</span>
                <span>Port</span>
                <span>Uptime</span>
              </div>
              {services.map((svc) => (
                <div key={svc.name} className="grid grid-cols-[1fr_100px_80px_80px] gap-3 px-4 py-3 border-b border-jarvis-border-subtle hover:bg-jarvis-cyan/[0.02] transition-colors">
                  <div className="flex items-center gap-2">
                    <Server size={12} className="text-jarvis-text-muted shrink-0" />
                    <span className="text-[12px] text-jarvis-text-primary font-[family-name:var(--font-heading)] truncate">{svc.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`status-dot ${svc.status === 'running' ? 'status-dot-running' : 'status-dot-error'}`} style={{ width: 6, height: 6 }} />
                    <span className={`text-[10px] font-semibold uppercase tracking-wider font-[family-name:var(--font-heading)] ${
                      svc.status === 'running' ? 'text-jarvis-green' : 'text-jarvis-red'
                    }`}>
                      {svc.status}
                    </span>
                  </div>
                  <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-mono)]">
                    {svc.port || '—'}
                  </span>
                  <span className="text-[11px] text-jarvis-text-secondary font-[family-name:var(--font-mono)]">
                    {svc.uptime}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Events */}
          <div className="hud-panel flex flex-col min-h-0">
            <div className="hud-panel-header">
              <h3>Recent Events</h3>
              <div className="flex items-center gap-1">
                <Radio size={8} className="text-jarvis-green animate-pulse" />
                <span className="text-[9px] font-bold text-jarvis-green uppercase font-[family-name:var(--font-heading)]">Live</span>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {recentEvents.map((evt, idx) => (
                <div key={idx} className="flex items-start gap-3 px-4 py-2.5 border-b border-jarvis-border-subtle">
                  <span className="text-[10px] text-jarvis-text-muted font-[family-name:var(--font-mono)] shrink-0 w-[60px]">{evt.time}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-[11px] leading-tight ${LEVEL_COLORS[evt.level] || 'text-jarvis-text-primary'}`}>
                      {evt.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </JarvisShell>
  );
}
