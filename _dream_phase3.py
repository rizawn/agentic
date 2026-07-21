import sqlite3
import json
import time

DB_PATH = r"C:\Users\Riza Wahyu Nugraha\.local\share\mimocode\mimocode.db"
PROJECT_ID = "3bbc0367-7723-4262-ab13-6fe68a25485a"

db = sqlite3.connect(DB_PATH)
db.row_factory = sqlite3.Row
cur = db.cursor()

# Focus on the substantial sessions
sessions_to_check = [
    "ses_0cc199e01ffezMLu8wJe8SyajY",  # JARVIS review
    "ses_0cc199e0fffex1fsqipMXX0k4u",  # JARVIS review (alternate)
    "ses_0cc199cd9ffe8LV1NPx6yEXQPf",  # troubleshoot files
    "ses_0cc199ccaffeGVv9meCCv70Xpg",  # knowledge graph
    "ses_0cc199cd2ffemkygkBlyOQIRhF",  # spam-gitpush skill
]

for sid in sessions_to_check:
    cur.execute("SELECT title, directory, time_created FROM session WHERE id = ?", (sid,))
    s = cur.fetchone()
    if not s:
        continue
    ts = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(s['time_created'] / 1000))
    print(f"\n{'='*80}")
    print(f"SESSION: {sid}")
    print(f"TITLE: {s['title'][:100]}")
    print(f"DIR: {s['directory']}")
    print(f"TIME: {ts}")
    print(f"{'='*80}")
    
    # Get all messages with parts for this session
    cur.execute("""
        SELECT m.id as msg_id, json_extract(m.data, '$.role') as role, m.agent_id, m.time_created
        FROM message m
        WHERE m.session_id = ?
        ORDER BY m.time_created
    """, (sid,))
    messages = cur.fetchall()
    
    for m in messages:
        role = m['role'] or 'unknown'
        agent = m['agent_id'] or 'main'
        cur.execute("""
            SELECT json_extract(p.data, '$.type') as ptype,
                   json_extract(p.data, '$.text') as text,
                   json_extract(p.data, '$.tool') as tool,
                   json_extract(p.data, '$.state.output') as tool_output,
                   p.data
            FROM part p
            WHERE p.message_id = ?
            ORDER BY p.time_created
        """, (m['msg_id'],))
        parts = cur.fetchall()
        
        for p in parts:
            ptype = p['ptype']
            if ptype == 'text' and p['text']:
                # Show user text fully, assistant text truncated
                if role == 'user':
                    print(f"\n  [{role}] {p['text'][:500]}")
                elif role == 'assistant':
                    print(f"\n  [{role}] {p['text'][:400]}")
            elif ptype == 'tool' and p['tool']:
                tool_name = p['tool']
                # Show file writes and edits
                if tool_name in ('write', 'edit', 'bash'):
                    try:
                        state = json.loads(p['data']) if p['data'] else {}
                        state_inner = state.get('state', {})
                        tool_input = state_inner.get('input', {})
                        tool_out = state_inner.get('output', '')
                        if tool_name == 'write':
                            fp = tool_input.get('file_path', '') or ''
                            print(f"\n  [{role}] TOOL:{tool_name} -> {fp[:200]}")
                        elif tool_name == 'edit':
                            fp = tool_input.get('file_path', '') or ''
                            print(f"\n  [{role}] TOOL:{tool_name} -> {fp[:200]}")
                        elif tool_name == 'bash':
                            cmd = tool_input.get('command', '') or ''
                            print(f"\n  [{role}] TOOL:{tool_name} -> {cmd[:200]}")
                            if tool_out:
                                print(f"         OUTPUT: {str(tool_out)[:300]}")
                    except:
                        print(f"\n  [{role}] TOOL:{tool_name}")
            elif ptype == 'checkpoint':
                print(f"\n  [{role}] CHECKPOINT EVENT")

db.close()
