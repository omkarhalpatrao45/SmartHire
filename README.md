# SmartHire — AI-Powered Resume Screener & Ranker

> **HireSmart** is an intelligent, agentic-based resume screening and ranking platform built to streamline HR recruitment workflows. Upload resumes, define job descriptions, and let AI rank candidates with detailed reasoning, score breakdowns, and actionable recommendations.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [API Reference](#api-reference)
- [Usage Guide](#usage-guide)
- [Environment Variables](#environment-variables)
- [Roadmap](#roadmap)
- [Team](#team)

---

## Overview

SmartHire helps HR teams and hiring managers make data-driven decisions by:

- **Parsing resumes** from PDF and DOCX formats
- **Creating structured job descriptions** for experienced and fresher roles
- **Ranking candidates** using AI-driven scoring across multiple dimensions
- **Generating reports** with score distributions and recommendation summaries
- **Exporting results** to CSV or JSON for downstream processing

The platform supports two distinct hiring modes:
- **Experienced** — evaluates professional experience, projects, certifications, and education
- **Fresher** — focuses on academic projects, internships, and foundational skills

---

## Features

| Feature | Description |
|---------|-------------|
| 📄 **Resume Upload** | Single or batch upload of PDF/DOCX resumes |
| 📝 **Job Management** | Create and manage job descriptions with role type classification |
| 🤖 **AI Ranking** | Automated candidate ranking with scores, skill match %, and recommendations |
| 📊 **Score Breakdown** | Granular scoring across experience, projects, certifications, and education |
| 🧠 **AI Reasoning** | Explainable insights: why ranked, strengths, gaps, and risks |
| 📈 **Reports & Analytics** | Visual dashboards with score distribution and hiring funnel metrics |
| 📤 **Export Data** | Download ranked results as CSV or JSON |
| 🎨 **Responsive UI** | Clean, modern React interface with sidebar navigation |

---

## Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Python 3.11+** | Core runtime |
| **FastAPI** | High-performance async web framework |
| **Pydantic** | Data validation and serialization |
| **PyPDF2** | PDF text extraction |
| **python-docx** | DOCX text extraction |
| **Uvicorn** | ASGI server |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI library |
| **TypeScript** | Type-safe development |
| **Vite** | Build tool and dev server |
| **Tailwind CSS** | Utility-first styling (via `index.css`) |
| **ESLint** | Code linting |

---

## Architecture

```
┌─────────────────┐      HTTP/REST       ┌─────────────────┐
│                 │ ◄──────────────────► │                 │
│   React SPA     │   (CORS enabled)     │   FastAPI       │
│   (Vite)        │                      │   Backend       │
│                 │                      │                 │
│  - Dashboard    │                      │  - Upload API   │
│  - Results      │                      │  - Job API      │
│  - Reports      │                      │  - Ranking API  │
│  - Candidate    │                      │  - Export API   │
│    Detail       │                      │                 │
└─────────────────┘                      └────────┬────────┘
                                                  │
                                         ┌────────┴────────┐
                                         │  In-Memory      │
                                         │  Stores         │
                                         │  (_uploads,     │
                                         │   _jobs,        │
                                         │   _results)     │
                                         └─────────────────┘
```

> **Note:** The current implementation uses in-memory storage for simplicity. For production, integrate a database (PostgreSQL, MongoDB) and a persistent file store (S3, MinIO).

---

## Project Structure

```
SmartHire/
├── Backend/
│   ├── main.py           # FastAPI app, routes, lifespan management
│   ├── models.py         # Pydantic data models (Candidate, Job, Report, etc.)
│   ├── services.py       # Resume parsing & AI ranking logic
│   ├── requirements.txt  # Python dependencies
│   └── readme.md         # Backend folder note
├── Frontend/
│   ├── src/
│   │   ├── App.tsx               # Root component with routing state
│   │   ├── main.tsx              # Entry point
│   │   ├── index.css             # Global styles (Tailwind)
│   │   ├── components/
│   │   │   ├── Header.tsx        # Top navigation bar
│   │   │   ├── Layout.tsx        # Page shell with sidebar
│   │   │   └── Sidebar.tsx       # Navigation sidebar
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx     # Upload & job creation
│   │   │   ├── Results.tsx       # Ranked candidate list
│   │   │   ├── CandidateDetail.tsx # Individual candidate view
│   │   │   └── Reports.tsx       # Analytics & summaries
│   │   └── data/
│   │       └── mockData.ts       # Frontend mock data
│   ├── package.json      # Node dependencies
│   ├── vite.config.ts    # Vite configuration
│   ├── tsconfig.json     # TypeScript configuration
│   └── index.html        # HTML entry point
└── README.md             # This file
```

---

## Getting Started

### Prerequisites

- **Python** 3.11 or higher
- **Node.js** 18 or higher
- **npm** or **yarn**

### Backend Setup

1. Navigate to the Backend directory:
   ```bash
   cd Backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the development server:
   ```bash
   python main.py
   ```
   The API will be available at `http://localhost:8000`.

5. Interactive API docs (Swagger UI) are available at:
   - Swagger UI: `http://localhost:8000/docs`
   - ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to the Frontend directory:
   ```bash
   cd Frontend
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or `5174` if port is busy).

3. Build for production:
   ```bash
   npm run build
   ```

---

## API Reference

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Check API health status |

### Uploads
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/upload` | Upload a single resume (PDF/DOCX) |
| `POST` | `/upload/batch` | Upload multiple resumes |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/jobs` | Create a new job description |

### Ranking
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/rank/{job_id}` | Run AI ranking for a job with selected resumes |
| `GET` | `/results/{job_id}` | Get ranking results |
| `GET` | `/candidates/{job_id}/{candidate_id}` | Get candidate details |

### Reports & Export
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/reports/{job_id}` | Get report summary with analytics |
| `GET` | `/export/csv/{job_id}` | Export results as CSV |
| `GET` | `/export/json/{job_id}` | Export results as JSON |

---

## Usage Guide

### 1. Upload Resumes
- Go to the **Dashboard** page.
- Select the role type: **Experienced** or **Fresher**.
- Upload one or more resumes (PDF or DOCX).

### 2. Create a Job
- Fill in the job title and description.
- The role type is inherited from your dashboard selection.

### 3. Run Ranking
- Select the uploaded resumes you want to evaluate.
- Click **Rank Candidates** to trigger AI analysis.

### 4. Review Results
- Navigate to the **Results** page to see ranked candidates.
- Click on any candidate to view detailed AI reasoning, score breakdown, and timeline.

### 5. Generate Reports
- Go to the **Reports** page for aggregate analytics.
- View score distribution, shortlist/hold/reject counts, and average scores.

### 6. Export Data
- Use the export buttons to download results in CSV or JSON format.

---

## Environment Variables

Currently, the application runs with sensible defaults. For production deployment, consider setting:

| Variable | Default | Description |
|----------|---------|-------------|
| `BACKEND_HOST` | `0.0.0.0` | Backend bind address |
| `BACKEND_PORT` | `8000` | Backend port |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin |
| `UPLOAD_DIR` | `./uploads` | Directory for temporary file storage |

> **Note:** The backend currently allows CORS from `http://localhost:5173` and `http://localhost:5174` for local development.

---

## Roadmap

- [ ] **Real AI Integration** — Replace mock ranking with LLM-based analysis (OpenAI, Claude, or local models)
- [ ] **Persistent Storage** — Migrate from in-memory stores to PostgreSQL / MongoDB
- [ ] **Authentication** — Add user accounts and role-based access control
- [ ] **Advanced Filtering** — Filter candidates by skills, experience, score range
- [ ] **Email Notifications** — Send automated emails to shortlisted candidates
- [ ] **Resume Parsing Improvements** — Enhance extraction accuracy with specialized libraries
- [ ] **Docker Support** — Containerize backend and frontend for easy deployment
- [ ] **Testing** — Add unit and integration tests (pytest, Vitest)

---

## Team



---

## License

This project is developed for academic/educational purposes. 

---

> **Tip:** For local development, start the backend first, then the frontend. Ensure both servers are running simultaneously for full functionality.

