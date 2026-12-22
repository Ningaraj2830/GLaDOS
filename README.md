# GLaDOS

Guided Listings & Digital Opportunity System — a personal AI system for opportunity discovery, evaluation, and application.

## Development Status

| Milestone | Status | Summary |
|-----------|--------|---------|
| Milestone 1: Backend Foundation + Personal Knowledge Base | Complete | FastAPI backend, SQLite, PKB models/CRUD, `/api/v1/` endpoints |
| Milestone 2: Opportunity Intelligence Engine | Complete | Opportunity models, CRUD, search/filter/pagination, discovery providers, deterministic matching, AI interface |
| Milestone 3: Frontend Foundation & Intelligence Dashboard | Complete | React + Vite SPA, dashboard, profile management, opportunities, recommendations, skill gaps, settings |

See `docs/DEVELOPMENT_STATUS.md` for full details.

## Core Architecture

- **Frontend**: React, Vite, TypeScript/JavaScript (implemented)
- **Backend**: Python, FastAPI, SQLAlchemy 2.x, Pydantic (implemented)
- **Database**: SQLite (implemented)
- **Browser Extension**: Chrome Manifest V3 (planned)
- **AI**: Provider-independent LLM integration, profile-aware generation (interface prepared, no external calls yet)

## Technical Requirements

- Local-first storage and privacy
- Windows 11 compatibility (Intel i5/limited RAM)
- Provider-independent LLM integration
- No CAPTCHA bypass or anti-bot mechanism violations

## Project Structure

- `/backend` — Python FastAPI application
- `/frontend` — React + Vite application
- `/extension` — Chrome extension source (planned)
- `/docs` — Project documentation and status tracking

## Getting Started

### Backend
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

### Frontend
```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

Backend API: http://127.0.0.1:8000
Frontend: http://127.0.0.1:5173
