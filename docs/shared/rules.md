# Shared Development Rules

## 1. Architecture & Data Boundaries

- **Single Repo, Modular Apps**: One Django project (`backend/config`) and one React frontend (`frontend/`).
- **Table Ownership**: Each module app (`admissions`, `career`, `interviews`, `placement`) writes **only to its own tables** and links student records via `student_id`.
- **Cross-Module Access**: Access another module's data through service functions or APIs—never by directly writing to another module's models/tables or duplicating data.
- **Status Separation**: Keep separate statuses for admission, documents, applications, interviews, and placement.
- **AI Separation & Fallback**: Keep AI-generated outputs separate from verified official records. The platform must remain functional when AI services are unavailable.

## 2. Security & Secrets

- **Never commit real passwords, secrets, or API keys** into any file.
- Store all sensitive configuration in `.env` (which is gitignored). Keep `.env.example` updated with variable names only.
- **Role-Based Access**: Enforce role permissions on all endpoints; recruiters see only permitted student data.
- Public registration (`/api/auth/register/`) creates `student` accounts only.

## 3. Git & Migration Discipline

- Branches: `main`, `module-1-admission`, `module-2-career`, `module-3-interview`, `module-4-placement`.
- Merge into `main` only through a reviewed pull request when a phase is finished.
- Never edit or delete already-applied migrations on `main`. Always generate clean migrations within your own app.

## 4. Open Decisions (`TODO` — Do Not Assume)

The following items from [handover.md](file:///d:/repo/Main-project/docs/shared/handover.md) are intentionally undecided and must be agreed upon by the team before implementation:

- `TODO`: Final project title.
- `TODO`: Merit list and printing scope/details.
- `TODO`: Excel import for academic records.
- `TODO`: FlameUp Score formula and category weights.
- `TODO`: Whether student activities require admin verification.
- `TODO`: Resume templates selection and layout.
- `TODO`: LLM provider selection (Module 3 / AI features).
- `TODO`: Embedding model and vector database selection (e.g., ChromaDB).
- `TODO`: Future voice support for mock interviews.
- `TODO`: Job eligibility calculation rules.
- `TODO`: Recruiter registration and admin approval workflow.
- `TODO`: Portfolio privacy defaults and visibility controls.
- `TODO`: Complete database schema and API specifications for Modules 1–4.
- `TODO`: Production deployment environment.
- `TODO`: Multi-role assignment support for administrative users.
