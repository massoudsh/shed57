# Production image for Shed57 (Next.js standalone in web/).
FROM node:22-bookworm-slim AS base
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Dependencies only — reused by both the build and the one-shot migration job.
# Root deps supply prisma/tsx/bcryptjs for `prisma db push` and `prisma/seed.ts`;
# web deps supply Next.js. Prisma is copied first because the root postinstall
# runs `prisma generate` and needs the schema on disk.
FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

COPY web/package.json web/package-lock.json ./web/
RUN cd web && npm ci

FROM deps AS build
COPY web ./web
COPY src/content ./src/content
COPY src/assets/styles ./src/assets/styles
COPY content/terms ./content/terms
COPY public ./public
COPY tsconfig.json ./tsconfig.json

ENV NODE_ENV=production
RUN cd web && npm run build

FROM base AS runtime

RUN useradd --system --uid 10001 --create-home appuser

COPY --from=build /app/web/.next/standalone ./
COPY --from=build /app/web/.next/static ./web/.next/static
COPY --from=build /app/public ./public

# Prisma's query engine is not always picked up by Next's file tracing.
COPY --from=build /app/web/node_modules/.prisma ./node_modules/.prisma
COPY --from=build /app/web/node_modules/@prisma ./node_modules/@prisma

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

USER appuser
EXPOSE 3000
CMD ["node", "web/server.js"]
