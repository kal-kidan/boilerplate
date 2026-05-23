# Boilerplate

Reusable full-stack starter copied from the Pitch-AI architecture (without product-specific features). Use this as the base for new apps.

## What's included

| Area | Stack |
|------|--------|
| **Frontend** | React 19, Vite, TanStack Query, React Router, Tailwind |
| **Backend** | NestJS 10, MongoDB, Passport (Google OAuth + JWT cookies) |
| **Billing** | Polar (checkout, portal, webhooks) |
| **Deploy** | Vercel (frontend), Cloud Run + Docker (backend) |

### Frontend routes

- `/home` — marketing home
- `/auth` — Google sign-in
- `/plan`, `/plan/success` — billing onboarding
- `/settings/account` — profile
- `/settings/payment` — plan & Polar portal
- `/terms`, `/privacy` — legal placeholders

### Backend modules

- `auth` — Google OAuth, JWT refresh, logout
- `users` — profile CRUD
- `billing` — Polar integration
- `gemini` — settings + `generateText()` helper for your features
- `common` — guards, filters, logger, multer

**Not included** (Pitch-AI only): analysis, chat, target setup, onboarding prefill, dashboard, insights.

## Quick start

### 1. Environment files

```bash
# Backend — copy example and fill values
cp boilerplate-backend/src/env/env.development.example boilerplate-backend/src/env/env.development

# Frontend
cp boilerplate-frontend/.env.example boilerplate-frontend/.env
```

### 2. Install & run

```bash
cd boilerplate-backend && pnpm install && pnpm start:dev
cd boilerplate-frontend && pnpm install && pnpm dev
```

- Frontend: http://localhost:5173  
- Backend: http://localhost:3000 (set `PORT` in `env.development`; frontend `VITE_API_BASE_URL` must use the same host/port)

**Google OAuth:** `http://localhost:3000/auth/google` — callback must match `GOOGLE_CALLBACK_URL` and Google Cloud redirect URIs.

### 3. MongoDB

Use local Mongo (`docker compose up` in `boilerplate-backend`) or Atlas. Set `MONGO_URI` / `DB_NAME` in `env.development`.

### 4. Google OAuth

Create OAuth credentials with callback:

`http://localhost:3000/auth/google/callback`

Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FRONTEND_URL=http://localhost:5173`.

## Deployment

### Frontend (Vercel)

- Root directory: `boilerplate-frontend`
- Env: `VITE_API_BASE_URL` → your Cloud Run URL
- `pnpm build` / `vercel.json` SPA rewrites included

### Backend (Cloud Run)

1. Copy `boilerplate-backend/src/env/env.production.example` → `env.production` (do not commit).
2. `pnpm cloudrun:env` → generates `cloudrun.env.yaml`
3. Update `deploy:cloudrun` in `package.json` with your GCP project ID.
4. `pnpm deploy:cloudrun`

See `boilerplate-backend/Dockerfile`, `docker-compose.yml`, `cloudrun.env.yaml.example`.

## Adding your product

1. Create `src/modules/your-feature/` in the backend and register in `app.module.ts`.
2. Add `src/features/your-feature/` in the frontend and routes in `src/app/App.tsx`.
3. Extend `users.schema.ts` if you need extra profile fields.

## Repo layout

```text
boilerplate/
├── boilerplate-frontend/    # Vite SPA
├── boilerplate-backend/     # NestJS API
└── README.md
```
