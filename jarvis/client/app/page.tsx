'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import JarvisShell from '@/components/layout/JarvisShell';
import {
  fetchAgents, fetchTasks, fetchLogs, fetchMemorySources,
} from '@/lib/api';
import { connectWebSocket, addWSListener, sendWSMessage, disconnectWebSocket } from '@/lib/websocket';
import { mockAgents, mockTasks, mockLogs, mockMemorySources } from '@/lib/mockData';
import type { Agent, Task, LogEntry, MemorySource } from '@/lib/types';

export default function HomePage() {
  const [activeAgent] = useState('claude-code');

  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [logs, setLogs] = useState<LogEntry[]>(mockLogs);
  const [memorySources, setMemorySources] = useState<MemorySource[]>(mockMemorySources);

  const logIdCounter = useRef(100);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [agentsData, tasksData, logsData, memoryData] = await Promise.all([
          fetchAgents().catch(() => null),
          fetchTasks().catch(() => null),
          fetchLogs({ limit: 200 }).catch(() => null),
          fetchMemorySources().catch(() => null),
        ]);

        if (agentsData) setAgents(agentsData);
        if (tasksData) setTasks(tasksData);
        if (logsData && logsData.length > 0) setLogs(logsData);
        if (memoryData) setMemorySources(memoryData);
      } catch {}
    };

    loadData();
  }, []);

  useEffect(() => {
    connectWebSocket();

    const removeListener = addWSListener((event) => {
      switch (event.type) {
        case 'log': {
          const newLog: LogEntry = {
            id: `ws_log_${++logIdCounter.current}`,
            taskId: event.taskId,
            agentId: event.agentId,
            level: event.level,
            message: event.message,
            timestamp: event.timestamp,
          };
          setLogs((prev) => [...prev, newLog]);
          break;
        }
        case 'task_update': {
          setTasks((prev) => {
            // New task not in the list yet — refetch so it shows up in the timeline
            if (!prev.some((t) => t.id === event.taskId)) {
              fetchTasks().then((data) => data && setTasks(data)).catch(() => {});
              return prev;
            }
            return prev.map((t) =>
              t.id === event.taskId ? { ...t, status: event.status, progress: event.progress } : t
            );
          });
          break;
        }
        case 'agent_status': {
          setAgents((prev) =>
            prev.map((a) => a.id === event.agentId ? { ...a, status: event.status } : a)
          );
          break;
        }
        case 'approval_request': {
          setLogs((prev) => [...prev, {
            id: `ws_approval_${++logIdCounter.current}`,
            taskId: event.taskId,
            agentId: event.agentId,
            level: 'approval',
            message: `⚠ ${event.message}`,
            timestamp: new Date().toTimeString().slice(0, 8),
          }]);
          break;
        }
      }
    });

    return () => { removeListener(); disconnectWebSocket(); };
  }, []);

  // Server echoes the command back over WS as a 'command' log, so no local echo needed
  const handleSendCommand = useCallback((command: string) => {
    sendWSMessage({
      type: 'user_input',
      command,
      agentId: activeAgent,
      taskId: tasks.find((t) => t.status === 'running')?.id,
    });
  }, [activeAgent, tasks]);

  const filteredLogs = logs.filter(
    (l) => !l.agentId || l.agentId === activeAgent || l.agentId === 'system'
  );

  return (
    <JarvisShell>
      <DashboardShell
        logs={filteredLogs}
        tasks={tasks}
        agents={agents}
        memorySources={memorySources}
        onSendCommand={handleSendCommand}
      />
    </JarvisShell>
  );
}
