// TODO: Integrate with Codex CLI or API.
// TODO: Capture terminal activity.
// TODO: Track token usage if metadata is available.
// TODO: Support workspace sandbox.
// TODO: Support approval layer.

export interface Task {
  id: string;
  title: string;
  description: string;
  agentId: string;
  workspacePath?: string;
}

export async function runCodexTask(_task: Task): Promise<void> {
  // TODO: Spawn Codex process and stream output
  console.log('[CodexRunner] Mock: Task would be executed by Codex');
}

export async function sendCodexInput(_taskId: string, _input: string): Promise<void> {
  // TODO: Send input to running Codex process
  console.log('[CodexRunner] Mock: Input would be sent to Codex');
}

export async function stopCodexTask(_taskId: string): Promise<void> {
  // TODO: Kill running Codex process
  console.log('[CodexRunner] Mock: Codex task would be stopped');
}
