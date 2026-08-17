# Production image for the Next.js + Payload app.
# Keeps full node_modules so `npm run seed` and the payload CLI work in-container.
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat

# ---------- deps ----------
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# npm install (not ci): this dependency tree resolves slightly differently on
# linux vs macOS (platform-gated optional deps), which makes npm ci reject a
# lock generated on a Mac. install still follows the lock for pinned versions.
RUN npm install --no-audit --no-fund

# ---------- build ----------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Dummy values so the build can evaluate the Payload config; real values come at runtime
ARG DATABASE_URI=postgres://build:build@localhost:5432/build
ARG PAYLOAD_SECRET=build-secret
ENV DATABASE_URI=$DATABASE_URI
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET
RUN npm run build

# ---------- runtime ----------
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder /app ./

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs \
  && mkdir -p /app/media \
  && chown -R nextjs:nodejs /app/media /app/.next

USER nextjs
EXPOSE 3000

# Apply pending DB migrations, then serve
CMD ["sh", "-c", "npm run migrate && npm run start"]
