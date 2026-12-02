# Frontend module

The existing React/Vite application remains in `client/`. Its routes, components, design system, and explicitly labelled demo adapters are preserved. Live services use the backend contracts in [API_INTEGRATION.md](./API_INTEGRATION.md).

## Routes

### Auth

- `/login`
- `/register`
- `/forgot-password`
- `/reset-password?token=...`

### Learner

- `/dashboard`
- `/competencies`
- `/skill-gaps`
- `/learning-pathways`
- `/courses` and `/courses/:id`
- `/assessments` and `/assessments/:id`
- `/assessment-results/:id`
- `/quiz-studio`
- `/learning-progress`
- `/learning-assistant`

### Admin

- `/admin/dashboard`
- `/admin/analytics`
- `/admin/courses`
- `/admin/assessments`
- `/admin/users`
- `/admin/reports`

Client-side role gates improve navigation only. The API independently enforces authentication and admin authorization.

## Data and service boundaries

- `client/src/services/` owns HTTP calls and response handling.
- Axios uses `VITE_API_BASE_URL` and `withCredentials` for HttpOnly-cookie authentication.
- `VITE_FORCE_DEMO=true` is an explicit offline/demo option. Otherwise API-backed screens call the server; list/catalogue services retain a labelled sample fallback when the API cannot be reached.
- Course/provider records in the seed are synthetic examples. They do not claim iGOT/NSSTA integration.
- Assessment results and AI assistant/quiz replies are not replaced with fabricated success responses when the live API fails.
- Local demo progress and quiz draft data remain session-scoped.

## Limitations

No external iGOT/NSSTA API access or enrolment credentials were supplied. Production password-reset email requires SMTP configuration on the backend. No production deployment, official statistical processing, or causal training-effect evaluation is claimed.
