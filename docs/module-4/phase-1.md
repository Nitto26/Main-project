# Module 4: Portfolio & Placement — Phase 1

## Goal
Build student portfolio generation/publishing, company and recruiter management, structured job postings, student applications, interview scheduling, and placement tracking.

## Tasks
- Define Module 4 models (portfolios, companies, recruiters, jobs, applications, interview schedules, placement outcomes).
- Implement portfolio customization and visibility controls (`Private`, `Public`, `Recruiters only`).
- Implement company/recruiter management and structured job posting APIs (per `docs/shared/database.md`).
- Implement student job search, eligibility checking, application submission, shortlisting, scheduling, and placement outcome tracking.
- Build frontend views under `/placement`.

## Tables
- `placement_portfolio` (`student_id`, `slug`, `sections_order`, `custom_data`, `visibility`, `is_published`)
- `placement_company` (`name`, `description`, `industry`, `website`, `location`, `contact_email`)
- `placement_recruiter` (`user_id`, `company_id`, `designation`, `phone`, `verification_status`)
- `placement_job` (`company_id`, `title`, `description_text`, `required_skills`, `preferred_skills`, `min_qualification`, `min_percentage_or_cgpa`, `allowed_departments`, `location`, `salary_range`, `vacancies`, `deadline`, `status`)
- `placement_application` (`job_id`, `student_id`, `resume_id`, `status`, `applied_at`)
- `placement_interviewschedule` (`application_id`, `round_name`, `scheduled_at`, `mode`, `location_or_link`, `status`)
- `placement_outcome` (`application_id`, `student_id`, `placement_status`, `offer_details`, `updated_at`)

## APIs
- `GET/PATCH /api/placement/portfolio/` and `GET /api/placement/portfolio/<slug>/`
- `GET/POST/PATCH /api/placement/companies/`
- `GET/POST/PATCH /api/placement/jobs/`
- `GET/POST /api/placement/applications/` and `PATCH /api/placement/applications/<id>/status/`
- `GET/POST/PATCH /api/placement/schedules/`

## Dependencies
- `accounts.User` and `accounts.StudentProfile` (`student_id`).
- Module 1 (`admissions`) academics and Module 2 (`career`) skills/projects/resumes (read-only via service/API).
- `TODO`: Finalize recruiter registration/approval flow, job eligibility rules, and portfolio privacy defaults.

## Done When
- Students can customize and publish portfolios with visibility controls, browse eligible jobs, and track applications/offers.
- Placement admins and verified recruiters can post jobs, shortlist candidates, schedule interviews, and update placement outcomes.
- Recruiters see only permitted student data.
- Unit and API tests pass.
