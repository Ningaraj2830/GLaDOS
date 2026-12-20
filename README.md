# GLaDOS
### Guided Listings & Digital Opportunity System

<p align="center">
  <strong>Your Opportunities. Her Intelligence. Your Future.</strong>
</p>

<p align="center">
  An AI-powered personal opportunity discovery and application automation system.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active%20Development-orange?style=for-the-badge" alt="Project Status">
  <img src="https://img.shields.io/badge/Python-3.11%2B-blue?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">
  <img src="https://img.shields.io/badge/License-TBD-lightgrey?style=for-the-badge" alt="License">
</p>

---

## 1. Introduction

**GLaDOS (Guided Listings & Digital Opportunity System)** is a local-first, AI-powered personal opportunity discovery and application assistant.

It is designed to simplify the process of discovering opportunities, evaluating eligibility, preparing personalized applications, and managing application workflows.

Instead of manually searching across dozens of websites, repeatedly entering personal information, modifying resumes, and tracking application deadlines, GLaDOS aims to bring these activities together into one intelligent platform.

GLaDOS will understand a user's professional background, education, technical skills, projects, achievements, certifications, and career preferences.

Using this information, it will identify relevant opportunities, evaluate compatibility, generate tailored application materials, and assist with browser-based application form filling.

The ultimate goal is to transform repetitive application activities into an intelligent, organized, and efficient workflow.

**GLaDOS is not intended to be just another job-search platform. It is being developed as a personal AI opportunity and career intelligence system.**

---

## 2. The Problem

Students and job seekers frequently encounter several challenges when searching and applying for opportunities.

- Opportunities are scattered across multiple websites and platforms.
- Finding relevant internships and jobs requires repetitive manual searching.
- Eligibility requirements are often difficult to evaluate.
- The same personal information must be entered repeatedly.
- Resumes need to be customized for different positions.
- Application questions require time-consuming individual responses.
- Deadlines are easily missed.
- Application histories are difficult to manage.
- Relevant courses, scholarships, hackathons, and fellowships are often overlooked.

Existing tools generally address only individual parts of this process.

GLaDOS aims to connect these activities through one intelligent system.

---

## 3. Project Objectives

The primary objectives of GLaDOS are:

1. Centralize personal, educational, and professional information.
2. Discover opportunities from multiple legitimate sources.
3. Identify opportunities relevant to the user's qualifications.
4. Evaluate eligibility and skill compatibility.
5. Generate opportunity-specific resumes and cover letters.
6. Prepare personalized application question answers.
7. Automatically detect and fill supported application forms.
8. Track applications, deadlines, and responses.
9. Identify skill gaps and recommend relevant learning opportunities.
10. Operate locally with strong privacy controls and minimal resource consumption.

---

## 4. Core Features

The following describes the intended product functionality. Implementation status is indicated separately.

### 4.1 Personal Knowledge Base

A centralized repository containing the user's professional identity.

Information categories:

- Personal information.
- Educational qualifications.
- Programming languages.
- Technical skills.
- Projects and descriptions.
- Professional experience.
- Hackathon participation.
- Achievements.
- Certifications.
- Professional links.
- Career preferences.
- Supporting documents.
- Multiple resume versions.

The information will be reusable across all GLaDOS modules.

### 4.2 Opportunity Discovery Engine

Discover and organize opportunities across multiple categories.

Supported opportunity categories:

| Category | Description |
|---|---|
| Internships | Technical and non-technical internships |
| Jobs | Full-time and part-time employment |
| Courses | Online and offline learning opportunities |
| Certifications | Professional certification programs |
| Scholarships | Educational funding opportunities |
| Hackathons | Technical competitions and events |
| Fellowships | Academic and professional fellowships |
| Research | Research internships and programs |
| Student Programs | University and company initiatives |

Planned capabilities:

- Multi-source opportunity discovery.
- Opportunity categorization.
- Duplicate detection.
- Deadline extraction.
- Expired opportunity identification.
- Search and filtering.
- Bookmarking.
- Source verification.
- Opportunity history.

### 4.3 AI Matching and Eligibility Engine

Evaluate opportunities against the user's profile.

The engine will analyze:

- Required technical skills.
- Educational qualifications.
- Academic requirements.
- Graduation year.
- Experience requirements.
- Location preferences.
- Compensation preferences.
- Application deadlines.
- Other eligibility conditions.

Expected output:

- Compatibility score.
- Eligibility status.
- Matching qualifications.
- Missing skills.
- Potential disqualifying conditions.
- Application recommendation.
- Explanation for the recommendation.

Eligibility categories:

- Eligible.
- Potentially eligible.
- Ineligible.
- Insufficient information.

Hard eligibility requirements should be checked deterministically rather than relying entirely on AI-generated judgments.

### 4.4 Resume Personalization Engine

Generate opportunity-specific resumes using verified profile information.

Planned capabilities:

- Multiple resume templates.
- Job-description analysis.
- Relevant skill selection.
- Project prioritization.
- Experience highlighting.
- ATS-conscious formatting.
- Resume version management.
- PDF and DOCX export.

The system must preserve factual accuracy and must never invent qualifications, experience, achievements, or skills.

### 4.5 Application Intelligence Engine

Prepare application materials based on individual opportunity requirements.

Expected outputs:

- Personalized cover letters.
- Application question answers.
- Professional introductions.
- Project descriptions.
- Recruiter messages.
- Application emails.

The system should retrieve only the relevant information from the personal knowledge base.

### 4.6 Browser Automation Extension

A Chrome extension designed to assist with supported application forms.

Planned functionality:

- Detect application forms.
- Identify form fields.
- Understand field labels.
- Match fields against personal information.
- Generate suggestions for unfamiliar questions.
- Display answer confidence.
- Fill selected fields.
- Support document uploads where permitted.

Confidence levels:

| Level | Meaning |
|---|---|
| High | Directly verified information |
| Medium | AI-generated response grounded in verified information |
| Low | Missing or uncertain information |

Final application submission will remain under explicit user control.

### 4.7 Application Management

Centralized application tracking.

Planned application statuses:

- Saved.
- Preparing.
- Ready to Apply.
- Applied.
- Assessment.
- Interview.
- Shortlisted.
- Rejected.
- Accepted.
- Withdrawn.

Additional functionality:

- Application history.
- Deadline reminders.
- Organization details.
- Application notes.
- Interview schedules.
- Follow-up reminders.
- Duplicate application prevention.

### 4.8 Career Intelligence

Help users make better long-term career decisions.

Planned functionality:

- Skill-gap analysis.
- Career recommendations.
- Relevant course suggestions.
- Certification recommendations.
- Career progression insights.
- Opportunity trend analysis.
- Learning recommendations based on target roles.

---

## 5. System Architecture

GLaDOS follows a modular, local-first architecture.

The system is designed around three primary interfaces connected through a centralized backend.

```text
                    GLaDOS
          Guided Listings & Digital
               Opportunity System
                       |
          +------------+------------+
          |            |            |
          v            v            v
      Dashboard     AI Agent    Browser Extension
          |            |            |
          +------------+------------+
                       |
                       v
                FastAPI Backend
                       |
       +---------------+----------------+
       |               |                |
       v               v                v
 Personal          Opportunity      Application
 Knowledge Base    Intelligence     Intelligence
       |               |                |
       +---------------+----------------+
                       |
                       v
                 SQLite Database
                       |
                       v
              Optional AI Providers
```

### Architectural Principles

- Local-first operation.
- Modular service architecture.
- Separation of frontend and backend.
- Independent browser extension.
- Structured relational data.
- Provider-independent AI integration.
- Minimal external data transmission.
- Testable and maintainable components.
- Incremental feature development.

---

## 6. Technology Stack

The following is the intended technology stack. Technologies marked as planned will be introduced when their corresponding modules are implemented.

| Component | Technology | Purpose |
|---|---|---|
| Backend | Python | Core application logic |
| API Framework | FastAPI | Backend API |
| ORM | SQLAlchemy | Database operations |
| Validation | Pydantic | Data validation |
| Database | SQLite | Local data storage |
| Frontend | React | User interface |
| Frontend Tooling | Vite | Development and builds |
| Browser Extension | JavaScript | Browser integration |
| Extension Standard | Manifest V3 | Chrome extension architecture |
| AI Integration | LLM APIs | Reasoning and personalization |
| Document Processing | PyMuPDF | PDF extraction |
| Document Generation | python-docx | DOCX generation |
| Browser Automation | Playwright | Browser automation and testing |
| Testing | Pytest | Backend testing |
| Version Control | Git | Source control |

### AI Architecture

GLaDOS is intended to support multiple AI providers through a provider-independent integration layer.

The design should allow switching between supported providers without rewriting the core application.

The AI layer will handle:

- Opportunity analysis.
- Requirement extraction.
- Semantic matching.
- Resume personalization.
- Cover-letter generation.
- Application question answering.

The initial development prioritizes local processing and low resource consumption.

External AI services will only receive the minimum information necessary for an authorized operation.

---

## 7. Repository Structure

The planned repository structure is:

```text
GLaDOS/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── endpoints/
│   │   │
│   │   ├── core/
│   │   ├── crud/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   └── React application
│
├── extension/
│   ├── manifest.json
│   ├── background/
│   ├── content/
│   ├── popup/
│   └── services/
│
├── data/
│   ├── profiles/
│   ├── resumes/
│   └── applications/
│
├── docs/
│   ├── DEVELOPMENT_STATUS.md
│   └── architecture/
│
├── .env.example
├── .gitignore
├── CLAUDE.md
└── README.md
```

The frontend, extension, and additional modules will be introduced incrementally.

---

## 8. Current Development Status

**Current milestone: Milestone 1 — Backend Foundation and Personal Knowledge Base**

GLaDOS is under active development.

### Implemented

| Component | Status |
|---|---|
| GitHub repository | Completed |
| Development branch structure | Completed |
| Python backend foundation | Completed |
| FastAPI application | Completed |
| Environment-based configuration | Completed |
| SQLite database integration | Completed |
| SQLAlchemy models | Completed |
| Pydantic schemas | Completed |
| Versioned API structure | Completed |
| Profile management | Completed |
| Education management | Completed |
| Skills management | Completed |
| Project management | Completed |
| Experience management | Completed |
| Achievement management | Completed |
| Certification management | Completed |
| Career preferences management | Completed |
| SQLite foreign-key enforcement | Implemented |
| Automated backend tests | 13 passed in initial milestone verification |

### Not Yet Implemented

| Component | Status |
|---|---|
| Opportunity discovery | Planned |
| Opportunity source integrations | Planned |
| Opportunity database module | Planned |
| AI matching engine | Planned |
| Eligibility analysis | Planned |
| Resume personalization | Planned |
| Cover-letter generation | Planned |
| Application answer generation | Planned |
| React dashboard | Planned |
| Chrome extension | Planned |
| Browser autofill | Planned |
| Scheduled discovery | Planned |
| Notifications | Planned |
| Application tracking interface | Planned |
| AI provider integration | Planned |

**Note:** Completed indicates implementation and initial verification as recorded in the Milestone 1 development report. Future changes must be reflected in the development status documentation.

---

## 9. Development Roadmap

Development is divided into independent milestones to maintain code quality, testability, and architectural consistency.

### Milestone 1 — Backend Foundation and Personal Knowledge Base

Status: COMPLETED

- FastAPI backend.
- SQLite integration.
- SQLAlchemy models.
- Pydantic schemas.
- Profile CRUD.
- Education CRUD.
- Skills CRUD.
- Projects CRUD.
- Experience CRUD.
- Achievements CRUD.
- Certifications CRUD.
- Preferences CRUD.
- Initial automated testing.

### Milestone 2 — Opportunity Intelligence Engine

Status: PLANNED

- Opportunity database models.
- Opportunity CRUD.
- Opportunity categorization.
- Source integration architecture.
- Opportunity discovery.
- Duplicate detection.
- Deadline extraction.
- Expired listing detection.
- Search and filtering.
- Opportunity bookmarking.

### Milestone 3 — AI Matching and Eligibility Engine

Status: PLANNED

- Job-description analysis.
- Requirement extraction.
- Skill matching.
- Education matching.
- Eligibility verification.
- Explainable compatibility scores.
- Skill-gap identification.
- Application recommendations.

### Milestone 4 — Resume and Application Personalization

Status: PLANNED

- Resume parsing.
- Resume generation.
- Opportunity-specific resume customization.
- Cover-letter generation.
- Application question answering.
- Document export.
- Resume version management.

### Milestone 5 — React Command Center

Status: PLANNED

- Dashboard.
- Opportunity discovery interface.
- AI recommendations.
- Personal profile interface.
- Resume studio.
- Application tracking.
- Course and certification management.
- Settings and preferences.

### Milestone 6 — Browser Extension

Status: PLANNED

- Chrome Manifest V3.
- Application form detection.
- Field identification.
- Profile-to-form mapping.
- AI-assisted answers.
- Confidence indicators.
- Controlled autofill.
- Resume upload assistance.

### Milestone 7 — Autonomous Opportunity Agent

Status: PLANNED

- Scheduled opportunity discovery.
- Automatic opportunity evaluation.
- Deadline monitoring.
- Notifications.
- Duplicate prevention.
- Daily opportunity summaries.
- User-controlled automation.

### Milestone 8 — Integration, Security and Release

Status: PLANNED

- End-to-end integration.
- Security review.
- Performance optimization.
- Cross-browser compatibility assessment.
- Comprehensive testing.
- Installation and deployment documentation.
- Release preparation.

---

## 10. Installation and Setup

### Prerequisites

The initial backend development environment requires:

- Windows 10/11, Linux, or macOS.
- Python 3.11 or later.
- Git.
- PowerShell on Windows.
- A code editor such as Visual Studio Code.

Node.js and npm will be required when the frontend is introduced.

### 10.1 Clone the Repository

```bash
git clone https://github.com/Ningaraj2830/GLaDOS.git
cd GLaDOS
```

### 10.2 Select the Development Branch

The active development branch is `Project-0.1`.

```bash
git fetch origin
git switch --track origin/Project-0.1
```

If the local branch already exists:

```bash
git switch Project-0.1
```

### 10.3 Create a Python Virtual Environment

Navigate to the backend:

```powershell
cd backend
```

Create a virtual environment:

```powershell
python -m venv venv
```

Activate it:

```powershell
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, use the following for the current terminal session:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

### 10.4 Install Dependencies

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 10.5 Configure Environment Variables

Create a local environment file:

```powershell
Copy-Item .env.example .env
```

Review the configuration and update values if required.

Never commit `.env` or private API credentials.

### 10.6 Start the Backend

From the `backend` directory:

```powershell
uvicorn app.main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

### 10.7 Access API Documentation

FastAPI automatically provides interactive API documentation.

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

ReDoc:

```text
http://127.0.0.1:8000/redoc
```

Health endpoint:

```text
http://127.0.0.1:8000/health
```

---

## 11. Running Tests

GLaDOS uses Pytest for backend testing.

Run tests from the `backend` directory:

```powershell
python -m pytest -v
```

For a concise test report:

```powershell
python -m pytest -q
```

The test suite uses an isolated test database to avoid modifying development data.

Before submitting a development milestone, ensure that all relevant tests pass.

---

## 12. API Overview

The backend uses versioned API routes.

Base API prefix:

```text
/api/v1/
```

Currently implemented resource groups:

| Resource | Functionality |
|---|---|
| Profiles | Personal profile management |
| Educations | Educational qualifications |
| Skills | Technical and professional skills |
| Projects | Project information |
| Experiences | Professional experience |
| Achievements | Achievements and competitions |
| Certifications | Certification records |
| Preferences | Career preferences |

The API supports appropriate CRUD operations for these resources.

Common HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Create information |
| PUT | Update information |
| DELETE | Delete information |

Consult the running Swagger documentation for exact endpoint paths, request schemas, and response formats.

---

## 13. Privacy and Security

Privacy is a fundamental design principle of GLaDOS.

The application is intended to operate locally, keeping personal information under the user's control.

Security requirements include:

- Local-first data storage.
- Environment-based configuration.
- No hardcoded API credentials.
- Input validation.
- Database integrity.
- Restricted CORS configuration.
- Safe file handling.
- Minimal external data transmission.
- Explicit authorization for AI processing.
- Restricted browser extension permissions.
- Secure logging practices.

Personal profile information must not be transmitted to external services without authorization.

AI-generated information must remain distinguishable from verified user information.

GLaDOS must never fabricate qualifications, professional experience, certifications, or achievements.

Browser automation must respect website terms, access restrictions, and user authorization.

The initial development version is intended for local personal use and should not be exposed directly to public networks without an appropriate authentication and security layer.

---

## 14. AI Provider Architecture

GLaDOS is designed to support multiple AI providers rather than depending on a single model or API.

The planned provider abstraction will allow different models to handle different tasks.

Examples:

- Opportunity requirement extraction.
- Resume personalization.
- Application question answering.
- Skill-gap analysis.
- Semantic matching.
- Career recommendations.

The system will prioritize:

1. Accuracy.
2. Structured responses.
3. Low inference costs.
4. Context efficiency.
5. Privacy.
6. Provider flexibility.

Free API availability and quotas may vary by provider. GLaDOS should handle rate limits, unavailable providers, and temporary failures gracefully.

The core application must continue to support non-AI functionality when external AI services are unavailable.

---

## 15. Development Guidelines

To maintain long-term code quality, development must follow these principles.

### Code Quality

- Maintain modular architecture.
- Follow Python and JavaScript best practices.
- Use clear naming conventions.
- Avoid unnecessary abstractions.
- Keep business logic separate from API routes.
- Validate all external input.
- Write reusable components.
- Document important architectural decisions.

### Testing

- Write tests for new functionality.
- Test error conditions.
- Verify database persistence.
- Test API contracts.
- Avoid relying exclusively on manual testing.

### Git Workflow

The repository uses milestone-based development.

Main branch:

```text
main
```

Development branch:

```text
Project-0.1
```

Recommended workflow:

1. Develop on the development branch.
2. Test completed functionality.
3. Review the Git diff.
4. Commit verified changes.
5. Push the development branch.
6. Merge completed milestones into main.

Never force-push or overwrite remote changes without reviewing them.

Never commit credentials, local databases, virtual environments, or private documents.

### Development Status

Maintain:

```text
docs/DEVELOPMENT_STATUS.md
```

This file should record:

- Completed milestones.
- In-progress functionality.
- Pending tasks.
- Known issues.
- Architectural decisions.
- Test results.
- Next development priorities.

---

## 16. Future Vision

GLaDOS aims to evolve into a complete personal AI opportunity management system.

The long-term vision includes:

- Intelligent opportunity discovery.
- Personalized career recommendations.
- Autonomous opportunity monitoring.
- Context-aware application preparation.
- Intelligent browser automation.
- Resume optimization.
- Application tracking.
- Interview preparation.
- Learning-path recommendations.
- Career progression intelligence.

The platform is being designed so that its core intelligence remains independent of the user interface.

This will allow future support for additional interfaces, integrations, and deployment options without fundamentally changing the core application.

---

## 17. Project Information

**Project Name:** GLaDOS

**Full Form:** Guided Listings & Digital Opportunity System

**Category:** Artificial Intelligence / Career Technology / Automation

**Development Approach:** Local-first, modular architecture

**Current Stage:** Active Development

**Repository:** https://github.com/Ningaraj2830/GLaDOS

**Primary Development Language:** Python

**Frontend:** React (planned)

**Backend:** FastAPI

**Database:** SQLite

**Browser Integration:** Chrome Extension (planned)

---

## 18. License

The project's licensing terms have not yet been finalized.

Until a license is added to the repository, all rights are reserved by the copyright holder. Do not assume that the project is available for unrestricted redistribution or commercial use.

---

## 19. Acknowledgements

GLaDOS is being developed with a focus on practical AI engineering, automation, software architecture, and intelligent personal productivity.

The project aims to explore how AI agents can reduce repetitive work while helping students and professionals make better career decisions.

---

<p align="center">
  <strong>GLaDOS</strong>
  <br>
  Guided Listings & Digital Opportunity System
  <br><br>
  <em>Discover opportunities. Make intelligent decisions. Move forward.</em>
</p>
