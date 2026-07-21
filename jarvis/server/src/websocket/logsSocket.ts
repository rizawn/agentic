import { Server as HttpServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';

let wss: WebSocketServer | null = null;

export function setupWebSocket(server: HttpServer): void {
  wss = new WebSocketServer({ server, path: '/ws/logs' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('[WS] Client connected');

    ws.on('message', (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());
        console.log('[WS] Received:', message);

        // Handle user input commands
        if (message.type === 'user_input') {
          handleUserInput(message, ws);
        }
      } catch (e) {
        console.error('[WS] Invalid message:', e);
      }
    });

    ws.on('close', () => {
      console.log('[WS] Client disconnected');
    });

    // Send welcome message
    ws.send(JSON.stringify({
      type: 'log',
      taskId: null,
      agentId: 'system',
      timestamp: formatTime(new Date()),
      level: 'system',
      message: 'WebSocket connection established — JARVIS Control Room active',
    }));
  });

  console.log('[WS] WebSocket server initialized on /ws/logs');
}

function handleUserInput(message: { command: string; agentId: string; taskId?: string }, ws: WebSocket): void {
  const { command, agentId } = message;
  const timestamp = formatTime(new Date());

  // Echo user command
  broadcast({
    type: 'log',
    taskId: message.taskId || null,
    agentId,
    timestamp,
    level: 'command',
    message: `> User: ${command}`,
  });

  // Generate mock response based on command
  setTimeout(() => {
    let response = '';
    const cmd = command.toLowerCase().trim();

    if (cmd === 'approve') {
      response = 'Action approved. Continuing execution...';
    } else if (cmd === 'reject') {
      response = 'Action rejected. Reverting to safe state...';
    } else if (cmd === 'continue') {
      response = 'Understood. Continuing current task...';
    } else if (cmd === 'pause') {
      response = 'Task paused. Waiting for further instructions.';
    } else if (cmd.includes('run tests')) {
      response = 'Running test suite... 12 tests passed, 0 failed.';
    } else if (cmd.includes('explain')) {
      response = 'Currently analyzing the memory retrieval module architecture and preparing code changes for the next step.';
    } else if (cmd.includes('search memory')) {
      response = 'Searching memory... Found 8 related notes in Obsidian vault, 12 Graphiti nodes.';
    } else if (cmd === 'status') {
      response = 'Agent: Running | Task Progress: 65% | Memory: Active | Permission: Ask Before Write';
    } else {
      response = `Acknowledged: "${command}". Processing instruction...`;
    }

    broadcast({
      type: 'log',
      taskId: message.taskId || null,
      agentId,
      timestamp: formatTime(new Date()),
      level: 'info',
      message: `Claude: ${response}`,
    });
  }, 500 + Math.random() * 1000);
}

export function broadcast(data: Record<string, unknown>): void {
  if (!wss) return;

  const message = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

function formatTime(date: Date): string {
  return date.toTimeString().slice(0, 8);
}
