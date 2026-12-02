# API integration

The React app calls `VITE_API_BASE_URL` (default `http://localhost:5000/api`) with credentialed Axios requests. Authentication uses the server's HttpOnly `skillset_token` cookie. Set `VITE_FORCE_DEMO=true` only to deliberately run the clearly labelled offline demo adapter; the checked-in local client environment now uses the live API.

## Implemented contracts

All learner endpoints require authentication. Admin-only routes are marked and are authorized by the backend, not just the React route guard.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/auth/login` | Email/password login; returns `{ user }` and sets the HttpOnly cookie |
| POST | `/auth/register` | Creates a learner only |
| GET | `/auth/me` | Current profile from authenticated cookie |
| POST | `/auth/logout` | Invalidates the current session version and clears the cookie |
| POST | `/auth/forgot-password` | Starts a hashed, expiring password reset flow |
| POST | `/auth/reset-password` | Applies a password reset token |
| GET | `/users` | Admin directory |
| GET, POST | `/users/me/learning-goals` | Current learner goals |
| PUT | `/users/me/learning-goals/:id` | Update learner goal progress |
| PUT | `/users/:userId/competencies/:id/score` | Admin score update |
| GET | `/competencies` | Learner scores and targets |
| GET | `/competencies/radar` | Five-domain radar values |
| GET | `/competencies/gaps/priority` | Current priority gaps and pathway matches |
| GET | `/competencies/history` | Learner competency score history |
| GET | `/courses`, `/:id` | Catalogue and course detail |
| PUT | `/courses/:id/progress` | Persist learner course progress |
| GET | `/learning-pathways`, `/:id` | Personalized pathway sequence |
| PUT | `/learning-pathways/:id/progress` | Persist learner pathway progress |
| GET | `/assessments` | Available assessments and latest learner result |
| GET | `/assessments/:id/questions` | Questions without answer keys |
| POST | `/assessments/:id/submit` | Server-scored attempt and result |
| GET | `/assessments/attempts/mine` | Authenticated learner attempt history |
| POST | `/assessments/quizzes/generate` | Multipart document-based AI quiz draft |
| POST | `/assessments/quizzes/drafts` | Save an owned quiz draft |
| POST | `/assessments/quizzes/publish` | Admin publishes a saved quiz as an assessment |
| POST | `/assistant/messages` | AI response with persisted conversation history |
| GET | `/assistant/conversations` | Learner's conversation list |
| GET | `/assistant/conversations/:id` | Restore an owned conversation |
| GET | `/analytics/learner/kpis`, `/learner/activity`, `/learner/progress` | Learner dashboard aggregates |
| GET | `/analytics/admin/overview` | Admin-only workforce aggregates |

JSON errors use `{ "message": "...", "code": "..." }`. Assessment answer keys and scoring are never accepted from the browser. The AI API key/provider is configured only on the server.

## Quiz upload

`POST /assessments/quizzes/generate` accepts `file`, `topic`, `count`, `difficulty`, `questionType`, and `language` as `multipart/form-data`. Supported document types are PDF, DOCX, PPTX, and TXT (maximum 20 MB). Text extraction and AI output validation run server-side. The API returns an error if extraction or AI generation fails; it does not return a fabricated quiz.

Both frontend and backend enforce the 20 MB limit; server validation is authoritative.

## External catalogue integrations

Course records currently are seeded sample/internal catalogue entries. No iGOT Karmayogi or NSSTA API credentials or authorized access were supplied, so this project does not claim live catalogue synchronization or enrolment.
