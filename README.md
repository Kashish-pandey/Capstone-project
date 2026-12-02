# SkillSet AI — Skill Intelligence & Learning Platform

AI-enabled competency assessment and personalized learning for officials in India’s Official Statistical System.

This repository contains the React frontend and a CommonJS Express/MongoDB backend for SkillSet AI.

**Product:** SkillSet AI  
**Stack:** React, Vite, JavaScript/JSX, Tailwind CSS, React Router, Lucide, Recharts, Axios, React Hook Form, Framer Motion, Vitest

## Required software

- Node.js 20 or later (tested with Node 24)
- npm 10 or later

## Frontend installation

```bash
cd client
npm install
```

Copy environment variables:

```bash
copy .env.example .env
```

On macOS/Linux use `cp .env.example .env`.

Default:

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FORCE_DEMO=false
```

Do **not** put OpenAI keys, JWT secrets, or database passwords in Vite environment variables. Those belong on the server.

## Development server

```bash
cd client
npm run dev
```

Open http://localhost:5173

The login screen retains explicitly labelled demo access. For live authentication, start the backend and use a registered or seeded account.

## Production build

```bash
cd client
npm run build
npm run preview
```

## Tests

```bash
cd client
npm test
```

Watch mode: `npm run test:watch`

## Demo mode

When `VITE_FORCE_DEMO=true`, service modules skip live HTTP calls and load sample data. The default configuration uses the API.

When `VITE_FORCE_DEMO=false`, services call `VITE_API_BASE_URL`; list/catalogue screens retain a labelled demo fallback if requests fail. Authentication, assessment submission, quiz generation, and assistant responses report errors rather than simulating success.

## Backend

See [server/README.md](./server/README.md) for Windows PowerShell setup, MongoDB, AI-provider configuration, seeding, and tests. The backend requires a running MongoDB; AI features additionally require Ollama or a configured OpenAI-compatible provider. The frontend and backend must use the same local origin configuration documented there.

For integration contracts and external provider boundaries, see [API_INTEGRATION.md](./API_INTEGRATION.md) and [FRONTEND_MODULE.md](./FRONTEND_MODULE.md).

No live iGOT/NSSTA API access was provided. Seed catalogue data is synthetic and does not claim external synchronization or enrolment.

## Run the application

```powershell
Set-Location .\server
npm install
Copy-Item .env.example .env
# Configure .env, start MongoDB, and run the development seed as described in server/README.md
npm run seed
npm run dev
```

In another PowerShell terminal:

```powershell
Set-Location .\client
npm install
npm run dev
```
