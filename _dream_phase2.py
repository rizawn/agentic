import sqlite3
import json
import time

DB_PATH = r"C:\Users\Riza Wahyu Nugraha\.local\share\mimocode\mimocode.db"
PROJECT_ID = "3bbc0367-7723-4262-ab13-6fe68a25485a"
CURRENT_SESSION = "ses_0cc17dc2dffe64X1huQDmEP87h"

db = sqlite3.connect(DB_PATH)
db.row_factory = sqlite3.Row
cur = db.cursor()

# Get recent sessions for this project (exclude current dream session)
cur.execute("""
    SELECT id, title, directory, time_created
    FROM session
    WHERE project_id = ?
      AND id != ?
    ORDER BY time_created DESC
    LIMIT 20
""", (PROJECT_ID, CURRENT_SESSION))

sessions = cur.fetchall()
print(f"=== RECENT PROJECT SESSIONS ({len(sessions)}) ===")
for s in sessions:
    ts = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(s['time_created'] / 1000))
    print(f"  {s['id']} | {ts} | {s['title'][:80]}")

# For each recent session, extract user messages (role=user) and key assistant decisions
print("\n=== USER DIRECTIVES & KEY DECISIONS ===")
for s in sessions:
    sid = s['id']
    cur.execute("""
        SELECT m.id, json_extract(m.data, '$.role') as role, m.time_created
        FROM message m
        WHERE m.session_id = ?
        ORDER BY m.time_created
    """, (sid,))
    messages = cur.fetchall()
    
    user_msgs = []
    for m in messages:
        if m['role'] == 'user':
            # Get text parts from this message
            cur.execute("""
                SELECT json_extract(p.data, '$.text') as text, json_extract(p.data, '$.type') as ptype
                FROM part p
                WHERE p.message_id = ?
                ORDER BY p.time_created
            """, (m['id'],))
            parts = cur.fetchall()
            for p in parts:
                if p['text'] and len(p['text']) > 20:
                    user_msgs.append(p['text'][:300])
    
    if user_msgs:
        ts = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(s['time_created'] / 1000))
        print(f"\n--- {s['id']} ({ts}) ---")
        for msg in user_msgs[:5]:  # top 5 user messages
            print(f"  USER: {msg[:200]}")

# Check for explicit rules ("always", "never", "remember", "rule", "decision")
print("\n=== EXPLICIT RULES & DIRECTIVES ===")
keywords = ["always", "never", "remember", "rule", "decision", "jangan", "selalu", "ingat"]
for s in sessions:
    sid = s['id']
    cur.execute("""
        SELECT p.data
        FROM message m
        JOIN part p ON p.message_id = m.id
        WHERE m.session_id = ?
          AND json_extract(m.data, '$.role') = 'user'
        ORDER BY m.time_created
    """, (sid,))
    parts = cur.fetchall()
    for p in parts:
        if p['data']:
            try:
                pdata = json.loads(p['data'])
                text = pdata.get('text', '') or ''
                for kw in keywords:
                    if kw.lower() in text.lower():
                        print(f"\n  [{s['id']}] ({kw}): {text[:300]}")
                        break
            except:
                pass

# Check tasks for this project
print("\n=== TASKS ===")
cur.execute("""
    SELECT t.id, t.status, t.summary, t.created_at, t.ended_at
    FROM task t
    JOIN session s ON s.id = t.session_id
    WHERE s.project_id = ?
    ORDER BY t.created_at DESC
    LIMIT 20
""", (PROJECT_ID,))
tasks = cur.fetchall()
for t in tasks:
    print(f"  {t['id']} | {t['status']} | {t['summary'][:100] if t['summary'] else 'N/A'}")

# Check task events
print("\n=== TASK EVENTS ===")
cur.execute("""
    SELECT te.task_id, te.kind, te.summary, te.at
    FROM task_event te
    JOIN session s ON s.id = te.session_id
    WHERE s.project_id = ?
    ORDER BY te.at DESC
    LIMIT 30
""", (PROJECT_ID,))
events = cur.fetchall()
for e in events:
    print(f"  {e['task_id']} | {e['kind']} | {e['summary'][:100] if e['summary'] else 'N/A'}")

db.close()
