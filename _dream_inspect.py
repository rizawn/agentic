import sqlite3
import json
import os

DB_PATH = r"C:\Users\Riza Wahyu Nugraha\.local\share\mimocode\mimocode.db"
db = sqlite3.connect(DB_PATH)
db.row_factory = sqlite3.Row
cur = db.cursor()

# 1. List tables
cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = [r[0] for r in cur.fetchall()]
print("=== TABLES ===")
print(tables)

# 2. Schema for each table
for t in tables:
    cur.execute(f"PRAGMA table_info({t})")
    cols = cur.fetchall()
    print(f"\n=== {t} columns ===")
    for c in cols:
        print(f"  {c['name']} ({c['type']})")

# 3. List sessions for this project (project_id from the path hash = 3bbc0367-7723-4262-ab13-6fe68a25485a)
print("\n=== ALL SESSIONS ===")
try:
    cur.execute("SELECT id, project_id, title, directory, time_created FROM session ORDER BY time_created DESC")
    for r in cur.fetchall():
        print(f"  {r['id']} | proj={r['project_id'][:16]}... | title={r['title'][:60]} | dir={r['directory'][:60] if r['directory'] else 'N/A'} | created={r['time_created']}")
except Exception as e:
    print(f"  Error: {e}")

# 4. Check message/part tables
print("\n=== MESSAGE COUNT PER SESSION ===")
try:
    cur.execute("SELECT session_id, COUNT(*) as cnt FROM message GROUP BY session_id ORDER BY cnt DESC")
    for r in cur.fetchall():
        print(f"  {r['session_id']}: {r['cnt']} messages")
except Exception as e:
    print(f"  Error: {e}")

print("\n=== PART COUNT PER SESSION ===")
try:
    cur.execute("SELECT session_id, COUNT(*) as cnt FROM part GROUP BY session_id ORDER BY cnt DESC")
    for r in cur.fetchall():
        print(f"  {r['session_id']}: {r['cnt']} parts")
except Exception as e:
    print(f"  Error: {e}")

db.close()
