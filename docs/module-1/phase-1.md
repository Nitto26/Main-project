# Module 1: Admission & Academic Records — Phase 1

## Goal
Establish the core admission profile, document upload/verification workflow, academic records, and admission status lifecycle linked to `student_id`.

## Tasks
- Define Module 1 models linked to `accounts.StudentProfile.student_id`.
- Build student admission profile & document upload endpoints.
- Build admission staff verification, status transition, and academic record management endpoints.
- Implement frontend views under `/admissions` for students and admission staff.
- Add role-based access tests (`student`, `admission_staff`, `super_admin`).

## Tables
- `admissions_admissionrecord` (application number, register number, DOB, course, category, address, admission status, activation flag, `student_id`)
- `admissions_studentdocument` (document type, file path, verification status, rejection reason, verified_by, `student_id`)
- `admissions_academicrecord` (qualification, institution, board/university, marks/CGPA, semester records, `student_id`)

## APIs
- `GET/POST/PATCH /api/admissions/profile/` — Student admission details.
- `GET/POST /api/admissions/documents/` — Upload and list verification documents.
- `PATCH /api/admissions/documents/<id>/verify/` — Admission staff verify/reject with reason.
- `GET/POST/PATCH /api/admissions/academics/` — Academic records (staff edit, student view).
- `PATCH /api/admissions/status/<student_id>/` — Update admission status and account activation.

## Dependencies
- `accounts.User` and `accounts.StudentProfile` (`student_id`).
- Shared media storage configuration (`MEDIA_ROOT`).
- `TODO`: Decide Excel import and merit list scope (from `handover.md`).

## Done When
- Students can submit admission details and upload documents.
- Admission staff can search students, verify/reject documents with reasons, update academic records, and confirm admission status.
- All Module 1 tables link via `student_id` without modifying `accounts` or other modules' tables.
- Unit and API tests pass.
