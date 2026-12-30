# Smart Student Career Development and Placement Platform

Shared project foundation using **React (Vite)**, **Django + Django REST Framework**, **PostgreSQL**, and **JWT** authentication.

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
│   ├── shared/             # handover.md, database.md, api.md, rules.md
│   └── module-1..4/        # phase-1.md and progress.md per module
├── .env.example            # Environment variable names (copy to .env)
├── .gitignore
├── requirements.txt        # Pinned Python dependencies
└── README.md
```

---

## Windows Setup Guide (PowerShell)

### Prerequisites
- **Python 3.12+** (tested on 3.13)
- **Node.js 20+** and **npm**
- **Supabase PostgreSQL** project (using the **Session pooler** connection string on port `5432`)

### 1. Configure Environment Variables
From the repository root (`d:\repo\Main-project`):

```powershell
Copy-Item .env.example .env
```

Edit `.env` and fill in your local values (never commit `.env`):
- `DJANGO_SECRET_KEY` (any random string for local dev)
- `DJANGO_DEBUG=True`
- `DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1`
- `DATABASE_URL` (your Supabase **Session pooler** URI on port `5432`; SSL is required automatically)
- `CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173`
- `VITE_API_BASE_URL=http://localhost:8000/api`

### 2. Backend Setup (Django)
From the repository root:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend\manage.py migrate
python backend\manage.py createsuperuser
python backend\manage.py runserver
```

The backend API will be available at `http://localhost:8000/api/`.

### 3. Frontend Setup (React + Vite)
Open a second PowerShell terminal in the repository root:

```powershell
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173/`.

### 4. Running Tests
Automated tests run against a local SQLite database (never against Supabase). From the `backend` directory with the virtual environment activated:

```powershell
cd backend
..\venv\Scripts\python.exe manage.py test
```

---

## Documentation
- [Handover](docs/shared/handover.md)
- [Shared Database Design](docs/shared/database.md)
- [Shared API Spec](docs/shared/api.md)
- [Development Rules](docs/shared/rules.md)
