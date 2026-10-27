# Frontend module handoff

## Application structure

- `src/App.jsx` defines learner, authentication, assessment, and administration routes.
- `src/components/AppLayout.jsx` provides the responsive application shell, navigation, notifications, and profile menu.
- `src/components/Common.jsx` contains reusable page headers, cards, badges, progress bars, search, empty/error states, and modal primitives.
- `src/pages/Pages.jsx` implements the learner dashboard, competency and gap views, course catalogue, pathways, assessments, results, quiz studio, assistant, progress, authentication, and admin-facing views.
- `src/data/demoData.js` holds clearly illustrative competency, course, activity, assessment, and chart values.
- `src/services/` centralizes Axios requests and API adapters.

## Routes

| Route | Experience |
|---|---|
| `/login`, `/register`, `/forgot-password` | Authentication UI |
| `/dashboard` | Learner overview |
| `/competencies`, `/skill-gaps` | Capability profile and gap analysis |
| `/learning-pathways`, `/courses` | Learning plan and catalogue |
| `/assessments`, `/assessments/:id` | Assessment list and local practice attempt |
| `/assessment-results/:id` | Practice result review |
| `/quiz-studio` | Material upload and AI quiz authoring |
| `/learning-assistant`, `/learning-progress` | Learning support and progress |
| `/profile`, `/settings` | Learner account preferences |
| `/admin/dashboard`, `/admin/analytics`, `/admin/courses`, `/admin/assessments`, `/admin/users`, `/admin/reports` | Administrative demonstrator views |

Admin links are visible in this frontend demonstrator to support review. They do not grant authorization. The backend must enforce roles, scope, and data access.

## Ownership boundary

The Quiz Studio UI calls `generateQuiz()` in `src/services/quizService.js`; question-generation logic and authoritative validation remain in the assessment backend. Assessment practice uses local sample questions and deterministic local scoring only until a confirmed assessment API contract is available.
