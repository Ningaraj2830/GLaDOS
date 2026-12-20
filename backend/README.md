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
