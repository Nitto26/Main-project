# Shared Database Design

## 1. Core Ownership & Cross-Module Rule

- **`accounts` (shared)** owns user authentication (`User`) and student identity (`StudentProfile`).
- **Module apps (`admissions`, `career`, `interviews`, `placement`)** write **only to their own tables**.
- Modules reference a student using `student_id` (or a foreign key / service lookup to `accounts.StudentProfile.student_id`) and **must not duplicate** identity fields owned by `accounts` or records owned by other modules.
- AI-generated results (Module 3 interview evaluations, Module 2 resume analysis) must remain separate from verified official records (Module 1).

---

## 2. Shared Identity Tables (`accounts`)

### `accounts_user` (`accounts.User`)
Extends Django's `AbstractUser` (`AUTH_USER_MODEL = "accounts.User"`).

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BigAutoField | PK | |
| `username` | VarChar(150) | Unique, Not Null | |
| `email` | EmailField | Unique, Not Null | Used for login/identity |
| `password` | VarChar(128) | Not Null | Django hashed password |
| `first_name` | VarChar(150) | Optional | |
| `last_name` | VarChar(150) | Optional | |
| `role` | VarChar(32) | Not Null, Default `student` | `student`, `admission_staff`, `placement_admin`, `recruiter`, `super_admin` |
| `is_active` | Boolean | Default `True` | |
| `is_staff` | Boolean | Default `False` | Django admin access |
| `date_joined` | DateTime | Auto | |

### `accounts_studentprofile` (`accounts.StudentProfile`)
Identity fields only. Academic, document, and admission statuses live in Module 1 (`admissions`).

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | BigAutoField | PK | |
| `user_id` | OneToOne (`accounts.User`) | Unique, Not Null, CASCADE | |
| `student_id` | VarChar(32) | Unique, Not Null, Indexed | Permanent ID shared across all modules |
| `full_name` | VarChar(200) | Not Null | Official display name |
| `phone` | VarChar(20) | Optional | |
| `department` | VarChar(100) | Optional | |
| `admission_year` | PositiveInteger | Optional | |
| `created_at` | DateTime | Auto | |
| `updated_at` | DateTime | Auto | |

---

## 3. Proposed Format: Student Skills (Module 2 — `career`)

To support resume building, ATS-style matching, RAG interview targeting, and portfolio rendering without free-text ambiguity, student skills should use a normalized structure (or validated JSON array following the same schema):

### Option A (Recommended): Normalized `career_studentskill` Table
| Field | Type | Notes |
|---|---|---|
| `id` | BigAutoField (PK) | |
| `student_id` | VarChar(32) / FK to `StudentProfile` | Links to shared student identity |
| `name` | VarChar(100) | Canonical skill name (e.g., `"Python"`, `"PostgreSQL"`, `"Team Leadership"`) |
| `category` | VarChar(32) | Enum: `technical`, `soft`, `language`, `tool`, `framework` |
| `proficiency` | VarChar(20) | Enum: `beginner`, `intermediate`, `advanced` |
| `years_experience` | Decimal(3,1) | Optional |
| `verified` | Boolean | Default `False` (activity/certificate-backed if applicable) |

### JSON Exchange Format (API / Resume / Matcher)
```json
{
  "student_id": "STU20260001",
  "skills": [
    {
      "name": "Python",
      "category": "technical",
      "proficiency": "intermediate"
    },
    {
      "name": "PostgreSQL",
      "category": "tool",
      "proficiency": "beginner"
    },
    {
      "name": "Communication",
      "category": "soft",
      "proficiency": "advanced"
    }
  ]
}
```

---

## 4. Proposed Format: Job Descriptions (Module 4 — `placement`)

Job descriptions are owned by Module 4 (`placement`) and consumed by Module 2 (resume/JD gap analysis) and Module 3 (role-specific mock interviews). Keeping structured fields alongside the full narrative text enables deterministic eligibility checks and clean AI/ATS parsing:

### `placement_job` Structured Fields
| Field | Type | Notes |
|---|---|---|
| `id` | BigAutoField (PK) | |
| `company_id` | FK (`placement.Company`) | |
| `title` | VarChar(150) | e.g., `"Junior Python Developer"` |
| `description_text` | TextField | Full narrative job description |
| `required_skills` | JSONField (`list[str]`) | e.g., `["Python", "Django", "SQL"]` |
| `preferred_skills` | JSONField (`list[str]`) | e.g., `["React", "Docker"]` |
| `min_qualification` | VarChar(100) | e.g., `"B.Sc. Computer Science"` |
| `min_percentage_or_cgpa` | Decimal(5,2) | Optional eligibility threshold |
| `allowed_departments` | JSONField (`list[str]`) | Optional department filter |
| `location` | VarChar(120) | City / Remote / Hybrid |
| `salary_range` | VarChar(80) | Optional |
| `vacancies` | PositiveInteger | |
| `deadline` | DateTime | Application deadline |
| `status` | VarChar(20) | `draft`, `open`, `closed`, `cancelled` |

### JSON Exchange Format (API / ATS / Mock Interview Context)
```json
{
  "job_id": 42,
  "title": "Junior Python Developer",
  "company": "Acme Tech",
  "description_text": "We are looking for a backend developer...",
  "required_skills": ["Python", "Django", "PostgreSQL"],
  "preferred_skills": ["React", "REST APIs"],
  "eligibility": {
    "min_qualification": "B.Sc. Computer Science",
    "min_score": 60.0,
    "allowed_departments": ["Computer Science"]
  },
  "location": "Kochi (Hybrid)",
  "deadline": "2027-02-15T23:59:59Z"
}
```

---

## 5. Cross-Module Integration Contract

| Information | Owner | Used by |
|---|---|---|
| Student identity (`student_id`) | `accounts` (shared) | All modules |
| Admission status, academics | Module 1 (`admissions`) | Modules 2, 4 |
| Skills, projects | Module 2 (`career`) | Modules 3, 4 |
| Certifications, resume | Module 2 (`career`) | Module 4 |
| FlameUp Score | Module 2 (`career`) | Student dashboard |
| Job description | Module 4 (`placement`) | Modules 2, 3 |
| Interview results | Module 3 (`interviews`) | Career dashboard |

Access another module's data through services or APIs—never duplicate or write directly to another module's tables.

---

## 6. Open Items (`TODO`)

Per [handover.md](file:///d:/repo/Main-project/docs/shared/handover.md), the following database/schema decisions remain open:
- `TODO`: Support for multiple administrative roles per user (currently single `role` field on `User`).
- `TODO`: Exact schema for Module 1–4 tables (to be finalized in each module's design phase).
- `TODO`: Exact `student_id` generation format/pattern (e.g., institutional register number vs auto-generated prefix).
- `TODO`: FlameUp Score formula, weights, and storage schema.
- `TODO`: Vector database choice (e.g., ChromaDB) and embedding storage layout for Module 3.
- `TODO`: Audit log table schema and retention policy.
