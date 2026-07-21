// TODO: Integrate with Claude Code CLI or SDK.
// TODO: Stream stdout and stderr to WebSocket.
// TODO: Capture file changes.
// TODO: Add approval system for risky actions.
// TODO: Support workspace sandbox.

export interface Task {
  id: string;
  title: string;
  description: string;
  agentId: string;
  workspacePath?: string;
}

export async function runClaudeCodeTask(_task: Task): Promise<void> {
  // TODO: Spawn Claude Code process and stream output
  console.log('[ClaudeCodeRunner] Mock: Task would be executed by Claude Code');
}

export async function sendClaudeCodeInput(_taskId: string, _input: string): Promise<void> {
  // TODO: Send input to running Claude Code process stdin
  console.log('[ClaudeCodeRunner] Mock: Input would be sent to Claude Code');
}

export async function stopClaudeCodeTask(_taskId: string): Promise<void> {
  // TODO: Kill running Claude Code process
  console.log('[ClaudeCodeRunner] Mock: Claude Code task would be stopped');
}
