# GLaDOS Backend

Production-quality, local-first Personal AI Opportunity and Application Agent backend.

## Tech Stack
- **Python**: 3.11+
- **Framework**: FastAPI
- **Database**: SQLite
- **ORM**: SQLAlchemy 2.0
- **Validation**: Pydantic v2

## Getting Started

### Prerequisites
- Python 3.11 or higher
- PowerShell (Windows 11)

### Installation
1. Create a virtual environment:
   ```powershell
   python -m venv venv
   ```
2. Activate the virtual environment:
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
4. Configure environment:
   ```powershell
   copy .env.example .env
   ```

### Running the Application
```powershell
uvicorn app.main:app --reload
```
The API will be available at http://127.0.0.1:8000
Interactive API documentation: http://127.0.0.1:8000/docs

### Running Tests
```powershell
pytest
```

## Architecture

### Layers
`main.py` → `api/v1/api.py` → endpoints → CRUD/services → models → SQLAlchemy → SQLite

### Modules
- `app/core/` — configuration, logging, exception handling
- `app/db/` — database session, engine, base model
- `app/models/` — SQLAlchemy ORM models (`pkb.py`, `opportunity.py`)
- `app/schemas/` — Pydantic request/response schemas
- `app/crud/` — database CRUD operations
- `app/api/v1/endpoints/` — FastAPI route handlers
- `app/discovery/` — modular opportunity discovery providers
- `app/matching/` — deterministic profile-to-opportunity matching
- `app/ai/` — provider-independent AI service interface

### Database Schema
- `profiles` — Personal information
- `educations`, `skills`, `projects`, `experiences`, `achievements`, `certifications`, `preferences` — PKB components
- `opportunities` — Opportunity listings
- `opportunity_skills` — Required/preferred skills linked to opportunities

### API Endpoints (versioned under `/api/v1/`)
- `GET /health` — Health check
- `GET/POST/PUT/DELETE /profiles/` — Profile CRUD
- `GET/POST/PUT/DELETE /educations/` — Education CRUD
- `GET/POST/PUT/DELETE /skills/` — Skills CRUD
- `GET/POST/PUT/DELETE /projects/` — Project CRUD
- `GET/POST/PUT/DELETE /experiences/` — Experience CRUD
- `GET/POST/PUT/DELETE /achievements/` — Achievement CRUD
- `GET/POST/PUT/DELETE /certifications/` — Certification CRUD
- `GET/POST/PUT/DELETE /preferences/` — Preference CRUD
- `GET/POST/PUT/DELETE /opportunities/` — Opportunity CRUD
- `GET /opportunities/search?q=` — Search opportunities
- `POST /opportunities/discover` — Discover from providers
- `GET /opportunities/matches/{profile_id}` — Match all opportunities
- `GET /opportunities/{id}/match/{profile_id}` — Match single opportunity
