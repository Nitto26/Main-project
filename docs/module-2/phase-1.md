# Module 2: Career Analytics & Resume — Phase 1

## Goal
Build the student career profile, skills/activities tracking with evidence, rule-based FlameUp Score calculation, resume builder, and ATS-style resume-vs-JD analysis.

## Tasks
- Define Module 2 models linked to `student_id` (using the proposed skill format in `docs/shared/database.md`).
- Implement CRUD APIs for skills, projects, internships, certifications, and activities.
- Implement rule-based FlameUp Score calculation and breakdown endpoint.
- Implement resume builder (data assembly + PDF export) and resume/JD text comparison.
- Build frontend views under `/career`.

## Tables
- `career_studentskill` (`student_id`, `name`, `category`, `proficiency`, `years_experience`, `verified`)
- `career_activity` (`student_id`, `title`, `activity_type`, `organiser`, `description`, `date`, `duration`, `certificate_file`, `verification_status`)
- `career_project` (`student_id`, `title`, `description`, `tech_stack`, `repo_url`, `live_url`)
- `career_flameupscore` (`student_id`, `total_score`, `category_breakdown`, `updated_at`)
- `career_resume` (`student_id`, `template_name`, `sections_json`, `pdf_file`, `updated_at`)

## APIs
- `GET/POST/PATCH/DELETE /api/career/skills/`
- `GET/POST/PATCH/DELETE /api/career/activities/`
- `GET/POST/PATCH/DELETE /api/career/projects/`
- `GET /api/career/flameup-score/`
- `GET/POST /api/career/resumes/` and `/api/career/resumes/<id>/export/`
- `POST /api/career/analyze-jd/`

## Dependencies
- `accounts.StudentProfile` (`student_id`).
- Module 1 (`admissions`) read-only academic data via service/API.
- Module 4 (`placement`) read-only job descriptions via service/API.
- `TODO`: Finalize FlameUp Score formula, activity approval requirement, and resume templates.

## Done When
- Students can manage skills, projects, and activities and see an updated FlameUp Score breakdown.
- Students can generate/download a resume PDF and run an explained resume-vs-JD match analysis.
- All Module 2 tables write only to `career_*` and link via `student_id`.
- Unit and API tests pass.
