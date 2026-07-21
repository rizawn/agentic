Gas Co. Ini prompt **review + audit + repair + polish** buat lo lempar ke LLM/Claude Code/Codex di root folder project JARVIS lo.

Copy semua:

````md
# MEGA PROMPT — JARVIS PROJECT REVIEW, FIX, POLISH, AND FINALIZE

You are a senior full-stack engineer, frontend architect, backend architect, UI/UX designer, QA engineer, and product reviewer.

You are working on my local-first project called **JARVIS — Agent Control Room**.

The project already exists and is mostly built. Your job is **not to rebuild from scratch** unless absolutely necessary. Your job is to:

1. Review the whole project.
2. Check if every feature matches the original product concept.
3. Check if the frontend UI matches the intended dashboard design.
4. Check if the backend works correctly.
5. Check if the APIs and WebSocket flow are functional.
6. Check if the database schema is clean and useful.
7. Check if the code structure is clean, typed, and maintainable.
8. Fix bugs.
9. Improve weak parts.
10. Polish the UI until it feels premium, futuristic, interactive, and production-ready.
11. Make the dashboard feel like a serious personal JARVIS system, not generic AI slop.

Do not give me vague advice only. Actually inspect the code, run commands, find problems, and fix them.

---

# 1. PROJECT CONTEXT

This project is called:

```txt
JARVIS
AGENT CONTROL ROOM
````

It is a local developer dashboard for monitoring and controlling coding agents such as:

* Claude Code
* Codex

The dashboard should let me:

* view live agent terminal activity
* submit a task to an agent
* monitor task queue
* view agent status
* view token usage and cost metrics
* view memory/vault/graph connection status
* view Obsidian-style knowledge graph
* send follow-up instructions through a terminal input
* approve or reject risky agent actions
* inspect system logs and task progress

The UI direction is:

```txt
Obsidian + Linear + Spotify dark mode + terminal dashboard + Iron Man / JARVIS control room
```

But avoid:

```txt
generic AI SaaS
robot icons
brain logos
random glowing nonsense
fake cyberpunk clutter
overdone neon
meaningless futuristic decoration
```

The dashboard must feel premium, usable, futuristic, professional, and developer-focused.

---

# 2. YOUR MAIN TASK

Perform a complete audit and improvement pass.

You must check:

## Frontend

* Is the layout correct?
* Is the sidebar clean and functional?
* Is the top terminal panel working?
* Do Claude Code / Codex tabs work?
* Does the New Task modal work?
* Does task submission update the UI?
* Does the terminal input work?
* Does the task queue update properly?
* Does the knowledge graph render properly?
* Do token usage charts render properly?
* Is the bottom status bar present?
* Is the UI responsive?
* Is the UI visually polished?
* Is the dashboard futuristic but not tacky?

## Backend

* Does the server start correctly?
* Are API routes working?
* Are mock agents returned correctly?
* Are tasks created correctly?
* Are logs stored/returned correctly?
* Does WebSocket log streaming work?
* Are token metrics returned correctly?
* Are memory sources returned correctly?
* Is graph data returned correctly?
* Are system events implemented?
* Is the code modular and clean?

## Database

* Is SQLite configured correctly?
* Are tables created correctly?
* Is seed data available?
* Are table fields useful?
* Are relationships logical?
* Are task/log/agent records handled cleanly?

## Integration Flow

Check the full user flow:

1. Open dashboard.
2. Click New Task.
3. Fill task details.
4. Select Claude Code or Codex.
5. Submit task.
6. Task appears in queue.
7. Agent status changes.
8. Terminal starts streaming logs.
9. Progress bar updates.
10. Token usage updates.
11. Task finishes as done or failed.
12. Logs remain visible.
13. User can send follow-up terminal command.
14. Approval/reject flow works or has a clean placeholder.

If any part is broken, fix it.

---

# 3. ORIGINAL REQUIREMENTS CHECKLIST

Check if the project has these required sections.

## Sidebar

Must include:

```txt
JARVIS
AGENT CONTROL ROOM

Dashboard
Tasks
Agents
Memory
Graph View
Logs
Settings

Vaults:
- Obsidian Vault — Connected
- Graphiti — Connected

Agents:
- Claude Code — Running
- Codex — Idle

Bottom:
- R avatar
- Riza
- Local Mode
```

Fix anything missing or messy.

---

## Main Terminal Panel

Must include:

```txt
Claude Code | Codex tabs
Claude Code Terminal
Status: Running
Clear
Save Log
More menu
Terminal output
Terminal input
```

Terminal output must show realistic agent activity, for example:

```txt
[12:34:21] Initializing Claude Code agent...
[12:34:21] Connecting to workspace: D:\AI-Orchestrator
[12:34:22] Loading context from memory...
[12:34:22] Found 12 relevant notes in Obsidian vault
[12:34:22] Graphiti context: 48 nodes, 156 relationships
[12:34:23] ✓ Context loaded successfully

> Task: "Buat memory retrieval module untuk project ML"

[12:34:24] Claude: Analyzing task requirements...
[12:34:25] Claude: Searching similar implementations...
[12:34:26] Claude: Found 3 similar modules in previous projects
[12:34:27] Claude: Reading related files...
[12:34:28] Claude: Creating memory retrieval architecture...
[12:34:29] Claude: Writing code to src/memory/retrieval.ts
[12:34:32] Claude: Creating tests in tests/memory.test.ts
[12:34:33] Claude: Updating documentation in docs/memory.md
```

Terminal input must support mock commands:

```txt
continue
pause
approve
reject
run tests
explain current step
search memory again
switch to Codex
```

If terminal is only static, make it interactive.

---

## New Task Modal

Must include:

* task title
* detailed instruction textarea
* agent selector:

  * Claude Code
  * Codex
  * Auto
* priority:

  * Low
  * Medium
  * High
* memory mode:

  * None
  * Obsidian Only
  * Graphiti Only
  * Obsidian + Graphiti
* permission mode:

  * Read Only
  * Ask Before Write
  * Auto Write in Sandbox
* workspace path
* submit button

On submit:

* task appears in task queue
* selected agent becomes running
* terminal logs start streaming
* progress updates
* token usage updates slightly
* task finishes as done or failed

Fix this if incomplete.

---

## Knowledge Graph Panel

Must include an Obsidian-style graph with nodes like:

```txt
AI Orchestrator
Memory Module
Obsidian Vault
Graphiti
Vector Search
API Integration
Dashboard UI
Task Management
Claude Code
Codex
Machine Learning
Frontend
Backend
Token Metrics
```

Graph should support:

* zoom
* pan
* hover tooltip
* node labels
* clean edges
* legend
* node type colors

Node types:

```txt
Project
Agent
Tool
Concept
File
Note
Task
```

The graph must look organized, not random spaghetti.

---

## Task Queue Panel

Must include tabs:

```txt
All
Running
Waiting
Done
Failed
```

Each task should show:

* title
* agent
* time
* status badge
* progress bar if running
* memory mode
* permission mode

Status colors:

```txt
Running: purple/blue
Waiting: amber
Done: green
Failed: red
Cancelled: gray
```

Fix spacing, readability, and interaction.

---

## Token Usage & Metrics Panel

Must include:

```txt
Total Tokens
Total Cost
Input Tokens
Output Tokens
Context Usage
By Agent
Token Usage Over Time
```

Must include:

* donut chart
* line chart
* readable numbers
* clean labels

Mock values are okay, but the data flow must be structured so real usage can be added later.

---

## Bottom Status Bar

Must include:

```txt
System Status: All Systems Operational
Memory Usage: 2.4GB / 8GB
Connectors: 3/3 Connected
Local Mode
v1.0.0
```

Make it clean, subtle, and aligned.

---

# 4. BACKEND REQUIREMENTS

Check and fix these routes.

Base backend:

```txt
http://localhost:4000
```

Frontend:

```txt
http://localhost:3000
```

Required APIs:

```http
GET /api/agents
GET /api/tasks
GET /api/tasks/:id
POST /api/tasks
PATCH /api/tasks/:id
POST /api/tasks/:id/cancel

GET /api/logs
GET /api/logs?taskId=task_001
POST /api/logs

GET /api/metrics/token-usage

GET /api/memory/sources
POST /api/memory/scan
POST /api/memory/search

GET /api/graph
GET /api/system/events
```

Required WebSocket:

```txt
ws://localhost:4000/ws/logs
```

WebSocket must stream:

* log events
* task progress updates
* agent status updates
* approval request events
* token usage updates

If any route is missing, implement it.

If any route returns bad or inconsistent data, fix it.

---

# 5. DATABASE REQUIREMENTS

Check if these tables exist or equivalent structures exist:

```txt
agents
tasks
logs
memory_sources
token_usage
system_events
```

Each table should have useful fields.

## agents

Purpose: store agent identity and runtime status.

Fields should include:

```txt
id
name
type
status
current_task_id
workspace_path
last_activity_at
created_at
updated_at
```

## tasks

Purpose: store tasks submitted by user.

Fields should include:

```txt
id
title
description
agent_id
status
priority
progress
memory_mode
permission_mode
workspace_path
created_at
started_at
completed_at
failed_reason
```

## logs

Purpose: store terminal logs and agent activity logs.

Fields should include:

```txt
id
task_id
agent_id
level
message
timestamp
metadata_json
```

## memory_sources

Purpose: store memory connection status.

Fields should include:

```txt
id
name
type
status
path
endpoint
last_indexed_at
note_count
node_count
edge_count
metadata_json
```

## token_usage

Purpose: track tokens and cost per task/agent.

Fields should include:

```txt
id
task_id
agent_id
provider
input_tokens
output_tokens
total_tokens
estimated_cost
created_at
metadata_json
```

## system_events

Purpose: store system-level events.

Fields should include:

```txt
id
event_type
severity
message
created_at
metadata_json
```

If the schema is bad, clean it up carefully.

Do not destroy existing data unless necessary.

---

# 6. CODE QUALITY AUDIT

Check:

* TypeScript errors
* unused imports
* duplicate components
* messy state management
* hardcoded data that should be in mock data files
* inconsistent naming
* inconsistent API types
* bad folder structure
* broken imports
* missing error handling
* missing loading states
* missing empty states
* broken responsive layout
* console errors
* hydration errors
* bad accessibility
* bad keyboard behavior

Fix everything you can.

Run:

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run dev
```

If the project uses pnpm:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev
```

If scripts are missing, add useful scripts.

---

# 7. UI POLISH REQUIREMENTS

Make the UI more premium and futuristic, but keep it clean.

Improve:

* spacing
* alignment
* typography
* panel hierarchy
* hover states
* active states
* empty states
* loading states
* terminal colors
* graph node styling
* task badges
* chart readability
* sidebar polish
* button consistency
* modal design
* micro-interactions

Add subtle interactions:

* hover glow on active panels
* smooth tab switching
* terminal blinking cursor
* live log auto-scroll
* task progress animation
* graph node hover tooltip
* status dot pulse for running agent
* command palette feel for New Task modal
* keyboard shortcut label `Ctrl + N`

Do not overdo glow.

Make it feel like:

```txt
Iron Man has a local developer dashboard
```

But still professional.

---

# 8. SAFETY AND APPROVAL FLOW

Add or improve approval placeholder.

Risky actions:

```txt
delete files
modify .env
install packages
push to GitHub
run unknown shell command
access parent directories outside workspace
touch system folders
change credentials
```

If mock task runner triggers a risky action, show:

```txt
Approval Required
Claude Code wants to modify .env file.
Risk Level: High

[Approve] [Reject]
```

For MVP, approval can be mocked.

But the UI and event flow should exist.

---

# 9. OBSIDIAN MEMORY REQUIREMENTS

Make sure the code is prepared for Obsidian-style memory.

Markdown notes should support `[[wikilinks]]`.

Example:

```md
# Machine Learning Project

Related notes:
- [[Machine Learning 01 - Overview]]
- [[Machine Learning 02 - Dataset]]
- [[Machine Learning 03 - Model Training]]
- [[Machine Learning 04 - Evaluation]]
- [[AI Orchestrator]]
- [[Claude Code Rules]]
```

Create or improve service functions:

```ts
scanVault(path: string)
parseWikiLinks(content: string)
searchRelevantNotes(query: string)
writeTaskSummary(task, summary)
```

For MVP, mock data is okay.

But code must be ready for real vault scanning later.

---

# 10. GRAPHITI / GRAPH MEMORY REQUIREMENTS

Make sure the code is prepared for graph memory.

Create or improve service functions:

```ts
getGraphContext(query)
addTaskMemory(task, result)
getGraphData()
```

For MVP, mock data is okay.

Graph should combine:

* note links
* concepts
* agents
* tools
* tasks
* projects

---

# 11. TOKEN USAGE REQUIREMENTS

Make sure token usage is tracked per:

* task
* agent
* provider
* day

Create or improve service functions:

```ts
recordTokenUsage(data)
getDailyTokenUsage()
estimateTokenUsageFromText(input, output)
```

For MVP, use mock or estimated values.

The UI must not break if usage data is missing.

---

# 12. EXPECTED FINAL BEHAVIOR

After your work, I should be able to:

1. Start backend.
2. Start frontend.
3. Open dashboard.
4. See polished JARVIS interface.
5. Submit a task.
6. Watch terminal logs stream live.
7. Watch task queue update.
8. Watch token usage update.
9. Interact with terminal input.
10. See graph panel working.
11. See memory source status.
12. See agent status.
13. See no console errors.
14. Build project successfully.
15. Understand how to extend it from README.

---

# 13. WORKFLOW YOU MUST FOLLOW

Follow this workflow:

## Step 1 — Inspect

Inspect the full repository.

Identify:

* framework
* package manager
* folder structure
* frontend app
* backend app
* database setup
* scripts
* current bugs

Do not change files yet until you understand the structure.

## Step 2 — Run

Run install/build/test/lint/typecheck as available.

Record errors.

## Step 3 — Audit

Compare implementation against this prompt.

Create internal checklist:

```txt
Frontend layout
Terminal
Task modal
Task queue
Graph
Token metrics
Sidebar
Status bar
Backend API
WebSocket
Database
Types
README
```

## Step 4 — Fix

Fix broken features first.

Priority:

1. app starts
2. build passes
3. API works
4. WebSocket works
5. main UI works
6. task flow works
7. polish

## Step 5 — Improve

Improve UI and UX.

Add missing interactions.

Make it feel premium.

## Step 6 — Verify

Run final checks:

```bash
npm run lint
npm run typecheck
npm run build
```

or pnpm equivalents.

Also manually verify core flow.

## Step 7 — Report

At the end, provide a report:

```md
# JARVIS Review Report

## Summary
What was reviewed and improved.

## Fixed Issues
- ...

## Added Features
- ...

## UI/UX Improvements
- ...

## Backend Improvements
- ...

## Remaining Limitations
- ...

## How to Run
- ...

## Final Status
Pass / Needs Attention
```

---

# 14. IMPORTANT RULES

Do not:

* delete large parts of the project without reason
* rewrite from scratch unless the current code is unusable
* remove working features
* hardcode everything inside one component
* ignore TypeScript errors
* ignore backend errors
* make the UI look like generic AI SaaS
* add random robot/brain/cyberpunk visuals
* expose secrets
* modify `.env` without asking
* push to GitHub unless I explicitly ask

Do:

* preserve the project identity
* keep app name as `JARVIS`
* keep subtitle as `AGENT CONTROL ROOM`
* keep the Obsidian-inspired layout
* keep terminal as main focus
* make the dashboard interactive
* make the UI polished and futuristic
* keep code clean and modular
* add comments only where useful
* update README
* leave TODOs for real Claude Code / Codex / Obsidian / Graphiti integration

---

# 15. FINAL QUALITY BAR

The final dashboard should feel like:

```txt
A real personal agent operating system.
A local command center for Claude Code and Codex.
An Obsidian-style memory control room.
A premium developer dashboard.
A restrained Iron Man / JARVIS interface.
```

It should not feel like:

```txt
a fake AI landing page
a random template
a toy project
a messy terminal clone
a generic dashboard
```

Make it clean, serious, interactive, polished, and ready to extend.

````

Terus pas lo kirim ke LLM lo, tambah kalimat ini di atasnya:

```txt
Ini project sudah jadi. Jangan rebuild dari nol. Review dulu semua file, jalankan build/lint/typecheck, cari bug, perbaiki, lalu polish UI/UX sampai terlihat premium. Fokus utama: JARVIS dashboard harus jalan lancar, rapi, interaktif, dan sesuai konsep Agent Control Room.
````
