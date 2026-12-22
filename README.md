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

## 2. Development Status

GLaDOS is being developed in milestones. Milestones 1-3 are complete.

| Milestone | Status | Summary |
|-----------|--------|---------|
| Milestone 1: Backend Foundation + Personal Knowledge Base | Complete | FastAPI backend, SQLite, PKB models/CRUD, `/api/v1/` endpoints |
| Milestone 2: Opportunity Intelligence Engine | Complete | Opportunity models, CRUD, search/filter/pagination, discovery providers, deterministic matching, AI interface |
| Milestone 3: Frontend Foundation & Intelligence Dashboard | Complete | React + Vite SPA, dashboard, profile management, opportunities, recommendations, skill gaps, settings |

See `docs/DEVELOPMENT_STATUS.md` for implementation details.

---

## 3. Getting Started

### 3.1 Backend
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

### 3.2 Frontend
```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

- **Backend API:** http://127.0.0.1:8000
- **Frontend Dashboard:** http://127.0.0.1:5173
- **API Documentation:** http://127.0.0.1:8000/docs

---

## 4. The Problem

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

## 5. Core Features

### 5.1 Personal Knowledge Base
A centralized repository containing the user's professional identity: Personal info, Education, Skills, Projects, Experience, Achievements, Certifications, and Preferences. Reusable across all modules.

### 5.2 Opportunity Discovery Engine
Discover and organize opportunities across categories: Internships, Jobs, Courses, Certifications, Scholarships, Hackathons, Fellowships, Research, and Student Programs. Features include multi-source discovery, deduplication, and search/filtering.

### 5.3 AI Matching and Eligibility Engine
Evaluate opportunities against the user's profile. Analyzes skills, education, academic requirements, and preferences. Returns compatibility scores, eligibility status, and explainable recommendations.

### 5.4 Resume and Application Personalization
(Planned) Generate opportunity-specific resumes and cover letters using verified profile information. ATS-conscious formatting and PDF/DOCX export.

### 5.5 Browser Automation Extension
(Planned) A Chrome extension to assist with application forms: field detection, profile-to-form mapping, and AI-assisted answers. Final submission remains under explicit user control.

---

## 6. System Architecture

GLaDOS follows a modular, local-first architecture.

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

---

## 7. Technology Stack

| Component | Technology | Status |
|---|---|---|
| Backend | Python 3.11+ / FastAPI | Implemented |
| ORM | SQLAlchemy 2.0 / Pydantic v2 | Implemented |
| Database | SQLite | Implemented |
| Frontend | React 18 / Vite 5 | Implemented |
| Browser Extension | JavaScript (Manifest V3) | Planned |
| AI Integration | Provider-independent Layer | Interface Ready |
| Testing | Pytest | Implemented |

---

## 8. License

All rights reserved by the copyright holder. Licensing terms TBD.

---

<p align="center">
  <strong>GLaDOS</strong>
  <br>
  Guided Listings & Digital Opportunity System
  <br><br>
  <em>Discover opportunities. Make intelligent decisions. Move forward.</em>
</p>
