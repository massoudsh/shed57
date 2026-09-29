# Multi-stage production image for Shed57 (Astro Node standalone).
# Suitable for ArvanCloud PaaS / Cloud Container or any Docker host.
# Do not bake secrets into the image; pass them at runtime.

FROM node:22-bookworm-slim AS build
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY patches ./patches
RUN npm ci

COPY . .
# Build-time placeholders only; real values must be supplied at runtime.
ENV NODE_ENV=production
RUN npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && useradd --system --uid 10001 --create-home appuser

COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321

USER appuser
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
