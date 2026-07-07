# Makkook Hiring Assessment Platform

A single Next.js 14 app for running candidate assessments at Makkook. Two audiences from one
landing page: **candidates** self-select a role and take a timed, server-authoritative
assessment; **recruiters** sign in (email+password or Google, allowlist-gated) to review,
score, and decide. Built to `MAKKOO~2.MD` (v1.1). Deploys to a **Hetzner VM via Docker**.

**Architecture (clean, no front/back split):** one Next.js App-Router app — Server
Components + Server Actions, so there is no separate API service, no CORS, nothing to
wire between front and back. Postgres runs as a compose service. Scoring, section timers,
ordering, and answer keys are **all server-side** (the client is never trusted).

**Stack:** Next.js 14 · Prisma/Postgres · NextAuth · bcryptjs · Puppeteer (WYSIWYG PDF) ·
Tailwind · YAML config. Scoring weights, bands, roles, and feature flags are config-driven
(`/config/*.yaml`) — change them without a code deploy.

## What's here (mapped to the spec)

| Area | Where | Spec |
|---|---|---|
| Landing + role picker | `src/app/page.tsx`, `src/app/candidate/role` | §2, §4.1 |
| Recruiter auth (password + Google, allowlist, rate-limit) | `src/lib/auth.ts`, `src/lib/rateLimit.ts`, `src/app/recruiter/login` | §3 |
| Candidate flow (consent → info → server-authoritative runner) | `src/app/candidate/**`, `src/components/candidate/SectionRunner.tsx` | §4 |
| Weighted-composite scoring + strengths/weaknesses | `src/lib/scoring/**`, `config/scoring_weights.yaml` | §5, §6 |
| Recruiter dashboard (KPIs, activity feed) | `src/app/recruiter/(app)/dashboard` | §7.1 |
| Candidate report (inline) + notes/recommendation | `src/components/report/**`, `src/app/recruiter/(app)/candidates/[id]` | §7.3 |
| Team / allowlist admin | `src/app/recruiter/(app)/admin/team` | §3.3, §7.6 |
| Puppeteer PDF export | `src/lib/pdf.ts`, `src/app/api/report/[id]/pdf`, `src/app/print/report/[id]` | §7.5 |
| Content schema (per role) | `content/assessments/*.json`, `src/lib/content.ts` | §4.3 |
| Health check | `src/app/api/health` | §10 |
| Docker | `Dockerfile`, `docker-compose.yml`, `docker-entrypoint.sh` | §10, §11.2 |

> **Assessment content** (`content/assessments/*.json`) ships as **sample placeholders** so the
> flow runs end-to-end. Real items are authored separately (spec §16.1) — same schema.

## Local development

```bash
npm install
cp .env.example .env
npm run hash "Makkook.assessment"     # paste the output into RECRUITER_PASSWORD_HASH in .env

npm run db:start                      # zero-install Postgres on :5434 (own terminal)
npx prisma migrate deploy
npm run seed                          # allowlist admins + 6 roles + templates
npm run dev                           # http://localhost:3000
```

- **Candidate:** `/candidate/role` → pick a role → consent → info → assessment → submitted.
- **Recruiter:** `/recruiter/login`. With `ENABLE_DEV_LOGIN=true` you can sign in with just an
  allowlisted email (`m.elrefaey@makkook.com`); or set `RECRUITER_PASSWORD_HASH` and use the
  password `Makkook.assessment`.

## Verify

```bash
npm test          # scoring golden vectors, bands, strengths/weaknesses, config, no-answer-key, rate-limit
npx tsc --noEmit  # typecheck
npx next build    # production build
```

## Deploy to a Hetzner VM (spec §11.2)

1. Provision a small VM (2 vCPU / 4 GB), install Docker + Docker Compose.
2. `git clone` the repo onto the VM.
3. Create `.env.production` from `.env.example`, and set:
   - `APP_BASE_URL=https://assessment.makkook.com` (your domain), `NEXTAUTH_SECRET` (`openssl rand -hex 32`),
   - `RECRUITER_PASSWORD_HASH` (`npm run hash "Makkook.assessment"`), `POSTGRES_PASSWORD`,
   - optional `GOOGLE_CLIENT_ID/SECRET` (redirect URI `<APP_BASE_URL>/api/auth/callback/google`),
   - `SEED_ON_START=true` for the **first** boot only (seeds allowlist + roles).
4. Bring it up:
   ```bash
   docker compose --env-file .env.production up -d --build
   ```
   The app container applies migrations on start, seeds if asked, and serves on `:3000`.
   `curl http://localhost:3000/api/health` → `{"status":"ok","db":"connected"}`.
5. Put **Caddy** (or Traefik) in front for automatic HTTPS, proxying `:443 → app:3000`.

Both the DB and app run in the one compose stack; there is no separate backend to deploy.

## Notes

- **Security:** HSTS + `X-Frame-Options` + `X-Content-Type-Options` + `Referrer-Policy` headers
  (`next.config.mjs`); login rate-limit (5 fails/15-min lockout); passwords are bcrypt-hashed
  (never plaintext in git); answer keys never enter the candidate bundle.
- **Config-driven:** edit `config/scoring_weights.yaml` (weights + bands) and the report changes —
  `configVersion` (a content hash) is stamped on every report for auditable reconstruction.
- **Deferred (from §15):** compare views, roles/scoring/audit admin editors, CSV export, S3 PDF
  storage, CI pipeline, percentile scoring — see the build plan.
