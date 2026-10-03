#!/usr/bin/env bash
# Idempotent Cloud Agent install for Shed57.
# Installs local PostgreSQL, refreshes npm dependencies, and syncs Prisma.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

export DEBIAN_FRONTEND=noninteractive

if ! command -v psql >/dev/null 2>&1; then
  sudo apt-get update
  sudo apt-get install -y postgresql postgresql-contrib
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
  jwt_secret="$(openssl rand -hex 32)"
  session_secret="$(openssl rand -hex 32)"
  admin_password="$(openssl rand -hex 16)"
  cat > .env <<EOF
DATABASE_URL="postgresql://shed57:shed57@127.0.0.1:5432/shed57"
JWT_SECRET="${jwt_secret}"
SESSION_SECRET="${session_secret}"
ADMIN_EMAIL="admin@shed57.local"
ADMIN_PASSWORD="${admin_password}"
SITE_URL="http://127.0.0.1:4321"
SITE_NAME="Shed57"
SITE_DESCRIPTION="Local development"
NODE_ENV="development"
PORT="4321"
PUBLIC_ASSET_BASE=""
EOF
  chmod 600 .env
fi

npm ci
npx prisma db push
# package.json nests "prisma.seed" under "scripts", so `prisma db seed` is a no-op.
npx tsx prisma/seed.ts

# Data files stay on disk; the server itself must be started on each boot.
sudo service postgresql stop || true
