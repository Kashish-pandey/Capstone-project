# SkillSet AI — Frontend

Responsive React/Vite frontend demonstrator for a competency intelligence and learning platform for India's Official Statistical System. It uses a government-professional visual system and explicitly labels sample data. It is not an official government service.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the backend's public API base URL. The default is `http://localhost:5000/api`. Vite environment variables are public and must never contain private API keys or credentials.

Build and preview:

```bash
npm run build
npm run preview
```

## Included experience

- Learner dashboard with competency radar, priority gaps, course recommendations, activity and learning journey.
- Competencies, skill gaps, pathways, course catalogue, assessment practice, quiz authoring, learning assistant and progress views.
- Administrative dashboard, analytics, course/assessment management, user list and reports views using visibly labelled aggregate demo records.
- Login, learner registration and password recovery UIs wired to an auth service adapter. No administrator role can be selected during public registration.
- Local demonstration scoring for sample assessments. It is not an authoritative assessment record.
- AI Quiz Studio sends uploaded material to the configured backend. It does not substitute fake questions when the service is unavailable.

## Integration boundary

Backend routes are not present in this workspace. Service paths in `src/services/` are proposed integration points, not confirmed live endpoints. Coordinate the contracts in [API_INTEGRATION.md](./API_INTEGRATION.md) with the backend owners before connecting a deployment.

Authentication uses cookie credentials through Axios (`withCredentials: true`); coordinate CSRF protection and cookie settings with the backend. Frontend navigation is not an authorization boundary. Protect all privileged APIs server-side.

## Accessibility and responsive layout

The interface includes labeled controls, visible keyboard focus, escape-close dialogs, reduced-motion handling, and responsive navigation. Charts use responsive containers with accompanying text summaries where relevant.
