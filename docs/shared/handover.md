# Project Handover: Smart Student Career Development and Placement Platform

## Team decisions (these override anything below that conflicts)

- Final-year B.Sc. Computer Science project, four members, four months.
- One Git repository, one database design, one Django backend, one React frontend.
- Stack: React (Vite), Django + Django REST Framework, PostgreSQL, JWT login.
- AI: Python, LangChain, ChromaDB (proposed).
- Branches: main, module-1-admission, module-2-career, module-3-interview, module-4-placement.
- Module 1: <name>
- Module 2: <name>
- Module 3: <your name> (team lead)
- Module 4: <name>
- Each member writes only to their own module's tables.
- Real passwords and API keys stay in `.env` and are never committed.
- Merge into main through a reviewed pull request when a phase is finished.

## 1. Overview

A single web platform for student records, career development, resumes, AI mock interviews, portfolios and campus placement. One account per student; information entered once is reused by other modules where permitted.

### Roles
| Role | Responsibilities |
|---|---|
| Student | Profile, documents, activities, resumes, interviews, portfolio, applications |
| Admission staff | Admission records, document verification |
| Placement officer / Admin | Companies, recruiters, jobs, placements |
| Recruiter | View permitted student data, review applications, shortlist |
| Super Admin | Users, roles, permissions, settings |

A user may hold more than one administrative role.

## 2. Module 1: Admission and Academic Records

Owns official identity details, admission and academic records.

1. **Registration and profile:** name, register and application number, email, phone, date of birth, department, course, admission year, category, address, unique student ID, duplicate prevention, login, admin search.
2. **Document verification:** staff search a student, view and verify uploads (SSLC, Higher Secondary, transfer, ID, category certificate where applicable, others). Statuses: Pending, Under Review, Verified, Rejected, Resubmission Required. Rejections carry a reason; the student is notified.
3. **Academic records:** qualifications, marks, semester records, course and department; staff edit, students view. Optional Excel import: check format and columns, validate IDs, detect duplicates and missing fields, show an error report, confirm before saving. Optional merit and waiting lists: rank, category, course, position, vacancies, next candidate.
4. **Admission status and activation:** Application Submitted, Verification Pending, Documents Incomplete, Under Review, Selected, Waiting List, Admission Confirmed, Rejected. Activate the account, notify the student, restrict services before activation.

## 3. Module 2: Career Analytics and Resume

Owns career profiles, activities, resumes, analysis and FlameUp Score.

5. **Career profile:** academic data from Module 1 plus technical and soft skills, languages, tools, projects, internships, certifications, achievements, activities, leadership, supporting uploads.
6. **Activities and evidence:** workshops, internships, hackathons, coding competitions, technical and non-technical events, online courses, leadership, project contributions, certifications, seminars, volunteering. Fields: name, type, organiser, description, date, duration, certificate, verification status. Admin verification is optional (undecided).
7. **FlameUp Score:** rule-based activity score, recalculated on add, edit or removal; shows total, category scores, history, breakdown and optionally progress. Example points only: certification 10, workshop 5, project 15, hackathon 10, internship 20. It is not a validated measure of employability.
8. **Resume builder:** pull profile and academic data, choose a template and sections, preview, edit, download PDF, regenerate. Sections: personal details, summary, education, technical skills, soft skills, projects, internships, certifications, achievements, activities. Few templates at first.
9. **Resume and job description analysis:** upload PDF, extract text, identify sections, skills and keywords, find gaps, compare with a job description, give an explained match score and suggestions. This is ATS-style analysis, not a copy of commercial systems.

## 4. Module 3: AI Mock Interview

Owns interview sessions, questions, answers and reports.

10. **Interview setup:** roles (Python, Java, Web Developer), difficulty (Beginner, Intermediate, Advanced), question count, category (technical, programming, database, web, project), stored session.
11. **RAG question generation:** prepare a knowledge base, chunk it, create embeddings, store in a vector database, retrieve by role, pass context to an LLM, show role and difficulty appropriate questions.
12. **Answer evaluation:** text answers, stored with feedback. Criteria: correctness, relevance, completeness, clarity, explanation quality, terminology. Not keyword matching alone.
13. **Report:** overall and question-wise scores, strengths, weaknesses, suggestions, improved answers, topics to practise, history and progress. Scoring weights are to be defined.

Interview performance and FlameUp Score stay separate metrics. Voice, speech, emotion and facial analysis are not part of the MVP.

## 5. Module 4: Portfolio and Placement

Owns portfolios, companies, recruiters, jobs, applications, schedules and outcomes.

14. **Portfolio generation:** from Module 1 and 2 data: about, education, skills, projects, internships, certifications, achievements, contact; template and preview.
15. **Customisation and publishing:** edit and reorder sections, publish or unpublish, shareable URL, visibility (Private, Public, Recruiters only); student controls what is shown.
16. **Companies and recruiters:** company name, description, industry, website, location, contact; recruiter name, company, email, phone, designation, verification status; approval, permissions, recruitment history.
17. **Jobs and applications:** title, company, description, qualification, skills, minimum academics, location, salary, deadline, vacancies, status, eligibility. Recruiters post, review, shortlist and reject; students search, check eligibility, apply with a resume, track and get notified. Statuses: Applied, Under Review, Shortlisted, Rejected, Interview Scheduled, Selected, Not Selected, Withdrawn.
18. **Scheduling and placement tracking:** student, company, role, round, date, time, mode, location or link. Interview statuses: Scheduled, Rescheduled, Completed, Cancelled. Placement statuses: In Progress, Selected, Offer Received, Offer Accepted, Offer Declined, Not Selected, Placed.

## 6. Integration

| Information | Owner | Used by |
|---|---|---|
| Student identity | Shared accounts | All |
| Admission status, academics | Module 1 | Modules 2, 4 |
| Skills, projects | Module 2 | Modules 3, 4 |
| Certifications, resume | Module 2 | Module 4 |
| FlameUp Score | Module 2 | Student dashboard |
| Job description | Module 4 | Modules 2, 3 |
| Interview results | Module 3 | Career dashboard |

Access other modules' data through services or APIs. Do not duplicate it.

## 7. Shared services

- Authentication: one login, registration, passwords, sessions, roles, logout.
- One permanent student ID across all modules.
- Notifications (in-app and email): admission, documents, activation, activities, applications, shortlisting, interviews, placement.
- File storage with access restrictions: admission documents, certificates, resumes, project files, interview reports.
- Audit logs: profile changes, verification, admin actions, job changes, recruiter approval, application and placement status.

## 8. Development rules

- Role-based access; recruiters see only permitted data.
- Keep separate statuses for admission, documents, applications, interviews and placement.
- Keep AI results separate from verified official records.
- The platform must still work when AI services are unavailable.
- Test integration continuously.

## 9. Four-month plan

1. Requirements, UI and database design, authentication, student identity.
2. Modules 1 and 2, shared APIs, frontend integration.
3. Interviews, RAG, portfolio, jobs and applications.
4. Integration, testing, fixes, deployment, documentation, presentation.

## 10. Postponed

Printer integration and print queue (originally: PDF upload, copies, paper and colour options, reference code, Python print agent, job status), live large-screen merit list, voice interviews, emotion detection, advanced recruiter analytics, AI candidate ranking, many templates, complex resume editor, real-time communication.

## 11. Open decisions (do not assume)

Project title; merit list and printing; Excel import; FlameUp formula; activity approval; resume templates; LLM provider; embedding model and vector database; later voice support; job eligibility rules; recruiter registration and approval; portfolio privacy; database schema; API specifications; deployment environment.