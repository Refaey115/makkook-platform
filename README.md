# Makkook Hiring Assessment Platform

A single Next.js 14 app for running candidate assessments at Makkook. Two audiences from one
landing page: **candidates** self-select a role and take a timed, server-authoritative,
**bilingual (EN default, Arabic RTL toggle)** assessment; **recruiters** sign in
(email+password or Google — any **@makkook.ai** address, or allowlisted emails from other
domains) to review, score, and decide. Deploys to a **Hetzner VM via Docker**; a
**standalone single-file replica** (`standalone/makkook.html`) also builds for static
hosting (e.g. Vercel).

## Question banks (per candidate)

| Section | Admin | Business Dev | AI Eng / Tech Lead / HR / CTO |
|---|---|---|---|
| Work style — Big Five (Likert, profile only — NOT scored) | 25 | 25 | 25 |
| Logical reasoning | 10 | 10 | 12 |
| Communication | 8 | 8 | 12 |
| Role-specific | **24 CPS scenario stages** (6 scenarios × 4, 120s each, graded 0–3, incl. a per-candidate randomized numeric stage) | **24** | 12 judgment MCQs (graded 0–3) |
| **Total** | **67** | **67** | **61** |

Every role has **one editable file** — `content/assessments/{role}.json` — read live on
each request (edits apply without a rebuild). See **`content/CONTENT_GUIDE.md`** for how to
add/modify questions, and run `npm run validate:content` after edits. Bands: Exceptional ≥80 ·
Strong 60–79 · Threshold 45–59 · Below <45 (editable in `config/scoring_weights.yaml`).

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

The recruiter report includes: score cards (composite, band, role-specific X/Y, avg time),
a **competency radar**, an **integrity-flags strip** (timeouts, paste, tab-switching, <8s
top-score picks), **bullet-point Key strengths / Weak points**, a **system recommendation**
(auto-generated verdict + paragraph + reasoning from the answers; interviewer can override
below it), a **Big Five work-style profile** (context only, never scored), the
question-by-question review with rationale (on-screen only — **excluded from the PDF**),
and a per-stage time sparkline. Candidates fill an **About-you** step (age, education,
experience, employment status, area…) shown in the report header.

> ⚠️ **Password hash in .env:** Next.js expands `$` inside `.env` values, which silently
> corrupts a raw bcrypt hash. Use `npm run hash "<password>"` and paste the
> **`RECRUITER_PASSWORD_HASH_B64`** line it prints (base64 — expansion-proof).

## Run on this machine — one click, no terminal, no assistant

**Double-click `start-makkook.cmd`.** It does everything: creates `.env` on first run
(the example ships with the working team-password hash), installs/builds if needed, opens
two windows that keep the app alive — **"makkook-db"** (database) and **"makkook-app"**
(site) — applies migrations, and seeds. Those windows are owned by Windows: the app keeps
running after you close every terminal, editor, and assistant session.

- Stop everything: double-click **`stop-makkook.cmd`** (or close the two windows).
- URLs: landing `http://localhost:3000` · candidates `/candidate/role` · recruiters
  `/recruiter/login`.
- **Recruiter sign-in:** any **`@makkook.ai`** email + password **`Makkook.assessment`**
  (auto-added to the allowlist on first login), or an individually-added email from another
  domain (e.g. the seeded `m.elrefaey@makkook.com`). With `ENABLE_DEV_LOGIN=true` you can
  also sign in with just an email (dev only). **Every `@makkook.ai` address is an admin** —
  it can add/remove recruiters on the **Team** page (`/recruiter/admin/team`); other-domain
  emails added there are plain recruiters unless promoted.

<details><summary>Manual commands (what the script runs)</summary>

```bash
npm install
cp .env.example .env        # ships with the default team-password hash — works as-is
npm run db:start            # zero-install Postgres on :6434 (own terminal)
npx prisma migrate deploy
npm run seed                # allowlist admins + 6 roles + templates
npm run build && npm run start   # http://localhost:3000 (production mode — fast)
```
</details>

## Standalone single-file replica (offline demo)

`standalone/makkook.html` is a **self-contained, offline** build of the whole app in one
HTML file — no server, no database. Double-click it (or host it statically) and both journeys
run entirely in the browser: a candidate picks a role → takes the **real, scored** assessment
→ a recruiter signs in and reviews the generated report. Data persists in `localStorage`.

- **Rebuild after content/UI edits:** `node standalone/build.mjs` (embeds all six
  `content/assessments/*.json` into `standalone/makkook.html` and `standalone/dist/index.html`).
- **Caveat:** because it's fully offline, the answer keys are present in the page source — it's
  a hiring-team **demo/preview**, not for live candidate testing.

### Deploy the replica to Vercel (static)

The repo ships `vercel.json` that builds **only** the standalone as a static site (no Next.js
build, no database, no env vars):

- **Import the repo** at vercel.com — it runs `node standalone/build.mjs` and serves
  `standalone/dist/` (`framework: null`), or
- **CLI:** `npx vercel --prod` from the repo root.

## Verify

```bash
npm test                   # scoring/bands golden vectors, weight groups, generator, no-answer-key
npm run validate:content   # schema-check every role file
npx tsc --noEmit           # typecheck
npx next build             # production build

# End-to-end (dev server + DB running):
npx tsx scripts/e2e-drive.ts admin "Sara Khan"   # full 67-question run through the real engine
npx tsx scripts/pdf-test.ts                      # Puppeteer PDF of the latest report
npx tsx scripts/shots.ts                         # screenshots incl. Arabic RTL runner
```

## Deploy to a Hetzner VM (spec §11.2) — step by step

The deployment is fully self-contained: Docker runs the database and the app in one stack;
the container applies migrations and seeds by itself. Nothing on the VM depends on your
laptop, a terminal session, or an assistant.

1. **Provision** a small VM (2 vCPU / 4 GB, Ubuntu 22.04+). Point your DNS A-record
   (e.g. `assessment.makkook.com`) at its IP.
2. **Install Docker:** `curl -fsSL https://get.docker.com | sh`
3. **Get the code:** `git clone https://github.com/Refaey115/makkook-platform && cd makkook-platform`
4. **Create `.env.production`** (`cp .env.example .env.production`, then edit):
   - `APP_BASE_URL=https://assessment.makkook.com` and `NEXTAUTH_URL` to the same value
   - `NEXTAUTH_SECRET` + `AUTH_SECRET`: paste the output of `openssl rand -hex 32`
   - `POSTGRES_PASSWORD`: any strong password (compose feeds it to the DB)
   - `RECRUITER_PASSWORD_HASH_B64`: keep the default (team password `Makkook.assessment`)
     or generate a new one with `npm run hash "<new password>"`
   - optional Google SSO: `GOOGLE_CLIENT_ID/SECRET` (redirect URI
     `<APP_BASE_URL>/api/auth/callback/google`)
   - `SEED_ON_START=true` — **first boot only**; set back to `false` after
5. **Start the stack:**
   ```bash
   docker compose --env-file .env.production up -d --build
   ```
6. **HTTPS:** install Caddy (`apt install caddy`), copy `deploy/Caddyfile` to
   `/etc/caddy/Caddyfile` with your domain, `systemctl reload caddy`. Caddy gets and renews
   the certificate automatically.

## Verify the deployment — checklist

Run these in order; each step lists the expected result. If all six pass, the deployment
is good.

| # | Check | How | Expected |
|---|---|---|---|
| 1 | App + DB alive | `curl http://localhost:3000/api/health` on the VM (or `https://<domain>/api/health`) | `{"status":"ok","db":"connected"}` |
| 2 | Landing page | Open `https://<domain>/` in a browser | Makkook logo + "I'm a candidate" / "I'm a recruiter" buttons |
| 3 | Recruiter login | `/recruiter/login` → `hegab@makkook.ai` + `Makkook.assessment` | Lands on the dashboard (no "incorrect" error) |
| 4 | Candidate flow | `/candidate/role` → pick **Admin** → consent → fill About-you → answer the first section | Timer counts down; "Next section" advances |
| 5 | Recruiter sees it | Refresh the dashboard | The candidate appears in the activity feed ("In progress" or "Submitted") |
| 6 | Report + PDF | Finish a run (or open an existing report) → **Download PDF** | Report shows radar/recommendation; a PDF downloads |

Common failures: step 1 failing → `docker compose logs app` (usually a bad
`DATABASE_URL`/`POSTGRES_PASSWORD` pair); step 3 failing → the
`RECRUITER_PASSWORD_HASH_B64` line is missing/edited — regenerate with `npm run hash`; the
server log will say "password login is DISABLED" if the hash is empty.

## Notes

- **Security:** HSTS + `X-Frame-Options` + `X-Content-Type-Options` + `Referrer-Policy` headers
  (`next.config.mjs`); login rate-limit (5 fails/15-min lockout); passwords are bcrypt-hashed
  (never plaintext in git); answer keys never enter the candidate bundle.
- **Config-driven:** edit `config/scoring_weights.yaml` (weights + bands) and the report changes —
  `configVersion` (a content hash) is stamped on every report for auditable reconstruction.
- **Docker seeding:** the runtime image ships `src/` so `docker-entrypoint.sh` can run
  `prisma/seed.ts` (allowlist admins + 6 roles + templates) on first boot when
  `SEED_ON_START=true`.
- **Deferred (from §15):** compare views, roles/scoring/audit admin editors, CSV export, S3 PDF
  storage, CI pipeline, percentile scoring — see the build plan.
