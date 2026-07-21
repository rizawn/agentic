// Schema is implicit in the in-memory store
// This file exists for API compatibility and future SQLite migration

export function createSchema(): void {
  console.log('[DB] Schema ready (in-memory store)');
}
