#!/bin/sh
# Switch the live app to another version and rebuild it. Run ON THE SERVER from
# the project folder (~/refaey/makkook-platform):
#
#   sh deploy/rollback.sh                 # roll back to before the Dec 2026 edits
#   sh deploy/rollback.sh latest          # return to the newest version on GitHub (main)
#   sh deploy/rollback.sh <tag-or-commit> # any other version
#
# What it does: fetches from GitHub, checks out the version, rebuilds and restarts
# only the app container. The database container and its data are not touched.
#
# Database note: the Dec 2026 version adds tables/columns (question bank,
# snapshots, candidate summary). They stay in place after a rollback; the older
# version simply ignores them, so no data is lost and rolling forward again is
# safe. Questions edited in Admin → Questions only apply while the new version
# runs; the older version uses its built-in question files.
#
# To also undo the edits on GitHub's main branch (from any clone):
#   git checkout main && git pull
#   git revert --no-edit pre-dev-edits..main && git push origin main
set -e
cd "$(dirname "$0")/.."

TARGET="${1:-pre-dev-edits}"
[ "$TARGET" = "latest" ] && TARGET="origin/main"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "✗ The server copy has uncommitted code changes:"
  git status --short --untracked-files=no
  echo "  Save them first (e.g. git stash) and run this again."
  exit 1
fi

echo "→ Fetching versions from GitHub…"
git fetch --tags origin

echo "→ Switching code to: $TARGET"
git checkout --detach "$TARGET"
git log -1 --format="  now at %h %s (%ad)" --date=short

echo "→ Rebuilding and restarting the app (database untouched)…"
docker compose --env-file .env.production up -d --build app

echo "→ Waiting for the app to report healthy…"
i=0
until [ "$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q app)")" = "healthy" ]; do
  i=$((i + 1))
  if [ "$i" -gt 40 ]; then
    echo "✗ App not healthy after ~10 minutes. Check: docker compose logs --tail=100 app"
    exit 1
  fi
  sleep 15
done
echo "✓ Done — live app is running $TARGET."
