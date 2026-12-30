# Module 3: AI Mock Interview — Phase 1

## Goal
Deliver text-based AI mock interviews with role/difficulty configuration, RAG-based question generation, structured answer evaluation, and progress reports.

## Tasks
- Define interview session, question, answer, and evaluation report models linked to `student_id`.
- Set up knowledge base ingestion, chunking, embeddings, and vector retrieval (with graceful fallback when AI services are unavailable).
- Implement interview session creation, question delivery, answer submission, and evaluation APIs.
- Build frontend views under `/interviews`.

## Tables
- `interviews_session` (`student_id`, `role`, `difficulty`, `category`, `question_count`, `status`, `created_at`)
- `interviews_question` (`session_id`, `order`, `question_text`, `context_source`)
- `interviews_answer` (`question_id`, `answer_text`, `score`, `feedback_json`, `improved_answer`)
- `interviews_report` (`session_id`, `student_id`, `overall_score`, `strengths`, `weaknesses`, `suggestions`, `topics_to_practise`)

## APIs
- `POST /api/interviews/sessions/` — Start a new mock interview session.
- `GET /api/interviews/sessions/` — List student interview history.
- `GET /api/interviews/sessions/<id>/` — Get session questions and report.
- `POST /api/interviews/sessions/<id>/submit/` — Submit text answers and trigger evaluation.

## Dependencies
- `accounts.StudentProfile` (`student_id`).
- Module 2 (`career`) skills/projects and Module 4 (`placement`) job descriptions (read-only via service/API).
- `TODO`: Decide LLM provider, embedding model, vector database (e.g., ChromaDB), and scoring weights.

## Done When
- Students can start a role/difficulty-configured mock interview, submit text answers, and receive a structured report.
- Interview scores remain separate from FlameUp Score and official academic records.
- Platform handles AI service unavailability gracefully.
- Unit and API tests pass.
