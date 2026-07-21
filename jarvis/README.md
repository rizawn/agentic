# JARVIS — Agent Control Room

A local-first web dashboard for monitoring, controlling, and managing coding agents like **Claude Code** and **Codex**.

JARVIS provides a professional, terminal-first interface for orchestrating AI coding agents with real-time terminal activity, task management, knowledge graph visualization, token usage tracking, and memory system integration.

## 🎯 Features

- **Agent Terminal** — Real-time terminal logs from Claude Code / Codex with interactive command input
- **Task Queue** — Submit, monitor, and manage tasks with status tracking and progress bars
- **Knowledge Graph** — Obsidian-style graph visualization of projects, agents, tools, and concepts
- **Token Metrics** — Token usage and cost tracking with donut charts and usage-over-time graphs
- **Memory Integration** — Obsidian Vault and Graphiti connection status and search
- **Approval System** — Approve/reject risky agent actions from the terminal
- **WebSocket Live Updates** — Real-time log streaming and task progress updates

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| Next.js 16 | App framework, routing, layout system |
| TypeScript | Type safety for all data structures |
| Tailwind CSS v4 | Dark mode styling, responsive layout |
| React Flow | Knowledge graph visualization |
| Recharts | Token usage donut and area charts |
| lucide-react | Clean, minimal icons |

### Backend
| Technology | Purpose |
|-----------|---------|
| Express.js | REST API server |
| TypeScript | Type-safe backend |
| WebSocket (ws) | Real-time log streaming |
| In-memory store | MVP data persistence |

## 📁 Project Structure

```
jarvis/
├── client/                    # Next.js Frontend
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Dashboard (main)
│   │   ├── tasks/page.tsx     # Task queue + detail panel
│   │   ├── agents/page.tsx    # Agents page
│   │   ├── aicore/page.tsx    # AI core overview
│   │   ├── memory/page.tsx    # Memory sources + search
│   │   ├── graph/page.tsx     # Knowledge graph (React Flow)
│   │   ├── logs/page.tsx      # Log viewer
│   │   ├── monitor/page.tsx   # System monitor
│   │   ├── calendar/page.tsx  # Task calendar
│   │   ├── conversations/page.tsx
│   │   └── settings/page.tsx  # Settings page
│   ├── components/
│   │   ├── layout/            # JarvisShell, Sidebar, StatusBar
│   │   ├── dashboard/         # DashboardShell + HUD panels
│   │   └── terminal/          # TerminalInput
│   └── lib/
│       ├── api.ts             # Typed backend API client
│       ├── websocket.ts       # WebSocket client (typed WSEvent)
│       ├── useMounted.ts      # Hydration-safe mount hook
│       ├── mockData.ts        # Fallback mock data
│       └── types.ts           # Shared TypeScript types
│
├── server/                    # Express Backend
│   └── src/
│       ├── index.ts           # Server entry point
│       ├── db/                # Data store
│       ├── routes/            # REST API routes
│       ├── websocket/         # WebSocket handler
│       └── services/          # Business logic
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Install server dependencies
cd jarvis/server
npm install

# Install client dependencies
cd ../client
npm install
```

### Running the App

**Terminal 1 — Start Backend:**
```bash
cd jarvis/server
npm run dev
```
Server runs at `http://localhost:4000`

**Terminal 2 — Start Frontend:**
```bash
cd jarvis/client
npm run dev
```
Frontend runs at `http://localhost:3000`

### API Endpoints

| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/agents` | List all agents |
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create new task |
| PATCH | `/api/tasks/:id` | Update task |
| POST | `/api/tasks/:id/cancel` | Cancel task |
| GET | `/api/logs` | Get terminal logs |
| GET | `/api/metrics/token-usage` | Token usage summary |
| GET | `/api/memory/sources` | Memory source status |
| POST | `/api/memory/search` | Search memory notes |
| GET | `/api/graph` | Knowledge graph data |
| GET | `/api/system/events` | System events |
| GET | `/api/system/status` | System health |

### WebSocket

Connect to `ws://localhost:4000/ws/logs` for real-time events:

```json
{ "type": "log", "agentId": "claude-code", "message": "...", "level": "info" }
{ "type": "task_update", "taskId": "task_001", "status": "running", "progress": 65 }
{ "type": "agent_status", "agentId": "claude-code", "status": "running" }
{ "type": "approval_request", "action": "modify_env_file", "riskLevel": "high" }
```

## 🚢 Deployment

### Environment variables

| Service | Variable | Default | Purpose |
|---------|----------|---------|---------|
| server | `PORT` | `4000` | Listen port |
| server | `CORS_ORIGIN` | `http://localhost:3000,http://localhost:3001` | Comma-separated allowed frontend origins |
| client | `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Backend REST base URL (baked in at build time) |
| client | `NEXT_PUBLIC_WS_URL` | `ws://localhost:4000/ws/logs` | Backend WebSocket URL (baked in at build time) |

> `NEXT_PUBLIC_*` values are inlined into the frontend **at build time**, so they must be
> set before `npm run build` / `docker build`, and must point at the browser-reachable server URL.

### Option A — Docker (one command)

```bash
cd jarvis
docker compose up --build
```
Frontend → `http://localhost:3000`, backend → `http://localhost:4000`.
For a real host, edit `CORS_ORIGIN` and the `NEXT_PUBLIC_*` build args in `docker-compose.yml`
to your public domain.

### Option B — Managed platforms

- **Client** → Vercel/Netlify: point at `client/`, set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_WS_URL`.
- **Server** → Render/Railway/Fly: point at `server/`, build `npm run build`, start `npm start`,
  set `CORS_ORIGIN` to the deployed frontend origin.

> ⚠️ **Before exposing publicly:** the backend has no authentication. Anyone who can reach it
> can drive the (currently mocked) agents. Add auth + sandboxing before wiring in real agent
> execution — see `JARVIS_DOCUMENTATION.md` §7.

## 🔮 Future Integration Plan

### Claude Code
- Spawn Claude Code CLI and stream stdout/stderr
- Send user terminal input to agent
- Detect file changes and require approval

### Codex
- Run Codex CLI/API
- Track task status and token usage
- Support workspace sandbox

### Obsidian
- Scan markdown vault and parse `[[wikilinks]]`
- Build note graph from vault structure
- Search relevant notes before task execution

### Graphiti
- Query graph context before tasks
- Send task summaries for memory storage
- Display real knowledge graph

### Token Usage
- Read real usage metadata from providers
- Per-task and per-agent tracking
- Daily/weekly/monthly reports

## ⚠️ MVP Limitations

- Uses in-memory data store (data resets on server restart)
- Mock task execution (no real agent integration yet)
- Mock terminal logs (simulated agent activity)
- Approval requests are broadcast events only (non-blocking; reply `approve`/`reject` in the terminal)
- Service placeholders ready for real integration (see TODOs in `server/src/services/`)

## 📝 Safety Notes

The permission manager evaluates actions for risk level:
- **High risk**: `.env` modification, file deletion, `git push`, package installation
- **Medium risk**: Config file changes, schema migrations
- **Low risk**: Read operations, code formatting

All high-risk actions require explicit user approval before execution.

---

**JARVIS** — Built for developers who want full control over their AI coding agents.
