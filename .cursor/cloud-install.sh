#!/usr/bin/env bash
# Idempotent Cloud Agent install for Shed57.
# Installs local PostgreSQL, refreshes npm dependencies, and syncs Prisma.
set -euo pipefail

cd /workspace

export DEBIAN_FRONTEND=noninteractive

# Agent images can shadow `node` with an older binary (currently v22.14 under
# /exec-daemon). undici in the lockfile requires Node >= 22.19, so install a
# current Node 22 into /usr/local/bin and prefer it on PATH.
export PATH="/usr/local/bin:${PATH}"
hash -r
node_ok() {
  node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 19) ? 0 : 1)'
}
if ! node_ok; then
  node_version=22.22.2
  tmp="$(mktemp -d)"
  curl -fsSL "https://nodejs.org/dist/v${node_version}/node-v${node_version}-linux-x64.tar.xz" \
    | tar -xJ -C "$tmp" --strip-components=1
  sudo cp -a "$tmp/bin/." /usr/local/bin/
  sudo cp -a "$tmp/lib/." /usr/local/lib/
  if [[ -d "$tmp/include" ]]; then
    sudo cp -a "$tmp/include/." /usr/local/include/
  fi
  if [[ -d "$tmp/share" ]]; then
    sudo cp -a "$tmp/share/." /usr/local/share/
  fi
  rm -rf "$tmp"
  hash -r
fi
node_ok
echo "Using Node $(node -v) at $(command -v node)"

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
