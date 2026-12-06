#!/bin/sh
# Apply migrations, optionally seed on first boot, then start the app.
set -e

echo "→ Applying database migrations…"
npx prisma migrate deploy

# Load any new roles / question files into the question bank (never overwrites
# admin edits).
npx tsx prisma/import-content.ts || echo "question import failed (non-fatal)"

if [ "$SEED_ON_START" = "true" ]; then
  echo "→ Seeding initial data (allowlist + roles + templates)…"
  npx tsx prisma/seed.ts || echo "seed skipped/failed (non-fatal)"
fi

echo "→ Starting Next.js on :$PORT…"
exec npx next start -H 0.0.0.0 -p "${PORT:-3001}"

