# Makkook Hiring Assessment Platform — production image for a Hetzner VM (spec §10, §11.2).
# One Next.js app (server + client together) + system Chromium for Puppeteer PDFs.

FROM node:20-slim AS base
WORKDIR /app
# System Chromium + fonts for Puppeteer (spec §7.5) — avoids downloading Chromium.
RUN apt-get update && apt-get install -y --no-install-recommends \
      chromium fonts-liberation ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*
ENV NEXT_TELEMETRY_DISABLED=1 \
    PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

# ---- dependencies ----
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

# ---- build ----
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- runtime ----
FROM base AS runtime
ENV NODE_ENV=production \
    PORT=3001 \
    HOSTNAME=0.0.0.0 \
    PUPPETEER_BASE_URL=http://127.0.0.1:3001
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/next.config.mjs ./next.config.mjs
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/config ./config
COPY --from=build /app/content ./content
# src + tsconfig are needed at runtime because docker-entrypoint.sh runs the seed
# via `npx tsx prisma/seed.ts`, which imports ../src/lib/config.
COPY --from=build /app/src ./src
COPY --from=build /app/tsconfig.json ./tsconfig.json
COPY docker-entrypoint.sh /app/docker-entrypoint.sh
RUN chmod +x /app/docker-entrypoint.sh
EXPOSE 3001
CMD ["/bin/sh", "/app/docker-entrypoint.sh"]
