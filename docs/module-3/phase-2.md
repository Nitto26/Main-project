# Module 3: AI Mock Interview — Phase 2 (Answer Evaluation & Structured Report)

## Goal
Evaluate text-based student answers across multi-dimensional criteria and generate a structured interview report with overall/question-wise scores, improved answers, and practice topics.

## Tasks
- Define `InterviewAnswer` and `InterviewReport` models linked to `InterviewSession` and `student_id`.
- Implement text answer submission and LLM-assisted evaluation across: correctness, relevance, completeness, clarity, explanation quality, and terminology (not keyword matching alone).
- Implement deterministic fallback evaluation/feedback if AI services are unavailable.
- Generate `InterviewReport` with overall score, question-wise scores, strengths, weaknesses, suggestions, improved answers, and topics to practise (`TODO`: finalize scoring weights).
- Build answer submission and report review UI under `/interviews/session/:id/report`.

## Pages
- `/interviews/session/:id` — Text answer input and submission per question.
- `/interviews/session/:id/report` — Structured feedback report (scores, strengths, weaknesses, improved answers, practice topics).

## APIs
- `POST /api/interviews/sessions/<id>/submit/` — Submit text answers and trigger evaluation + report generation.
- `GET /api/interviews/sessions/<id>/report/` — Retrieve the generated evaluation report.

## Tables
- `interviews_answer` (`id`, `question_id`, `answer_text`, `score`, `criteria_scores_json`, `feedback_text`, `improved_answer`, `evaluated_at`)
- `interviews_report` (`id`, `session_id` unique, `student_id`, `overall_score`, `strengths_json`, `weaknesses_json`, `suggestions_json`, `topics_to_practise_json`, `created_at`)

## Permissions
- `student`: Submit answers and view reports for own sessions only.
- Other roles: Denied (unless explicitly permitted in `TODO`).

## Dependencies
- Module 3 Phase 1 (`interviews_session`, `interviews_question`).
- `TODO`: Define exact scoring weights across the 6 evaluation criteria (`handover.md`).
- `TODO`: Future voice support (excluded from MVP; voice, speech, emotion, and facial analysis are not part of MVP).

## Sample Data
```json
{
  "session_id": 12,
  "student_id": "STU2026A1B2C3",
  "overall_score": 78.0,
  "strengths": ["Clear explanation of Python closures"],
  "weaknesses": ["Missed preserving function metadata with functools.wraps"],
  "suggestions": ["Mention functools.wraps when writing production decorators."],
  "topics_to_practise": ["Python Decorators", "Closures"]
}
```

## Tests
- Submitting answers stores each `InterviewAnswer` and generates one `InterviewReport`.
- Re-submitting an already completed session is rejected cleanly (`400 Bad Request`).
- Fallback evaluation runs cleanly when the LLM client raises an error/timeout.

## Done When
- Students can submit text answers and view a complete, multi-criteria evaluation report.
- All Phase 2 tests pass on local SQLite.
