// In-memory data store for JARVIS MVP
// Replaces SQLite for zero-dependency MVP
// Structure mirrors the SQLite schema for easy migration later

export interface DBRecord {
  [key: string]: unknown;
}

export interface DataStore {
  agents: DBRecord[];
  tasks: DBRecord[];
  logs: DBRecord[];
  memory_sources: DBRecord[];
  token_usage: DBRecord[];
  system_events: DBRecord[];
}

const store: DataStore = {
  agents: [],
  tasks: [],
  logs: [],
  memory_sources: [],
  token_usage: [],
  system_events: [],
};

export function getStore(): DataStore {
  return store;
}

// Helper query methods that mimic DB operations
export function findAll(table: keyof DataStore): DBRecord[] {
  return store[table];
}

export function findById(table: keyof DataStore, id: string): DBRecord | undefined {
  return store[table].find((r) => r.id === id);
}

export function findWhere(table: keyof DataStore, predicate: (r: DBRecord) => boolean): DBRecord[] {
  return store[table].filter(predicate);
}

export function insert(table: keyof DataStore, record: DBRecord): void {
  store[table].push(record);
}

export function update(table: keyof DataStore, id: string, updates: Partial<DBRecord>): DBRecord | undefined {
  const idx = store[table].findIndex((r) => r.id === id);
  if (idx === -1) return undefined;
  store[table][idx] = { ...store[table][idx], ...updates };
  return store[table][idx];
}

export function remove(table: keyof DataStore, id: string): boolean {
  const idx = store[table].findIndex((r) => r.id === id);
  if (idx === -1) return false;
  store[table].splice(idx, 1);
  return true;
}

export function closeDatabase(): void {
  // No-op for in-memory store
}

console.log('[DB] In-memory data store initialized');
