# API integration status and proposed contracts

## Current status

No backend source or API route documentation was present in the inspected workspace. Therefore **there are no confirmed existing endpoints** in this frontend deliverable. All route paths below are proposed service-adapter paths and require agreement with the relevant backend owner before use.

Set `VITE_API_BASE_URL` to the backend API root. The Axios instance includes cookies (`withCredentials`) and normalizes request failures. Never put API secrets in frontend environment variables. Production cookie and CSRF behavior must be agreed with the identity service.

`VITE_AUTH_REQUIRED=true` enables the session-backed frontend route guard. The default `false` keeps the demonstration workspace accessible without a backend session. This guard is only a navigation convenience; the backend must independently authorize every protected operation and record.

## Proposed endpoint matrix

| Frontend adapter | Proposed operation | Status / owner coordination |
|---|---|---|
| `authService.js` | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/register`, `POST /auth/forgot-password` | Proposed; coordinate with authentication owner. Use secure HttpOnly cookies and server-side role assignment. |
| `competencyService.js` | `GET /competencies`, `GET /skill-gaps`, `GET /competencies/:id/history` | Proposed; competency intelligence owner to confirm fields, filters and authorization. |
| `courseService.js` | `GET /courses`, `GET /courses/:id`, `GET /learning/recommendations` | Proposed; catalogue/iGOT/NSSTA integration owner to confirm source and enrollment semantics. |
| `learningPathService.js` | `GET /learning-paths`, `GET /learning-paths/:id`, `PUT /learning/goals` | Proposed; confirm pathway and progress contract. |
| `quizService.js` | `POST /quizzes/generate` multipart form: `file`, `topic`, `count`, `difficulty`, `questionType`, `language` | **Not confirmed.** Yatharth's assessment engine owner must confirm route, supported file types/limits, auth, response schema, rate limits and error shape. UI accepts PDF, DOCX, PPTX, TXT up to 20 MB as client-side checks only; backend validation is authoritative. |
| `assessmentService.js` | `GET /assessments`, `GET /assessments/:id`, `POST /assessments/:id/attempts`, `GET /assessment-attempts/:id` | Proposed. Server must own official scoring and result persistence. Current practice flow is demo-only. |
| `assistantService.js` | `POST /assistant/messages` with `{ message, conversationId? }` | Proposed; assistant service is not confirmed. UI reports unavailable service rather than fabricating an AI response. |
| `analyticsService.js` | `GET /analytics/learning-progress`, `GET /admin/analytics/overview`, `GET /admin/reports` | Proposed; analytics/DevOps owners to define aggregate-only, permission-aware payloads. |

## Quiz generation response shape to agree

The Quiz Studio renders a response containing either a top-level `questions` array or `quiz.questions`. Each question may provide `prompt` or `question`, `options` (or `answers`), an integer `answer` or `correctAnswerIndex`, `explanation`, and `difficulty`. Prefer agreeing a versioned schema and returning stable question IDs, validation errors, request IDs, and explicit rate-limit/timeout responses.

The frontend does not contain an AI provider key, does not implement AI generation, and does not report a successful generation when the backend fails. Saving a draft currently uses local browser storage and publishing is intentionally unavailable until supported endpoints and permissions are agreed.

## Demo-only features and missing integrations

- Dashboard scores, competencies, course recommendations, activity, analytics, and user records are sample values.
- Assessment practice uses deterministic local scoring and is not an official assessment.
- Course “start” actions do not enroll a learner with iGOT, NSSTA, or another provider.
- Profile/settings changes, user activation controls, and report values are demonstrator behavior.
- Quiz question editing is local to the current page; saved drafts stay in the current browser.
- No confirmed live backend endpoints or browser/E2E test setup were found in this workspace.

Confirm all contracts and role permissions with the authentication, competency, catalogue/integration, analytics, and assessment-engine owners before representing any operation as live.
