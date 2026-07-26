# MeetingMind AI 🧠🎯

> **Enterprise AI Meeting Assistant** — Real-time transcription, AI-powered insights, multi-agent workflows, and knowledge retrieval.

![Version](https://img.shields.io/badge/version-0.1.0-blueviolet)
![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table of Contents

- [Architecture Overview](#-architecture-overview)
- [System Flowchart](#-system-flowchart)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [AI Architecture](#-ai-architecture)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         MEETINGMIND AI                              │
│                         ─────────────                              │
│                                                                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────────┐  │
│  │  Next.js  │    │ Electron │    │  FastAPI │    │   Celery     │  │
│  │  Frontend │◄──►│  Desktop │◄──►│  Backend │◄──►│   Workers    │  │
│  │  (React)  │    │  Shell   │    │  Server  │    │  (Async)     │  │
│  └────┬─────┘    └──────────┘    └────┬─────┘    └──────┬───────┘  │
│       │                               │                  │          │
│       │                               │                  │          │
│  ┌────▼───────────────────────────────▼──────────────────▼───────┐  │
│  │                    SERVICE LAYER                               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │  │
│  │  │PostgreSQL│  │  Redis   │  │  Qdrant  │  │   Supabase   │  │  │
│  │  │ (Data)   │  │ (Cache)  │  │ (Vector) │  │   (Auth)     │  │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘  │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                     AI ORCHESTRATION LAYER                     │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │ │
│  │  │  OpenAI  │  │  Claude  │  │  Gemini  │  │    Groq      │  │ │
│  │  │   GPT-4o │  │  3.5     │  │  1.5 Pro │  │  Llama3      │  │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────────┘  │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │              AI ROUTER (Smart Task Routing)             │  │ │
│  │  │  Chat → Groq/Llama3 │ Summary → Claude 3.5             │  │ │
│  │  │  Code → GPT-4o │ Research → Gemini 1.5 Pro             │  │ │
│  │  │  Simple → Groq/Llama3-8B │ Creative → Claude 3.5      │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                    AGENT SYSTEM (9 Agents)                     │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐ │ │
│  │  │ Meeting  │ │ Research │ │ Document │ │  Coding  │ │Email │ │ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────┘ │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐         │ │
│  │  │Presentat.│ │ Summary  │ │   Task   │ │ Calendar │         │ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘         │ │
│  └────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 System Flowchart

```
                    ┌──────────────────────┐
                    │   User Starts App    │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │   Authentication    │
                    │   (JWT / Better     │
                    │    Auth)            │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
     ┌────────▼──────┐ ┌──────▼──────┐ ┌───────▼────────┐
     │  Live Meeting │ │  Knowledge  │ │  AI Assistant  │
     │  (Transcribe) │ │  Base (RAG) │ │  (Chat/Agents) │
     └────────┬──────┘ └──────┬──────┘ └───────┬────────┘
              │               │                │
     ┌────────▼──────┐        │                │
     │Audio Stream   │        │                │
     │→ VAD Detection│        │                │
     │→ Whisper      │        │                │
     │→ Diarization  │        │                │
     │→ Text         │        │                │
     └────────┬──────┘        │                │
              │               │                │
              ▼               ▼                ▼
     ┌─────────────────────────────────────────────┐
     │              AI ROUTER                       │
     │  ┌─────────┐ ┌─────────┐ ┌────────────────┐ │
     │  │Summarize│ │ Analyze │ │ Route to Agent │ │
     │  └─────────┘ └─────────┘ └────────────────┘ │
     └──────────────────┬──────────────────────────┘
                        │
                        ▼
     ┌─────────────────────────────────────────────┐
     │           Output Generation                  │
     │  ┌──────────┐ ┌──────────┐ ┌──────────────┐ │
     │  │Transcript│ │ Summary  │ │ Action Items │ │
     │  └──────────┘ └──────────┘ └──────────────┘ │
     │  ┌──────────┐ ┌──────────┐ ┌──────────────┐ │
     │  │ Decisions│ │Analytics │ │   Export     │ │
     │  │          │ │          │ │(MD/PDF/DOCX) │ │
     │  └──────────┘ └──────────┘ └──────────────┘ │
     └─────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with SSR/SSG |
| **React 18** | UI library |
| **TypeScript 5.4** | Type safety |
| **TailwindCSS 3.4** | Utility-first CSS |
| **Framer Motion** | Animations & transitions |
| **Zustand** | State management |
| **Recharts** | Charts & analytics |
| **Lucide React** | Icon library |

### Backend
| Technology | Purpose |
|------------|---------|
| **FastAPI** | Python async web framework |
| **PostgreSQL** | Primary database |
| **Redis** | Cache & Celery broker |
| **Qdrant** | Vector database |
| **Celery** | Async task queue |
| **Supabase** | Auth & real-time |
| **SQLAlchemy** | ORM |

### AI & ML
| Technology | Purpose |
|------------|---------|
| **OpenAI GPT-4o** | Primary LLM |
| **Anthropic Claude 3.5** | Summarization & code |
| **Google Gemini 1.5 Pro** | Research (long context) |
| **Groq (Llama3)** | Low-latency chat |
| **Ollama** | Local LLMs |
| **Faster Whisper** | Real-time transcription |
| **Pyannote** | Speaker diarization |
| **PaddleOCR** | OCR & screen understanding |
| **Sentence Transformers** | Local embeddings |
| **LangChain** | LLM framework |
| **LlamaIndex** | RAG framework |

### Infrastructure
| Technology | Purpose |
|------------|---------|
| **Docker** | Containerization |
| **Docker Compose** | Multi-service orchestration |
| **GitHub Actions** | CI/CD |
| **Nginx** | Reverse proxy |
| **Prometheus** | Monitoring |

---

## ✨ Features

### 🎙️ Live Transcription
- Real-time streaming via WebSocket
- Voice Activity Detection (VAD)
- Speaker diarization (identifies who said what)
- Noise suppression
- Multi-language support
- Timestamp generation

### 🤖 AI Agents (9 Specialized)
| Agent | Purpose |
|-------|---------|
| **Meeting Agent** | Live meeting assistance, context understanding |
| **Research Agent** | Web research, competitive analysis |
| **Document Agent** | Document Q&A, knowledge extraction |
| **Coding Agent** | Code generation, review, debugging |
| **Email Agent** | Email composition, follow-ups |
| **Presentation Agent** | Slide deck generation |
| **Summary Agent** | Meeting summarization, note generation |
| **Task Agent** | Action item extraction, tracking |
| **Calendar Agent** | Scheduling, calendar management |

### 🧠 Smart AI Routing
The AI Router automatically selects the optimal LLM based on task type:

```
┌─────────────┬──────────────────────┬─────────────────────┐
│ Task        │ Preferred Model      │ Reason              │
├─────────────┼──────────────────────┼─────────────────────┤
│ Chat        │ Groq Llama3-70B      │ Fastest latency     │
│ Summary     │ Claude 3.5 Sonnet    │ Best summarization  │
│ Code        │ GPT-4o / Claude 3.5  │ Superior code gen   │
│ Research    │ Gemini 1.5 Pro       │ Longest context     │
│ Simple      │ Groq Llama3-8B       │ Fast & cheap        │
│ Local       │ Ollama Llama3        │ Offline capable     │
└─────────────┴──────────────────────┴─────────────────────┘
```

### 📚 RAG Knowledge Base
- Upload PDF, DOCX, PPTX, TXT, Markdown, CSV
- Smart chunking with recursive splitting
- Vector embeddings (OpenAI or local)
- Semantic search via Qdrant
- Real-time retrieval during meetings

### 📊 Analytics & Insights
- Speaking time per participant
- Sentiment analysis
- Keyword frequency
- Productivity scoring
- Action item completion rates
- Weekly trends & reports

### 🔒 Security
- JWT-based authentication
- Bcrypt password hashing
- Role-based access control (RBAC)
- Audit logging
- Encrypted API keys
- Rate limiting

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- PostgreSQL 16+
- Redis 7+
- Docker & Docker Compose (optional)

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/meetingmind-ai.git
cd meetingmind-ai

# Install frontend dependencies
cd apps/web
npm install --legacy-peer-deps

# Install backend dependencies
cd ../../backend
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your API keys and database credentials
```

### 3. Start Development Servers

```bash
# Terminal 1: Backend
cd backend
uvicorn app.main:app --reload --port 8000

# Terminal 2: Frontend
cd apps/web
npm run dev

# Terminal 3: Redis (required for backend)
redis-server
```

### 4. Open the App

Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
meetingmind-ai/
├── apps/
│   ├── web/                       # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/               # App router pages
│   │   │   │   ├── page.tsx       # Landing page
│   │   │   │   ├── layout.tsx     # Root layout
│   │   │   │   ├── dashboard/     # Dashboard page
│   │   │   │   ├── meetings/      # Meetings page
│   │   │   │   ├── assistant/     # AI Assistant chat
│   │   │   │   ├── agents/        # AI Agents page
│   │   │   │   ├── knowledge-base/# Document management
│   │   │   │   ├── analytics/     # Analytics & insights
│   │   │   │   ├── history/       # Meeting history
│   │   │   │   ├── exports/       # Export & integrations
│   │   │   │   └── settings/      # Settings & config
│   │   │   ├── components/
│   │   │   │   ├── ui/            # UI components
│   │   │   │   ├── layout/        # Layout components
│   │   │   │   └── .../
│   │   │   ├── stores/            # Zustand state stores
│   │   │   ├── hooks/             # Custom React hooks
│   │   │   ├── lib/               # Utilities & API client
│   │   │   └── types/             # TypeScript types
│   │   └── tailwind.config.ts
│   └── desktop/                   # Electron desktop wrapper
│       ├── electron/
│       │   ├── main.js            # Main process
│       │   └── preload.js         # Preload script
│       └── package.json
├── backend/                       # FastAPI backend
│   ├── app/
│   │   ├── main.py                # App entry point
│   │   ├── config.py              # Settings (pydantic)
│   │   ├── api/
│   │   │   ├── routes/            # API endpoints
│   │   │   └── websocket/         # WebSocket handlers
│   │   ├── ai/
│   │   │   ├── router.py          # Smart AI routing
│   │   │   ├── providers/         # LLM providers
│   │   │   ├── speech/            # Speech pipeline
│   │   │   └── ocr/               # OCR pipeline
│   │   ├── rag/                   # RAG system
│   │   ├── agents/                # 9 AI agents
│   │   ├── auth/                  # JWT auth
│   │   ├── models/                # SQLAlchemy models
│   │   └── db/                    # Database setup
│   ├── requirements.txt
│   └── pyproject.toml
├── docker-compose.yml             # Multi-service setup
├── Dockerfile                     # Multi-stage build
├── .env.example                   # Environment template
└── README.md
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/login` | Login with email/password |
| POST | `/api/v1/auth/register` | Register new user |
| GET | `/api/v1/auth/me` | Get current user |
| POST | `/api/v1/auth/refresh` | Refresh JWT token |

### Meetings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/meetings/` | List meetings |
| POST | `/api/v1/meetings/` | Create meeting |
| GET | `/api/v1/meetings/{id}` | Get meeting details |
| PATCH | `/api/v1/meetings/{id}` | Update meeting |
| DELETE | `/api/v1/meetings/{id}` | Delete meeting |
| GET | `/api/v1/meetings/{id}/transcript` | Get transcript |
| GET | `/api/v1/meetings/{id}/summary` | Get AI summary |

### Agents
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/agents/` | List all agents |
| GET | `/api/v1/agents/{type}` | Get agent details |
| POST | `/api/v1/agents/chat` | Chat with agent |
| POST | `/api/v1/agents/{type}/plan` | Agent planning |

### Documents
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/documents/` | List documents |
| POST | `/api/v1/documents/upload` | Upload document |
| POST | `/api/v1/documents/search` | Semantic search |
| DELETE | `/api/v1/documents/{id}` | Delete document |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/analytics/overview` | Analytics overview |
| GET | `/api/v1/analytics/weekly` | Weekly analytics |
| GET | `/api/v1/analytics/meetings` | Meeting analytics |

### WebSocket
| Endpoint | Purpose |
|----------|---------|
| `/ws/transcribe` | Live transcription |
| `/ws/agent` | Streaming agent responses |
| `/ws/meeting/{id}` | Meeting state updates |

---

## 🤖 AI Architecture

### AI Router — Smart Model Selection

```python
routes = {
    Chat:            Groq Llama3-70B (fastest latency)
    Summarization:   Claude 3.5 Sonnet (best understanding)
    Code Generation: Claude 3.5 Sonnet / GPT-4o
    Research:        Gemini 1.5 Pro (1M context window)
    Simple Tasks:    Groq Llama3-8B (fast/cheap)
    Local/Offline:   Ollama (no API key needed)
}
```

### Speech Pipeline
```
Audio In → VAD Detection → Noise Suppression → Whisper ASR → Diarization → Text
```

### RAG Pipeline
```
Document → Chunking → Embedding → Qdrant Storage
User Query → Embedding → Vector Search → Context → LLM Response
```

### Agent Architecture
Every agent has:
- **Memory** — Short-term (session) + Long-term (persistent)
- **Tools** — Specialized functions per agent
- **Reasoning** — Step-by-step chain-of-thought
- **Planning** — Multi-step task decomposition
- **Streaming** — Real-time token-by-token responses

---

## 🐳 Deployment

### Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Manual Production Deployment

```bash
# Build frontend
cd apps/web
npm run build

# Start backend (with gunicorn for production)
cd backend
gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app

# Or with systemd / supervisor for process management
```

### Environment Variables for Production

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `REDIS_URL` | Redis connection string | ✅ |
| `QDRANT_HOST` | Qdrant vector DB host | ✅ |
| `JWT_SECRET` | JWT signing secret | ✅ |
| `OPENAI_API_KEY` | OpenAI API key | At least one AI provider key required |
| `ANTHROPIC_API_KEY` | Anthropic API key | |

---

## 📦 Packages

| Package | Description |
|---------|-------------|
| `@meetingmind/ui` | Shared UI components |
| `@meetingmind/hooks` | Shared React hooks |
| `@meetingmind/shared` | Shared TypeScript types |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/), [FastAPI](https://fastapi.tiangolo.com/), and [TailwindCSS](https://tailwindcss.com/)
- AI models by [OpenAI](https://openai.com/), [Anthropic](https://anthropic.com/), [Google](https://ai.google.dev/), [Groq](https://groq.com/), and the [Ollama](https://ollama.ai/) community
- Vector search powered by [Qdrant](https://qdrant.tech/)

---

<p align="center">
  <strong>MeetingMind AI</strong> — Your Meeting Superpower 🚀
</p>
