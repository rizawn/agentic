'use client';

import React from 'react';
import type { LogEntry, Task, Agent, MemorySource } from '@/lib/types';
import AICorePanel from './AICorePanel';
import AICoreOverviewPanel from './AICoreOverviewPanel';
import LiveIntelligenceFeed from './LiveIntelligenceFeed';
import ActiveAgentsPanel from './ActiveAgentsPanel';
import MissionTimelinePanel from './MissionTimelinePanel';
import QuickCommandsPanel from './QuickCommandsPanel';
import SystemMonitorPanel from './SystemMonitorPanel';
import MemoryInsightsPanel from './MemoryInsightsPanel';
import LLMStatusPanel from './LLMStatusPanel';

interface DashboardShellProps {
  logs: LogEntry[];
  tasks: Task[];
  agents: Agent[];
  memorySources: MemorySource[];
  onSendCommand: (command: string) => void;
}

export default function DashboardShell({
  logs,
  tasks,
  agents,
  memorySources,
  onSendCommand,
}: DashboardShellProps) {
  return (
    <>
      {/* ========================================== */}
      {/* LEFT: Main scrollable dashboard content    */}
      {/* ========================================== */}
      <div className="body-main p-4">
        <div className="flex flex-col gap-3">

          {/* Row 1: AI Core Overview (narrow) + AI Core Center (hero) */}
          <div className="grid grid-cols-[200px_1fr] gap-3" style={{ height: '260px' }}>
            <AICoreOverviewPanel agents={agents} memorySources={memorySources} />
            <AICorePanel />
          </div>

          {/* Row 2: Active Agents + Mission Timeline */}
          <div className="grid grid-cols-2 gap-3" style={{ height: '220px' }}>
            <ActiveAgentsPanel agents={agents} />
            <MissionTimelinePanel tasks={tasks} />
          </div>

          {/* Row 3: System Monitor + Memory Insights + LLM Status */}
          <div className="grid grid-cols-3 gap-3" style={{ height: '240px' }}>
            <SystemMonitorPanel />
            <MemoryInsightsPanel memorySources={memorySources} />
            <LLMStatusPanel />
          </div>

        </div>
      </div>

      {/* ========================================== */}
      {/* RIGHT: Fixed-width right panel             */}
      {/* ========================================== */}
      <div className="body-right-panel flex flex-col">
        {/* Live Intelligence Feed — takes most space */}
        <div className="flex-1 min-h-0">
          <LiveIntelligenceFeed logs={logs} onSendCommand={onSendCommand} />
        </div>

        {/* Quick Commands — fixed height at bottom */}
        <div className="shrink-0 border-t border-jarvis-border" style={{ height: '220px' }}>
          <QuickCommandsPanel />
        </div>
      </div>
    </>
  );
}
