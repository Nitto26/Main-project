# Shared API Specification

## 1. Conventions

- **Base URL (local dev)**: `http://localhost:8000/api/`
- **Authentication**: JWT Bearer token via `Authorization: Bearer <access_token>`
- **Content-Type**: `application/json`
- **Error Format**: Standard Django REST Framework JSON error responses (`{"detail": "..."}` or field-level validation errors `{"field": ["..."]}`).

---

## 2. Authentication & Accounts (`/api/auth/`)

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/auth/register/` | `POST` | Public | Registers a **student** account only and creates `StudentProfile`. |
| `/api/auth/login/` | `POST` | Public | Returns JWT `access` and `refresh` tokens. |
| `/api/auth/refresh/` | `POST` | Public | Exchanges a valid `refresh` token for a new `access` token. |
| `/api/auth/me/` | `GET` | Authenticated | Returns current user details, `role`, and `student_profile` (if student). |

### `POST /api/auth/register/`
- **Request**:
  ```json
  {
    "username": "student01",
    "email": "student01@example.com",
    "password": "StrongPassword123!",
    "full_name": "Jane Doe",
    "phone": "9876543210",
    "department": "Computer Science",
    "admission_year": 2026
  }
  ```
- **Rule**: Public registration **always** assigns `role = "student"`. Non-student roles (`admission_staff`, `placement_admin`, `recruiter`, `super_admin`) cannot be self-registered publicly.
- **Response (`201 Created`)**:
  ```json
  {
    "user": {
      "id": 1,
      "username": "student01",
      "email": "student01@example.com",
      "role": "student"
    },
    "student_profile": {
      "student_id": "STU-...",
      "full_name": "Jane Doe",
      "phone": "9876543210",
      "department": "Computer Science",
      "admission_year": 2026
    }
  }
  ```

### `POST /api/auth/login/`
- **Request**: `{"username": "student01", "password": "..."}`
- **Response (`200 OK`)**: `{"access": "<jwt>", "refresh": "<jwt>"}`

### `POST /api/auth/refresh/`
- **Request**: `{"refresh": "<jwt>"}`
- **Response (`200 OK`)**: `{"access": "<jwt>"}`

### `GET /api/auth/me/`
- **Response (`200 OK`)**:
  ```json
  {
    "id": 1,
    "username": "student01",
    "email": "student01@example.com",
    "first_name": "",
    "last_name": "",
    "role": "student",
    "student_profile": {
      "student_id": "STU-...",
      "full_name": "Jane Doe",
      "phone": "9876543210",
      "department": "Computer Science",
      "admission_year": 2026
    }
  }
  ```

---

## 3. Module API Prefixes (Reserved)

| Module | App | URL Prefix | Status |
|---|---|---|---|
| Module 1 | `admissions` | `/api/admissions/` | Foundation placeholder |
| Module 2 | `career` | `/api/career/` | Foundation placeholder |
| Module 3 | `interviews` | `/api/interviews/` | Foundation placeholder |
| Module 4 | `placement` | `/api/placement/` | Foundation placeholder |

---

## 4. Open Items (`TODO`)

- `TODO`: Full endpoint specifications for Modules 1–4.
- `TODO`: Recruiter registration and approval API flow.
- `TODO`: Notification and audit log API endpoints.
- `TODO`: Pagination, filtering, and rate-limiting standards across module endpoints.
