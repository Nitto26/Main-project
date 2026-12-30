# Smart Student Career Development and Placement Platform

Shared project foundation using **React (Vite)**, **Django + Django REST Framework**, **Supabase PostgreSQL**, and **JWT** authentication.

---

## Start Here

### 1. Software & Versions
| Tool / Stack | Version | Notes |
|---|---|---|
| Python | 3.12+ (tested on `3.13.14`) | Backend runtime |
| Node.js & npm | Node 20+ (tested on `v24.17.0` / npm `11.13.0`) | Frontend runtime |
| Django | `5.2.20` | Backend web framework (`config` project) |
| Django REST Framework | `3.18.3` | REST APIs |
| SimpleJWT | `5.5.1` | JWT authentication |
| React + Vite | React 19 + Vite 8 | Frontend SPA |
| Database (Dev/Prod) | Supabase PostgreSQL (Session pooler, port `5432`, SSL required) | Parsed via `dj-database-url==3.2.0` |
| Database (Tests) | Local SQLite | Used automatically by `manage.py test` |

### 2. Clone & Switch Branch
```powershell
git clone <repository-url>
cd Main-project
git checkout <your-branch>
```
Active branches: `main`, `module-1-admission`, `module-2-career`, `module-3-interview`, `module-4-placement`.

### 3. Virtual Environment & Dependencies
From the repository root:

```powershell
# Backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Frontend
cd frontend
npm install
cd ..
```

### 4. Environment Variables (`.env`)
Copy `.env.example` to `.env` (never commit `.env` or real secrets):

```powershell
Copy-Item .env.example .env
```

| Variable | Where to get it / What to set | Example (placeholder only) |
|---|---|---|
| `DJANGO_SECRET_KEY` | Generate a random string locally (e.g., `python -c "import secrets; print(secrets.token_urlsafe(50))"`) | `change-me-to-random-secret` |
| `DJANGO_DEBUG` | Set `True` for local development, `False` in production | `True` |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated hostnames allowed by Django | `localhost,127.0.0.1` |
| `DATABASE_URL` | Supabase Dashboard → **Connect** → **Session pooler** (port `5432`). SSL is required automatically. | `postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated frontend origins allowed to call the API | `http://localhost:5173,http://127.0.0.1:5173` |
| `VITE_API_BASE_URL` | Backend API base URL used by the React app | `http://localhost:8000/api` |

### 5. Migrate & Run
Always inspect migration state before applying migrations to Supabase:

```powershell
cd backend
..\venv\Scripts\python.exe manage.py showmigrations
..\venv\Scripts\python.exe manage.py migrate --plan
..\venv\Scripts\python.exe manage.py migrate
..\venv\Scripts\python.exe manage.py createsuperuser
..\venv\Scripts\python.exe manage.py runserver
```

In a second terminal, start the frontend:

```powershell
cd frontend
npm run dev
```
- Backend API: `http://localhost:8000/api/`
- Frontend App: `http://localhost:5173/`

### 6. Test
Automated tests run on a **local SQLite** database (never on Supabase):

```powershell
cd backend
..\venv\Scripts\python.exe manage.py test
```

### 7. Git Workflow
1. Work only on your assigned module branch (`module-1-admission`, `module-2-career`, `module-3-interview`, or `module-4-placement`).
2. Keep `main` updated by merging `main` into your branch (`git merge main`).
3. Write only to your module's own tables and link student records via `student_id`.
4. Never commit `.env`, `venv/`, `node_modules/`, or real credentials.
5. Merge into `main` through a reviewed Pull Request when a phase is complete.

---

## Project Structure

```text
├── backend/                # Django project ("config")
│   ├── accounts/           # Shared User, roles, StudentProfile, JWT auth APIs
│   ├── admissions/         # Module 1: Admission & Academic Records
│   ├── career/             # Module 2: Career Analytics & Resume
│   ├── interviews/         # Module 3: AI Mock Interview
│   └── placement/          # Module 4: Portfolio & Placement
├── frontend/               # React (Vite) application
├── docs/
│   └── shared/             # handover.md, database.md, api.md, rules.md
├── .env.example            # Variable names only (copy to .env)
├── .gitignore
├── requirements.txt        # Pinned Python dependencies
└── README.md
```

---

## Shared Documentation
- [Handover](docs/shared/handover.md)
- [Shared Database Design](docs/shared/database.md)
- [Shared API Spec](docs/shared/api.md)
- [Development Rules](docs/shared/rules.md)
