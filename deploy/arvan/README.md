# ArvanCloud deploy samples for Shed57
#
# Full recipe: follow DEPLOYMENT.md § "ArvanCloud".
#
# Files:
# - nginx-shed57.conf — reverse proxy to HOST=127.0.0.1 PORT=3000 (Next.js)
# - shed57.service — systemd unit example
# - start-prod.sh — `npm run start --prefix web`
# - github-deploy-arvan.workflow.yml — SSH deploy template (needs secrets)
#
# Preferred product: Cloud Server (Node process) + optional CDN/DNS for TLS.
# Object Storage alone cannot host the Next.js Node server.
