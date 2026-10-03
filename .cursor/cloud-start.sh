#!/usr/bin/env bash
# Boot script: local PostgreSQL plus the Astro dev server.
# Astro is bound to 127.0.0.1:4321 by astro.config.ts.
set -euo pipefail

cd /workspace

# Match cloud-install.sh: prefer the Node installed into /usr/local/bin.
export PATH="/usr/local/bin:${PATH}"
hash -r
if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 19) ? 0 : 1)'; then
  echo "Node $(node -v 2>/dev/null || echo missing) is older than 22.19. Run bash .cursor/cloud-install.sh first." >&2
  exit 1
fi

if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:4321/; then
  echo "Astro dev server is already listening on 127.0.0.1:4321"
  exit 0
fi

sudo service postgresql start
for _ in $(seq 1 30); do
  pg_isready -q && break
  sleep 1
done
pg_isready -q

sudo -u postgres psql -v ON_ERROR_STOP=1 <<'SQL'
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'shed57') THEN
    CREATE ROLE shed57 LOGIN PASSWORD 'shed57';
  ELSE
    ALTER ROLE shed57 WITH LOGIN PASSWORD 'shed57';
  END IF;
END
$$;
SQL

if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname='shed57'" | grep -q 1; then
  sudo -u postgres createdb -O shed57 shed57
fi

if [[ ! -f .env ]]; then
  echo "Missing .env. Run bash .cursor/cloud-install.sh first." >&2
  exit 1
fi

npx prisma db push

exec npm run dev
