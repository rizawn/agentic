Siap Co, ini gue buatin **mega prompt one-shot** yang lebih jelas, detail, dan tinggal lo lempar ke Claude Code / Codex bareng gambar UI yang tadi.

Copy semua dari sini:

````md
# MEGA PROMPT — BUILD JARVIS AGENT CONTROL ROOM

You are a senior full-stack engineer, UI/UX engineer, backend architect, and developer tool designer.

Your task is to build a local-first web application called **JARVIS**.

JARVIS is an **Agent Control Room Dashboard** for monitoring, controlling, and managing coding agents such as **Claude Code** and **Codex**. The app must be designed based on the attached image reference. Use the image as the main visual direction.

The final result should feel like:

- Obsidian
- terminal dashboard
- Linear
- Spotify dark mode
- professional local developer tool
- futuristic but restrained

Do not make it look like generic AI SaaS slop. Avoid robot icons, brain logos, excessive neon, random gradient blobs, and fake cyberpunk clutter.

The dashboard must feel like a real tool that the user can use every day to control agents, monitor work, view memory, inspect task queue, and track token usage.

---

# 1. MAIN PRODUCT CONCEPT

Build a localhost dashboard called:

```txt
JARVIS
AGENT CONTROL ROOM
````

The app is a control center for coding agents.

The user should be able to:

1. **View Claude Code / Codex terminal activity**
2. **Submit a task to an agent**
3. **Monitor task queue and task progress**
4. **View agent status**
5. **View token usage and cost metrics**
6. **View memory/vault/graph connection status**
7. **View Obsidian-like knowledge graph**
8. **View logs and system events**
9. **Use an interactive terminal input to give follow-up instructions**
10. **Approve or reject risky actions from the agent**

This is an MVP, but the code structure must be ready for real integration later.

For MVP, use mock data and mock WebSocket logs first. The app should still feel alive and realistic.

---

# 2. WHAT EACH CORE FEATURE MEANS

## 2.1 View Claude Code / Codex Terminal Activity

This means the dashboard must show what the selected agent is currently doing.

The terminal panel should show logs such as:

* agent initialization
* workspace connection
* memory loading
* related notes found
* Graphiti context loaded
* files being read
* files being edited
* tests being executed
* errors
* warnings
* completion status
* approval requests

Example:

```txt
[12:34:21] Initializing Claude Code agent...
[12:34:21] Connecting to workspace: D:\AI-Orchestrator
[12:34:22] Loading context from Obsidian vault...
[12:34:22] Found 12 related notes
[12:34:23] Graphiti context: 48 nodes, 156 relationships
[12:34:24] Reading src/memory/retrieval.ts
[12:34:25] Writing src/memory/obsidianScanner.ts
[12:34:26] Running tests...
[12:34:27] Test passed: memory retrieval module
```

Terminal activity must not be random decoration. It must explain what the agent is actually doing.

For MVP, simulate this activity using mock logs.

Later, this terminal should be connected to the real stdout/stderr of Claude Code or Codex.

---

## 2.2 Submit a Task to an Agent

The dashboard must provide a place where the user can submit a task.

There should be a `+ New Task` button and also an input/chat-like area.

The task form should include:

* Task title
* Detailed instruction text area
* Agent selector:

  * Claude Code
  * Codex
  * Auto
* Priority:

  * Low
  * Medium
  * High
* Memory mode:

  * None
  * Obsidian Only
  * Graphiti Only
  * Obsidian + Graphiti
* Permission mode:

  * Read Only
  * Ask Before Write
  * Auto Write in Sandbox
* Workspace path
* Submit button

When the user submits a task:

1. The task appears in the task queue.
2. The selected agent status becomes running.
3. The terminal starts streaming logs.
4. The progress bar updates.
5. The task eventually becomes done or failed.

---

## 2.3 Interactive Agent Terminal Input

The top terminal must not only display logs. It should also have an input area at the bottom, similar to a normal terminal or chat command box.

The user should be able to type follow-up instructions such as:

```txt
continue
explain what you are doing
pause
run tests first
do not edit files yet
approve
reject
switch to Codex
search memory again
```

For MVP, this can be mocked.

The input should support:

* sending follow-up command to current agent
* appending user command to terminal logs
* triggering mock response from agent
* approve/reject flow for risky actions

Example terminal interaction:

```txt
> User: run tests first before editing files
[12:40:01] Claude: Understood. Running test suite before file modification...
[12:40:03] Claude: npm test started
[12:40:08] Claude: 12 tests passed
```

---

## 2.4 Monitor Task Queue

The user must be able to see every task in a task queue.

Each task should show:

* title
* assigned agent
* status
* priority
* progress percentage
* created time
* started time
* completed time
* memory mode
* permission mode

Task statuses:

```txt
queued
running
waiting
done
failed
cancelled
```

The task queue should have filters/tabs:

* All
* Running
* Waiting
* Done
* Failed

Example task:

```txt
Buat memory retrieval module untuk project ML
Agent: Claude Code
Started: 12:34:24
Status: Running
Progress: 65%
Memory: Obsidian + Graphiti
Permission: Ask Before Write
```

---

## 2.5 View Agent Status

The dashboard must show the status of Claude Code and Codex.

Agent status examples:

```txt
Claude Code — Running
Codex — Idle
```

Possible statuses:

```txt
idle
running
waiting_approval
error
offline
```

Each agent should show:

* name
* status
* current task
* last activity
* workspace
* token usage
* error state if any

---

## 2.6 View Token Usage and Cost Metrics

The token usage panel should show estimated usage for Claude Code, Codex, and other agents.

For MVP, use mock data.

The panel should include:

* total tokens today
* estimated cost today
* token usage by agent
* token usage over time
* input tokens
* output tokens
* context usage percentage
* task-level token usage if possible

Example:

```txt
Total Tokens: 1.2M
Total Cost: $0.034
Claude Code: 820K tokens
Codex: 320K tokens
Other: 60K tokens
```

Important:

* If real provider token usage is available, use actual values.
* If not available, estimate based on logs or mock values.
* Keep the architecture flexible so real token tracking can be added later.

For Claude Code:

* prepare a placeholder integration for token metrics if real usage metadata is available later.

For Codex:

* prepare a placeholder integration for token metrics if API/CLI usage metadata is available later.
* If unavailable, track estimated usage per task.

---

## 2.7 View Memory, Vault, and Graph Connection Status

The dashboard should show whether the memory systems are connected.

Memory sources:

* Obsidian Vault
* Graphiti
* Vector Search
* Local SQLite memory
* Project repository

Example status:

```txt
Obsidian Vault — Connected
Graphiti — Connected
Vector Search — Ready
SQLite Memory — Ready
```

The memory source status should show:

* name
* connection status
* path or endpoint
* last indexed time
* number of notes
* number of graph nodes
* number of relationships

---

## 2.8 Obsidian-Style Notes and Internal Links

JARVIS must treat markdown documents as memory notes.

The memory system should support Obsidian-style internal links using double brackets.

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

Every document/note should have its own identity and internal links.

Example vault structure:

```txt
memory-vault/
  00_AI_MASTER_PROMPT.md
  01_Project_Overview.md
  02_Goals.md
  03_Requirements.md
  04_Ideas.md
  05_Research.md
  06_Architecture.md
  07_Features.md
  08_Frontend.md
  09_Backend.md
  10_Database.md
  11_API.md
  12_UI_UX.md
  13_Tasks.md
  14_Progress.md
  15_Bugs.md
  16_Solutions.md
  17_Meeting_Notes.md
  18_Decisions.md
  19_Roadmap.md
  20_Next_Steps.md
  machine-learning-notes/
    Machine Learning 01 - Overview.md
    Machine Learning 02 - Dataset.md
    Machine Learning 03 - Model Training.md
    Machine Learning 04 - Evaluation.md
```

The app should later be able to:

1. Scan markdown files.
2. Detect `[[wikilinks]]`.
3. Build graph nodes from notes.
4. Build graph edges from links.
5. Search relevant notes before sending task to agent.
6. Write task summaries back into the vault.

For MVP:

* mock this behavior
* create services and types for future real implementation

---

## 2.9 Knowledge Graph

The graph panel should replicate the feeling of Obsidian graph view.

It should show notes, projects, agents, tools, and concepts as connected nodes.

Example nodes:

* AI Orchestrator
* Memory Module
* Obsidian Vault
* Graphiti
* Vector Search
* API Integration
* Dashboard UI
* Task Management
* Claude Code
* Codex
* Machine Learning
* Backend
* Frontend
* Token Metrics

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

Use different subtle colors for each type.

The graph should support:

* zoom
* pan
* hover tooltip
* node labels
* legend
* selected node details panel if possible

For MVP:

* static graph data is acceptable
* graph should be replaceable with real Obsidian / Graphiti data later

---

# 3. TECH STACK AND WHY

Use this stack.

## 3.1 Frontend

Use:

* Next.js
* TypeScript
* Tailwind CSS
* shadcn/ui if useful
* lucide-react
* Recharts
* React Flow
* WebSocket client

Explain and use each one properly:

### Next.js

Use Next.js as the main frontend framework.

Purpose:

* routing
* layout system
* app structure
* local dashboard frontend
* future API integration if needed

### TypeScript

Use TypeScript for type safety.

Purpose:

* define Agent, Task, Log, Metric, MemoryNote, GraphNode types
* prevent messy data structures
* keep frontend/backend contracts clear

### Tailwind CSS

Use Tailwind for styling.

Purpose:

* fast dark mode UI
* consistent spacing
* responsive layout
* panel/card styling
* terminal dashboard visual design

### shadcn/ui

Use shadcn/ui for clean components if useful.

Purpose:

* dialog/modal
* button
* tabs
* dropdown
* badge
* card
* input
* textarea

Do not let shadcn default styling make the UI look generic. Customize it to match the attached image.

### lucide-react

Use lucide-react for icons.

Purpose:

* sidebar icons
* status icons
* task icons
* settings icons
* graph icons
* terminal icons

Use icons subtly.

### Recharts

Use Recharts for token usage charts.

Purpose:

* donut chart for token usage by agent
* line chart for token usage over time

### React Flow

Use React Flow for graph visualization.

Purpose:

* render Obsidian-like knowledge graph
* show nodes and edges
* allow zoom and pan
* allow future real graph data from Graphiti or Obsidian

---

## 3.2 Backend

Use:

* Node.js
* Express
* TypeScript
* WebSocket
* SQLite

### Node.js

Use Node.js as the backend runtime.

Purpose:

* run local backend server
* manage tasks
* manage agents
* serve APIs
* stream logs
* later connect to Claude Code / Codex CLI

### Express

Use Express for REST API.

Purpose:

* create simple backend routes
* expose agent status
* expose task queue
* expose logs
* expose metrics
* expose memory sources
* expose graph data

### WebSocket

Use WebSocket for live log streaming.

Purpose:

* stream terminal logs in real time
* send task progress updates
* send agent status updates
* simulate agent activity for MVP

### SQLite

Use SQLite for local-first MVP database.

Purpose:

* store agents
* store tasks
* store logs
* store memory source status
* store token usage
* store system events

SQLite is good for MVP because:

* simple
* local
* no external database server needed
* perfect for localhost dashboard

The code should be written so PostgreSQL can be used later if needed.

---

# 4. DATABASE TABLES AND PURPOSE

Create database schema with these tables.

## 4.1 agents

Purpose:

Store agent identity and runtime status.

Fields:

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

Example agents:

```txt
claude-code
codex
```

---

## 4.2 tasks

Purpose:

Store all tasks submitted by the user.

Fields:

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

This table powers the task queue.

---

## 4.3 logs

Purpose:

Store terminal logs and agent activity logs.

Fields:

```txt
id
task_id
agent_id
level
message
timestamp
metadata_json
```

Log levels:

```txt
info
success
warning
error
command
approval
system
```

This table powers the terminal history.

---

## 4.4 memory_sources

Purpose:

Store memory connection status.

Fields:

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

Example memory sources:

```txt
Obsidian Vault
Graphiti
Vector Search
SQLite Memory
```

---

## 4.5 token_usage

Purpose:

Track token and cost usage by task and agent.

Fields:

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

This table powers the token usage dashboard.

---

## 4.6 system_events

Purpose:

Store important system-level events.

Fields:

```txt
id
event_type
severity
message
created_at
metadata_json
```

Examples:

```txt
memory_connected
agent_started
task_failed
approval_required
vault_indexed
websocket_connected
```

---

# 5. UI INTERFACE REQUIREMENTS

Use the attached image as the main visual reference.

The UI must preserve the same layout concept:

```txt
┌──────────────────────────────────────────────────────────────┐
│ Left Sidebar │ Top Agent Terminal                            │
│              │                                               │
│              ├──────────────┬──────────────┬────────────────┤
│              │ Graph Panel  │ Task Queue   │ Token Metrics  │
│              │              │              │                │
└──────────────┴──────────────┴──────────────┴────────────────┘
```

## 5.1 App Name

Top-left sidebar must say:

```txt
JARVIS
AGENT CONTROL ROOM
```

Do not write:

```txt
Riza Jarvis
AI Jarvis
Jarvis AI
```

Only use:

```txt
JARVIS
```

---

## 5.2 Left Sidebar

The left sidebar must include these navigation items:

```txt
Dashboard
Tasks
Agents
Memory
Graph View
Logs
Settings
```

Each sidebar item should work like a real navigation link.

For MVP:

* clicking can change active state
* optional route pages can be created later

The sidebar should also include status sections:

### Vaults

```txt
Obsidian Vault — Connected
Graphiti — Connected
```

### Agents

```txt
Claude Code — Running
Codex — Idle
```

### User Area

Bottom sidebar:

```txt
R
Riza
Local Mode
Settings icon
```

Style:

* dark background
* right border
* active item with subtle purple highlight
* small clean icons
* no excessive glow

---

## 5.3 Top Agent Terminal Panel

This is the main focus of the dashboard.

It should include:

### Agent Tabs

```txt
Claude Code | Codex
```

The selected tab changes terminal context.

### Header

```txt
Claude Code Terminal
Status: Running
```

Right-side actions:

```txt
Clear
Save Log
More
```

### Terminal Output

Show realistic logs.

Use monospace font.

Terminal output should support:

* timestamps
* info lines
* success lines
* warning lines
* error lines
* command lines
* approval request lines

Example:

```txt
[12:34:21] Initializing Claude Code agent...
[12:34:21] Connecting to workspace: D:\AI-Orchestrator
[12:34:22] Loading context from memory...
[12:34:22] Found 12 relevant notes in Obsidian vault
[12:34:22] Graphiti context: 48 nodes, 156 relationships
[12:34:22] System prompt loaded: coding-agent-system-prompt.md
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

### Terminal Input

At the bottom of the terminal, include an input area:

Placeholder:

```txt
Type command or follow-up instruction...
```

User can type:

```txt
approve
reject
continue
pause
run tests
explain current step
search related memory again
```

For MVP:

* user input is appended into terminal
* system responds with mock agent response
* approval/reject commands update mock state

---

## 5.4 Bottom Left: Knowledge Graph Panel

Title:

```txt
Knowledge Graph
```

The graph should look like an Obsidian graph view.

Nodes:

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

Node colors:

```txt
Project: blue
Agent: purple
Tool: teal
Concept: violet
File/Note: gray
Task: amber
```

Graph features:

* zoom
* pan
* hover label
* clean edges
* legend
* subtle glow only for active/selected nodes

Do not make the graph messy.

It should look intentional and useful.

---

## 5.5 Bottom Middle: Task Queue Panel

Title:

```txt
Task Queue
```

Tabs:

```txt
All
Running
Waiting
Done
Failed
```

Each task item should show:

* title
* agent
* time
* status badge
* progress bar if running
* memory mode
* permission mode

Example tasks:

```txt
Buat memory retrieval module untuk project ML
Claude Code • Started 12:34:24
Status: Running
Progress: 65%

Implement vector search integration
Codex • Queued 12:30:11
Status: Waiting

Update dashboard UI design
Claude Code • Queued 12:28:45
Status: Waiting

Fix graph visualization bug
Claude Code • Completed 11:45:22
Status: Done

Deploy to production
Codex • Failed 10:30:15
Status: Failed
```

Status badge colors:

```txt
Running: purple/blue
Waiting: amber
Done: green
Failed: red
Cancelled: gray
```

---

## 5.6 Bottom Right: Token Usage & Metrics Panel

Title:

```txt
Token Usage & Metrics
```

Filter:

```txt
Today
```

Cards:

```txt
Total Tokens
1.2M
↑ 12.5% vs yesterday

Total Cost
$0.034
↑ 8.3% vs yesterday
```

By Agent:

```txt
Claude Code: 820K / 68%
Codex: 320K / 27%
Other: 60K / 5%
```

Include:

* donut chart
* line chart
* readable numbers
* clean labels

Line chart:

```txt
Token Usage Over Time
00:00, 06:00, 12:00, 18:00, 24:00
```

For MVP:

* use mock data
* design it so real provider usage can be plugged in later

---

## 5.7 Bottom Status Bar

Create bottom status bar:

```txt
System Status: All Systems Operational
Memory Usage: 2.4GB / 8GB
Connectors: 3/3 Connected
Local Mode
v1.0.0
```

Style:

* small text
* subtle border top
* green status indicators
* no clutter

---

# 6. ROUTES / PAGES

Create these routes or view states:

```txt
/
Dashboard
/tasks
/agents
/memory
/graph
/logs
/settings
```

For MVP, the Dashboard page is the most important.

Other pages can show placeholder but must look clean.

## Dashboard

Main control room.

## Tasks

Full task list with filters.

## Agents

Agent configuration and status.

## Memory

Memory source status and Obsidian vault settings.

## Graph

Full-screen knowledge graph.

## Logs

System logs and agent logs.

## Settings

Local app settings.

---

# 7. BACKEND API REQUIREMENTS

Create Express API routes.

Base URL:

```txt
http://localhost:4000
```

Frontend:

```txt
http://localhost:3000
```

---

## 7.1 Agents API

```http
GET /api/agents
```

Returns agent list.

Response:

```json
[
  {
    "id": "claude-code",
    "name": "Claude Code",
    "type": "coding-agent",
    "status": "running",
    "currentTaskId": "task_001",
    "workspacePath": "D:\\AI-Orchestrator",
    "lastActivityAt": "2026-07-05T12:34:24.000Z"
  },
  {
    "id": "codex",
    "name": "Codex",
    "type": "coding-agent",
    "status": "idle",
    "currentTaskId": null,
    "workspacePath": "D:\\AI-Orchestrator",
    "lastActivityAt": "2026-07-05T12:20:00.000Z"
  }
]
```

---

## 7.2 Tasks API

```http
GET /api/tasks
```

Returns all tasks.

```http
GET /api/tasks/:id
```

Returns one task.

```http
POST /api/tasks
```

Creates a task.

Request:

```json
{
  "title": "Buat memory retrieval module untuk project ML",
  "description": "Build memory retrieval module that scans Obsidian markdown notes, resolves wikilinks, and prepares relevant context for Claude Code or Codex.",
  "agentId": "claude-code",
  "priority": "medium",
  "memoryMode": "obsidian-graphiti",
  "permissionMode": "ask-before-write",
  "workspacePath": "D:\\AI-Orchestrator"
}
```

Response:

```json
{
  "id": "task_001",
  "status": "queued",
  "message": "Task created successfully"
}
```

```http
PATCH /api/tasks/:id
```

Updates task status/progress.

```http
POST /api/tasks/:id/cancel
```

Cancels task.

---

## 7.3 Logs API

```http
GET /api/logs
GET /api/logs?taskId=task_001
POST /api/logs
```

Log response:

```json
[
  {
    "id": "log_001",
    "taskId": "task_001",
    "agentId": "claude-code",
    "level": "info",
    "message": "Loading context from Obsidian vault...",
    "timestamp": "2026-07-05T12:34:24.000Z"
  }
]
```

---

## 7.4 Token Usage API

```http
GET /api/metrics/token-usage
```

Response:

```json
{
  "totalTokens": 1200000,
  "totalCost": 0.034,
  "inputTokens": 780000,
  "outputTokens": 420000,
  "contextUsagePercentage": 72,
  "byAgent": [
    {
      "agentId": "claude-code",
      "agentName": "Claude Code",
      "tokens": 820000,
      "percentage": 68,
      "estimatedCost": 0.024
    },
    {
      "agentId": "codex",
      "agentName": "Codex",
      "tokens": 320000,
      "percentage": 27,
      "estimatedCost": 0.008
    },
    {
      "agentId": "other",
      "agentName": "Other",
      "tokens": 60000,
      "percentage": 5,
      "estimatedCost": 0.002
    }
  ],
  "timeline": [
    { "time": "00:00", "tokens": 100000 },
    { "time": "06:00", "tokens": 220000 },
    { "time": "12:00", "tokens": 600000 },
    { "time": "18:00", "tokens": 260000 },
    { "time": "24:00", "tokens": 380000 }
  ]
}
```

---

## 7.5 Memory Sources API

```http
GET /api/memory/sources
```

Response:

```json
[
  {
    "id": "obsidian",
    "name": "Obsidian Vault",
    "type": "markdown-vault",
    "status": "connected",
    "path": "D:\\Obsidian\\life2",
    "lastIndexedAt": "2026-07-05T12:20:00.000Z",
    "noteCount": 128,
    "nodeCount": 128,
    "edgeCount": 341
  },
  {
    "id": "graphiti",
    "name": "Graphiti",
    "type": "knowledge-graph",
    "status": "connected",
    "endpoint": "http://localhost:8000",
    "lastIndexedAt": "2026-07-05T12:25:00.000Z",
    "nodeCount": 48,
    "edgeCount": 156
  }
]
```

```http
POST /api/memory/scan
```

Scans the Obsidian vault.

```http
POST /api/memory/search
```

Searches relevant notes.

Request:

```json
{
  "query": "machine learning memory retrieval module"
}
```

---

## 7.6 Graph API

```http
GET /api/graph
```

Response:

```json
{
  "nodes": [
    {
      "id": "ai-orchestrator",
      "label": "AI Orchestrator",
      "type": "project"
    },
    {
      "id": "memory-module",
      "label": "Memory Module",
      "type": "concept"
    },
    {
      "id": "obsidian-vault",
      "label": "Obsidian Vault",
      "type": "tool"
    },
    {
      "id": "graphiti",
      "label": "Graphiti",
      "type": "tool"
    },
    {
      "id": "claude-code",
      "label": "Claude Code",
      "type": "agent"
    },
    {
      "id": "codex",
      "label": "Codex",
      "type": "agent"
    },
    {
      "id": "machine-learning",
      "label": "Machine Learning",
      "type": "note"
    }
  ],
  "edges": [
    {
      "source": "ai-orchestrator",
      "target": "memory-module"
    },
    {
      "source": "memory-module",
      "target": "obsidian-vault"
    },
    {
      "source": "memory-module",
      "target": "graphiti"
    },
    {
      "source": "ai-orchestrator",
      "target": "claude-code"
    },
    {
      "source": "ai-orchestrator",
      "target": "codex"
    },
    {
      "source": "machine-learning",
      "target": "memory-module"
    }
  ]
}
```

---

## 7.7 System Events API

```http
GET /api/system/events
```

Returns events such as:

```txt
agent_started
task_created
task_completed
memory_connected
vault_scanned
approval_required
error
```

---

# 8. WEBSOCKET REQUIREMENTS

Create WebSocket endpoint:

```txt
ws://localhost:4000/ws/logs
```

Use it to stream:

* terminal logs
* task progress updates
* agent status updates
* approval request events
* token usage updates

Message types:

## Log Event

```json
{
  "type": "log",
  "taskId": "task_001",
  "agentId": "claude-code",
  "timestamp": "12:34:24",
  "level": "info",
  "message": "Analyzing task requirements..."
}
```

## Task Update Event

```json
{
  "type": "task_update",
  "taskId": "task_001",
  "status": "running",
  "progress": 65
}
```

## Agent Status Event

```json
{
  "type": "agent_status",
  "agentId": "claude-code",
  "status": "running"
}
```

## Approval Request Event

```json
{
  "type": "approval_request",
  "taskId": "task_001",
  "agentId": "claude-code",
  "riskLevel": "high",
  "action": "modify_env_file",
  "message": "Claude Code wants to modify .env file. Approval required."
}
```

## Token Usage Event

```json
{
  "type": "token_usage_update",
  "taskId": "task_001",
  "agentId": "claude-code",
  "inputTokens": 12000,
  "outputTokens": 3500,
  "estimatedCost": 0.004
}
```

For MVP:

* simulate WebSocket events
* when a task is created, stream fake logs every 500ms to 1500ms
* update progress gradually
* complete task after several events

---

# 9. MOCK TASK RUNNER

Create a mock task runner service.

When a user submits a task, the mock runner should:

1. create task
2. set status to queued
3. after short delay, set status to running
4. stream logs
5. update progress
6. optionally trigger approval request
7. finish as done or failed
8. update token metrics
9. write log history

Example mock flow:

```txt
Task created
Agent selected: Claude Code
Loading memory
Searching Obsidian notes
Loading Graphiti context
Reading workspace files
Planning changes
Writing mock files
Running tests
Updating documentation
Task completed
```

---

# 10. SERVICE FILES FOR FUTURE REAL INTEGRATION

Create these services even if they are mocked.

## 10.1 Claude Code Runner

File:

```txt
server/src/services/claudeCodeRunner.ts
```

Functions:

```ts
runClaudeCodeTask(task: Task): Promise<void>
sendClaudeCodeInput(taskId: string, input: string): Promise<void>
stopClaudeCodeTask(taskId: string): Promise<void>
```

For now, mock them.

Add TODO comments:

```ts
// TODO: Integrate with Claude Code CLI or SDK.
// TODO: Stream stdout and stderr to WebSocket.
// TODO: Capture file changes.
// TODO: Add approval system for risky actions.
// TODO: Support workspace sandbox.
```

---

## 10.2 Codex Runner

File:

```txt
server/src/services/codexRunner.ts
```

Functions:

```ts
runCodexTask(task: Task): Promise<void>
sendCodexInput(taskId: string, input: string): Promise<void>
stopCodexTask(taskId: string): Promise<void>
```

Add TODO comments:

```ts
// TODO: Integrate with Codex CLI or API.
// TODO: Capture terminal activity.
// TODO: Track token usage if metadata is available.
// TODO: Support workspace sandbox.
// TODO: Support approval layer.
```

---

## 10.3 Obsidian Memory Manager

File:

```txt
server/src/services/obsidianMemory.ts
```

Functions:

```ts
scanVault(path: string): Promise<MemoryNote[]>
parseWikiLinks(content: string): string[]
searchRelevantNotes(query: string): Promise<MemoryNote[]>
writeTaskSummary(task: Task, summary: string): Promise<void>
```

For MVP, return mock notes.

Example note type:

```ts
interface MemoryNote {
  id: string;
  title: string;
  path: string;
  content: string;
  links: string[];
  tags: string[];
  updatedAt: string;
}
```

---

## 10.4 Graphiti Memory Manager

File:

```txt
server/src/services/graphitiMemory.ts
```

Functions:

```ts
getGraphContext(query: string): Promise<GraphContext>
addTaskMemory(task: Task, result: string): Promise<void>
getGraphData(): Promise<GraphData>
```

For MVP, return mock graph.

---

## 10.5 Permission Manager

File:

```txt
server/src/services/permissionManager.ts
```

Purpose:

Prevent dangerous agent actions.

Risk levels:

```ts
type RiskLevel = "low" | "medium" | "high";
```

High-risk actions:

* deleting files
* modifying `.env`
* installing packages
* pushing to GitHub
* running unknown shell commands
* accessing parent directories outside workspace
* touching system folders
* changing credentials

Function:

```ts
evaluateActionRisk(action: AgentAction): RiskLevel
requiresApproval(action: AgentAction): boolean
```

For MVP:

* mock risk evaluation
* approval UI should exist

---

## 10.6 Token Usage Manager

File:

```txt
server/src/services/tokenUsageManager.ts
```

Purpose:

Track usage per task and per agent.

Functions:

```ts
recordTokenUsage(data: TokenUsageRecord): Promise<void>
getDailyTokenUsage(): Promise<TokenUsageSummary>
estimateTokenUsageFromText(input: string, output: string): TokenEstimate
```

For MVP:

* mock token usage
* generate small usage updates during task execution

---

# 11. TYPES

Create shared TypeScript types.

## Agent

```ts
type AgentStatus = "idle" | "running" | "waiting_approval" | "error" | "offline";

interface Agent {
  id: "claude-code" | "codex";
  name: string;
  type: "coding-agent";
  status: AgentStatus;
  currentTaskId?: string | null;
  workspacePath?: string;
  lastActivityAt?: string;
}
```

## Task

```ts
type TaskStatus = "queued" | "running" | "waiting" | "waiting_approval" | "done" | "failed" | "cancelled";
type AgentId = "claude-code" | "codex" | "auto";
type Priority = "low" | "medium" | "high";
type MemoryMode = "none" | "obsidian" | "graphiti" | "obsidian-graphiti";
type PermissionMode = "read-only" | "ask-before-write" | "sandbox-auto-write";

interface Task {
  id: string;
  title: string;
  description: string;
  agentId: AgentId;
  status: TaskStatus;
  priority: Priority;
  memoryMode: MemoryMode;
  permissionMode: PermissionMode;
  workspacePath?: string;
  progress: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  failedReason?: string;
}
```

## Log Entry

```ts
type LogLevel = "info" | "success" | "warning" | "error" | "command" | "approval" | "system";

interface LogEntry {
  id: string;
  taskId?: string;
  agentId?: string;
  level: LogLevel;
  message: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}
```

## Memory Source

```ts
type MemorySourceStatus = "connected" | "disconnected" | "indexing" | "error";

interface MemorySource {
  id: string;
  name: string;
  type: "markdown-vault" | "knowledge-graph" | "vector-search" | "database";
  status: MemorySourceStatus;
  path?: string;
  endpoint?: string;
  lastIndexedAt?: string;
  noteCount?: number;
  nodeCount?: number;
  edgeCount?: number;
}
```

## Graph

```ts
type GraphNodeType = "project" | "agent" | "tool" | "concept" | "file" | "note" | "task";

interface GraphNode {
  id: string;
  label: string;
  type: GraphNodeType;
}

interface GraphEdge {
  id?: string;
  source: string;
  target: string;
  label?: string;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
```

## Token Usage

```ts
interface TokenUsageRecord {
  id: string;
  taskId?: string;
  agentId: string;
  provider: "anthropic" | "openai" | "mock" | "other";
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost: number;
  createdAt: string;
}
```

---

# 12. PROJECT STRUCTURE

Use a clean monorepo structure.

Recommended:

```txt
jarvis-agent-control-room/
  apps/
    web/
      app/
        page.tsx
        tasks/
        agents/
        memory/
        graph/
        logs/
        settings/
      components/
        layout/
          Sidebar.tsx
          TopBar.tsx
          StatusBar.tsx
        dashboard/
          DashboardShell.tsx
          AgentTerminalPanel.tsx
          KnowledgeGraphPanel.tsx
          TaskQueuePanel.tsx
          TokenMetricsPanel.tsx
          NewTaskModal.tsx
        terminal/
          TerminalOutput.tsx
          TerminalInput.tsx
        graph/
          KnowledgeGraph.tsx
        tasks/
          TaskItem.tsx
          TaskStatusBadge.tsx
        metrics/
          TokenDonutChart.tsx
          TokenLineChart.tsx
      lib/
        api.ts
        websocket.ts
        mockData.ts
        types.ts
      styles/
        globals.css

    server/
      src/
        index.ts
        db/
          schema.ts
          seed.ts
          client.ts
        routes/
          agents.ts
          tasks.ts
          logs.ts
          metrics.ts
          memory.ts
          graph.ts
          systemEvents.ts
        websocket/
          logsSocket.ts
        services/
          mockTaskRunner.ts
          agentManager.ts
          claudeCodeRunner.ts
          codexRunner.ts
          obsidianMemory.ts
          graphitiMemory.ts
          permissionManager.ts
          tokenUsageManager.ts
        types/
          agent.ts
          task.ts
          log.ts
          memory.ts
          graph.ts
          metrics.ts

  packages/
    shared/
      src/
        types/
          agent.ts
          task.ts
          log.ts
          memory.ts
          graph.ts
          metrics.ts

  README.md
  package.json
  pnpm-workspace.yaml
  .env.example
```

If this is too complex, create a simpler structure but keep it organized.

---

# 13. DESIGN SYSTEM

Use these colors:

```txt
Background: #070A0F
Panel: #0D1117
Panel Elevated: #111827
Border: rgba(255,255,255,0.08)
Text Primary: #E5E7EB
Text Secondary: #9CA3AF
Text Muted: #6B7280

Purple Accent: #8B5CF6
Blue Accent: #3B82F6
Teal Accent: #2DD4BF
Green Success: #22C55E
Amber Warning: #F59E0B
Red Error: #EF4444
```

Typography:

```txt
UI Font: Inter or Geist Sans
Terminal Font: JetBrains Mono, Geist Mono, or Fira Code
```

Style rules:

* dark base
* subtle borders
* subtle shadows
* clean spacing
* professional cards
* restrained glow only for active states
* no excessive gradients
* no fake AI art
* no robot/brain visuals
* no childish icons
* no overcomplicated cyberpunk clutter

---

# 14. INTERACTION REQUIREMENTS

Implement these interactions:

1. Sidebar active state.
2. Claude Code / Codex tab switching.
3. New Task modal opens.
4. User can submit a task.
5. Task appears in queue.
6. Terminal starts streaming mock logs.
7. Terminal input can send follow-up command.
8. Task progress updates.
9. Agent status updates.
10. Task finishes as done or failed.
11. Token metrics update slightly after task finishes.
12. Knowledge graph renders.
13. Graph nodes can be hovered.
14. Clear terminal button works.
15. Save log button can download or mock save logs.
16. Approval request can be accepted or rejected.

---

# 15. README REQUIREMENTS

Create a README with:

1. Project overview
2. What JARVIS is
3. Product concept
4. Tech stack and why
5. Frontend structure
6. Backend structure
7. Database schema
8. API endpoints
9. WebSocket event format
10. How to install
11. How to run frontend
12. How to run backend
13. How to seed mock data
14. How to use the dashboard
15. Future integration plan:

    * Claude Code
    * Codex
    * Obsidian
    * Graphiti
    * Vector Search
    * GitHub
16. Safety notes
17. Current MVP limitations

Example commands:

```bash
pnpm install
pnpm dev
```

or:

```bash
npm install
npm run dev
```

---

# 16. ACCEPTANCE CRITERIA

The project is complete when:

* The UI matches the attached reference image closely in layout and vibe.
* The app name is exactly `JARVIS`.
* Subtitle is exactly `AGENT CONTROL ROOM`.
* Sidebar exists with Dashboard, Tasks, Agents, Memory, Graph View, Logs, Settings.
* Top terminal panel exists.
* Claude Code and Codex tabs exist.
* Terminal output displays realistic mock logs.
* Terminal input exists and accepts user commands.
* New Task modal works.
* Task queue updates after creating task.
* Task progress updates through mock WebSocket.
* Knowledge graph renders with Obsidian-like style.
* Token Usage & Metrics panel renders cards, donut chart, and line chart.
* Memory source status shows Obsidian Vault and Graphiti connected.
* Bottom status bar exists.
* Backend Express API works.
* WebSocket mock log streaming works.
* SQLite schema exists.
* Mock seed data exists.
* Code is clean, typed, modular, and maintainable.
* README explains how to run and extend the project.

---

# 17. IMPORTANT BUILD ORDER

Build in this order:

1. Create project structure.
2. Build frontend layout based on attached image.
3. Build reusable UI components.
4. Add mock data.
5. Build task modal.
6. Build terminal output and terminal input.
7. Build task queue.
8. Build graph panel.
9. Build token metrics panel.
10. Build backend Express server.
11. Build SQLite schema and seed.
12. Build REST API routes.
13. Build WebSocket mock streaming.
14. Connect frontend to backend.
15. Add README.
16. Test everything.

Do not start real Claude Code / Codex integration yet.

The MVP must work with mock data first.

---

# 18. FUTURE INTEGRATION PLAN

Prepare the code so the following can be added later.

## Claude Code Integration

Future behavior:

* run Claude Code from backend
* capture stdout/stderr
* stream output to terminal panel
* send user terminal input back to agent
* detect file changes
* require approval for risky actions

## Codex Integration

Future behavior:

* run Codex CLI/API
* capture agent logs
* track task status
* estimate or read token usage
* support workspace sandbox

## Obsidian Integration

Future behavior:

* scan markdown vault
* parse frontmatter
* parse `[[wikilinks]]`
* build note graph
* search relevant notes
* write task summaries to markdown

## Graphiti Integration

Future behavior:

* send task summaries to Graphiti
* query graph context before task execution
* display real knowledge graph
* combine Graphiti data with Obsidian links

## Token Usage Integration

Future behavior:

* read real usage metadata if provider exposes it
* estimate usage if metadata is unavailable
* store usage per task and agent
* display daily, weekly, monthly usage

## Safety Approval Layer

Future behavior:

* block risky actions
* require approval before file deletion
* require approval before `.env` modification
* require approval before package installation
* require approval before Git push
* keep action audit log

---

# 19. FINAL VISUAL DIRECTION

Use the attached image as the reference.

Keep:

* left sidebar
* terminal-first dashboard
* Claude Code / Codex tabs
* graph panel bottom-left
* task queue bottom-middle
* token metrics bottom-right
* bottom system status bar
* dark Obsidian-inspired layout

Make it:

```txt
minimal
clean
futuristic
developer-focused
professional
local-first
terminal-first
Obsidian-inspired
```

Avoid:

```txt
AI slop
robot
brain icon
over-glow
fake cyberpunk
random decoration
generic SaaS landing page
meaningless gradients
```

Build this as a serious local developer dashboard that can become the user’s personal agent operating system.

````

Tambahan pas lo kirim ke agent, tulis di atas prompt-nya:

```txt
Saya upload gambar UI reference. Ikuti layout dan feel dari gambar tersebut. Jangan copy 1:1, tapi pertahankan struktur: sidebar kiri, terminal agent besar di atas, graph bawah kiri, task queue bawah tengah, token usage bawah kanan, dan status bar bawah. Nama aplikasi wajib JARVIS.
````
