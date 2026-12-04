# Production image for Shed57 (Next.js standalone in web/).
FROM node:22-bookworm-slim AS build
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY web/package.json web/package-lock.json ./web/
COPY prisma ./prisma
RUN cd web && npm ci

COPY web ./web
COPY src/content ./src/content
COPY src/assets/styles ./src/assets/styles
COPY content/terms ./content/terms
COPY public ./public
COPY tsconfig.json ./tsconfig.json

ENV NODE_ENV=production
RUN cd web && npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && useradd --system --uid 10001 --create-home appuser

COPY --from=build /app/web/.next/standalone ./
COPY --from=build /app/web/.next/static ./web/.next/static
COPY --from=build /app/public ./public

ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

USER appuser
EXPOSE 3000
CMD ["node", "web/server.js"]
