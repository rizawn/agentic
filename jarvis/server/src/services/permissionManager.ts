// TODO: Integrate with real risk evaluation
// TODO: Block risky actions in real agent runner
// TODO: Add audit logging for all actions

export type RiskLevel = 'low' | 'medium' | 'high';

export interface AgentAction {
  type: string;
  path?: string;
  command?: string;
  description?: string;
}

const HIGH_RISK_PATTERNS = [
  /\.env/i,
  /rm\s+-rf/i,
  /delete/i,
  /git\s+push/i,
  /npm\s+install/i,
  /pip\s+install/i,
  /credentials/i,
  /password/i,
  /secret/i,
  /system32/i,
  /\/etc\//i,
];

const MEDIUM_RISK_PATTERNS = [
  /package\.json/i,
  /tsconfig/i,
  /\.config/i,
  /migration/i,
  /schema/i,
];

export function evaluateActionRisk(action: AgentAction): RiskLevel {
  const text = `${action.type} ${action.path || ''} ${action.command || ''} ${action.description || ''}`;

  for (const pattern of HIGH_RISK_PATTERNS) {
    if (pattern.test(text)) return 'high';
  }

  for (const pattern of MEDIUM_RISK_PATTERNS) {
    if (pattern.test(text)) return 'medium';
  }

  return 'low';
}

export function requiresApproval(action: AgentAction): boolean {
  const risk = evaluateActionRisk(action);
  return risk === 'high' || risk === 'medium';
}
