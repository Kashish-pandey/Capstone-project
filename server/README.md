# SkillSet AI API

CommonJS Node.js/Express backend for the existing React application. It uses MongoDB/Mongoose, bcrypt, JWTs in HttpOnly cookies, and Ollama or OpenAI-compatible chat completions. All model calls and provider credentials stay server-side.

## Requirements

- Node.js 20+
- MongoDB 6+ running locally or a reachable MongoDB URI
- For AI features: a running Ollama model, or an OpenAI API key/model

## Windows PowerShell setup

```powershell
Set-Location .\server
npm install
Copy-Item .env.example .env
```

Edit `.env`. Use a unique random JWT secret, for example:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

For Ollama, set `AI_PROVIDER=ollama`, `OLLAMA_BASE_URL=http://localhost:11434`, and `OLLAMA_MODEL` to an installed model name. For hosted inference, use `AI_PROVIDER=openai`, set `OPENAI_API_KEY` and `OPENAI_MODEL`, and never add those values to `client/.env`.

Start MongoDB separately, then seed local sample records. Seeding requires values from the current PowerShell session; use private development-only credentials:

```powershell
$env:SEED_ADMIN_EMAIL = "admin@example.test"
$env:SEED_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', (Read-Host -AsSecureString "Development admin password")).Password
$env:SEED_LEARNER_PASSWORD = [System.Net.NetworkCredential]::new('', (Read-Host -AsSecureString "Sample learner password")).Password
npm run seed
npm run dev
```

The seed command creates the admin account from those environment variables; it does not ship a usable admin password. Sample learner records and course catalogue entries are synthetic development data. They do not represent official iGOT/NSSTA enrolments or integrations.

In another PowerShell terminal:

```powershell
Set-Location .\client
Copy-Item .env.example .env
# Ensure VITE_FORCE_DEMO=false in client/.env
npm install
npm run dev
```

Open `http://localhost:5173`. The server defaults to `http://localhost:5000`; health is available at `http://localhost:5000/health`.

### Password reset delivery

In development without SMTP, the forgot-password response includes a reset token for local testing. In production, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `CLIENT_URL`; production reset requests fail clearly if delivery is not configured. Reset tokens are stored hashed and expire after 30 minutes.

## API overview

All application endpoints are under `/api`; authenticated endpoints accept the HttpOnly `skillset_token` cookie (the legacy Bearer header is also accepted).

| Area | Routes |
| --- | --- |
| Auth | `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/forgot-password`, `/auth/reset-password`; `GET /auth/me` |
| Users | `GET /users` (admin only); `GET/POST /users/me/learning-goals`, `PUT /users/me/learning-goals/:id` |
| Competencies | `GET /competencies`, `/competencies/radar`, `/competencies/gaps/priority`, `/competencies/history`; admin `PUT /users/:userId/competencies/:id/score` |
| Courses | `GET /courses`, `GET /courses/:id`, `PUT /courses/:id/progress` |
| Learning paths | `GET /learning-pathways`, `GET /learning-pathways/:id`, `PUT /learning-pathways/:id/progress` |
| Assessments | `GET /assessments`, `GET /assessments/:id/questions`, `POST /assessments/:id/submit`, `GET /assessments/attempts/mine` |
| Quiz studio | `POST /assessments/quizzes/generate` (`multipart/form-data`), `/drafts`, `/publish` (admin only) |
| Assistant | `POST /assistant/messages`, `GET /assistant/conversations`, `GET /assistant/conversations/:id` |
| Analytics | `GET /analytics/learner/kpis`, `/learner/activity`, `/learner/progress`; admin-only `/admin/overview` |

File uploads allow PDF, DOCX, PPTX, and TXT, with a 20 MB limit, memory-only processing, extension/signature checks, and text extraction. Quiz output is schema-validated; AI/provider errors are returned rather than replaced with sample questions.

## Tests

```powershell
npm test
```

Tests cover server-side assessment scoring, gap/recommendation logic, quiz output validation, and TXT parsing. Live database-backed authentication and CRUD checks require a running MongoDB; AI generation additionally requires the configured provider to be running and reachable.

## Data/integration boundaries

- `iGOT Karmayogi` and `NSSTA` are provider labels only. No external API access or enrolment is claimed.
- Learner/admin authorization is enforced by API middleware, independently of frontend route guards.
- Production deployments must use HTTPS (`COOKIE_SECURE=true`), strong environment secrets, a restricted `CLIENT_URL`, and a configured mail provider.
