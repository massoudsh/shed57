#!/usr/bin/env bash
# Production starter for Shed57 on ArvanCloud (pm2 / systemd).
set -euo pipefail
cd /var/www/shed57
set -a
# shellcheck disable=SC1091
source /var/www/shed57/.env
set +a
exec node ./dist/server/entry.mjs
