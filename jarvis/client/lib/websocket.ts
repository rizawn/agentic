import type { WSEvent } from './types';

type WSCallback = (event: WSEvent) => void;

let ws: WebSocket | null = null;
let listeners: WSCallback[] = [];
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let isConnected = false;

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000/ws/logs';

export function connectWebSocket(): void {
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    return;
  }

  try {
    ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log('[WS] Connected to JARVIS server');
      isConnected = true;
      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
      }
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        listeners.forEach((cb) => cb(data));
      } catch (e) {
        console.error('[WS] Failed to parse message:', e);
      }
    };

    ws.onclose = () => {
      console.log('[WS] Disconnected');
      isConnected = false;
      ws = null;
      // Auto-reconnect after 3 seconds
      if (!reconnectTimer) {
        reconnectTimer = setTimeout(() => {
          reconnectTimer = null;
          connectWebSocket();
        }, 3000);
      }
    };

    ws.onerror = () => {
      console.warn('[WS] Connection error — will auto-reconnect');
    };
  } catch (e) {
    console.warn('[WS] Failed to connect:', e);
  }
}

export function disconnectWebSocket(): void {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (ws) {
    ws.close();
    ws = null;
  }
  isConnected = false;
}

export function addWSListener(callback: WSCallback): () => void {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((cb) => cb !== callback);
  };
}

export function sendWSMessage(data: Record<string, unknown>): void {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(data));
  } else {
    console.warn('[WS] Not connected, message not sent');
  }
}

export function getWSStatus(): boolean {
  return isConnected;
}
