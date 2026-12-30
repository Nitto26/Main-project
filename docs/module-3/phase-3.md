# Module 3: AI Mock Interview — Phase 3 (Progress History & Cross-Module Integration)

## Goal
Deliver interview history and progress analytics, integrate context from Module 2 (skills/projects) and Module 4 (job descriptions), and verify strict separation from FlameUp Score and official records.

## Tasks
- Implement interview progress & history summary endpoint (score trend over time, weak topics).
- Optionally tailor `project` / role interview questions using read-only Module 2 (`career`) skills/projects and Module 4 (`placement`) job descriptions via service/API.
- Expose read-only interview results summary for the Career Dashboard while keeping interview scores separate from FlameUp Score and official academic records.
- Run end-to-end integration tests with `accounts`, `career`, and `placement`.

## Pages
- `/interviews/history` — Score trend, past reports, and recommended practice topics.

## APIs
- `GET /api/interviews/progress/` — Student interview score history and recurring practice topics.
- `GET /api/interviews/summary/<student_id>/` — Read-only interview performance summary for the Career Dashboard.

## Tables
- Uses `interviews_session`, `interviews_question`, `interviews_answer`, and `interviews_report` (no writes to `accounts`, `career`, or `placement` tables).

## Permissions
- `student`: View own progress and history.
- Career Dashboard / internal service: Read-only summary by `student_id`.

## Dependencies
- Module 3 Phases 1 & 2.
- Module 2 (`career`) read-only skills/projects summary API.
- Module 4 (`placement`) read-only job description API.

## Sample Data
```json
{
  "student_id": "STU2026A1B2C3",
  "sessions_completed": 4,
  "average_score": 76.5,
  "recent_scores": [68.0, 74.0, 80.0, 84.0],
  "top_topics_to_practise": ["SQL Indexing", "REST Pagination"]
}
```

## Tests
- Progress endpoint accurately aggregates completed sessions for the authenticated student only.
- Interview scores never modify `career_flameupscore` or `admissions_*` tables.
- Context-aware session setup works with mocked Module 2/4 responses and still works if they are empty.

## Done When
- Students can track mock interview progress over time and practice with context from their skills/target JDs.
- Full Module 3 test suite passes on local SQLite and PR into `main` is ready for review.
