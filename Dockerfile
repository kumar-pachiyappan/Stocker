# Self-host Stocker anywhere that runs containers (Render, Railway, Fly.io, a VPS…).
# Uses Next.js "standalone" output (set in next.config.mjs) for a tiny runtime image.

# 1) Install deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# 2) Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 3) Minimal runtime
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
# Standalone bundle + static assets
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
# Pass your API keys at runtime: `docker run --env-file .env.local -p 3000:3000 stocker`
CMD ["node", "server.js"]
