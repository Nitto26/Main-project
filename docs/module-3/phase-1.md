# Module 3: AI Mock Interview — Phase 1 (Interview Setup & RAG Question Generation)

## Goal
Implement interview session configuration and RAG-based question generation (with graceful fallback when AI services are unavailable), linked to `student_id`.

## Tasks
- Define `InterviewSession` and `InterviewQuestion` models in `interviews` linked via `student_id`.
- Support roles (`Python`, `Java`, `Web Developer`), difficulty (`Beginner`, `Intermediate`, `Advanced`), question count, and categories (`technical`, `programming`, `database`, `web`, `project`).
- Build knowledge base ingestion, chunking, embedding generation, and vector retrieval pipeline (`TODO`: finalize LLM provider, embedding model, and vector database).
- Implement fallback curated question bank when LLM/vector services are unavailable.
- Build session setup and question-delivery UI under `/interviews`.

## Pages
- `/interviews` — Interview setup form (role, difficulty, category, question count) and session history list.
- `/interviews/session/:id` — Active text-based interview question view.

## APIs
- `POST /api/interviews/sessions/` — Create a new interview session and generate questions.
- `GET /api/interviews/sessions/` — List current student's interview sessions.
- `GET /api/interviews/sessions/<id>/` — Retrieve session details and generated questions.

## Tables
- `interviews_session` (`id`, `student_id`, `role`, `difficulty`, `category`, `question_count`, `status`, `generation_mode`, `created_at`)
- `interviews_question` (`id`, `session_id`, `order`, `question_text`, `topic`, `context_source`)

## Permissions
- `student`: Create and view only own interview sessions and questions.
- `super_admin` / `placement_admin`: Optional aggregate/read-only view (`TODO`).
- Other roles: Denied.

## Dependencies
- `accounts.StudentProfile` (`student_id`).
- `TODO`: Decide LLM provider, embedding model, and vector database (e.g., ChromaDB) per `handover.md`.

## Sample Data
```json
{
  "student_id": "STU2026A1B2C3",
  "role": "Python",
  "difficulty": "Intermediate",
  "category": "technical",
  "question_count": 5,
  "questions": [
    {
      "order": 1,
      "topic": "Decorators",
      "question_text": "Explain how Python decorators work and when you would use functools.wraps."
    }
  ]
}
```

## Tests
- Creating a session generates the requested `question_count` of role/difficulty-appropriate questions.
- When the LLM/vector DB is mocked as unavailable, session creation still succeeds using the fallback question bank.
- Students cannot access another student's session (`403` / `404`).

## Done When
- Students can configure and start a mock interview session and receive role-appropriate questions even if AI services are offline.
- All Phase 1 tests pass on local SQLite.
