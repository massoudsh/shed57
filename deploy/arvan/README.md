# ArvanCloud deploy samples for Shed57
#
# Full recipe (store): docs/arvan-deploy.md in the project agent store, or
# follow DEPLOYMENT.md § "ArvanCloud".
#
# Files:
# - nginx-shed57.conf — reverse proxy to HOST=127.0.0.1 PORT=3000
# - shed57.service — systemd unit example
# - github-deploy-arvan.workflow.yml — SSH deploy template (needs secrets)
#
# Preferred product: Cloud Server (Node process) + optional CDN/DNS for TLS.
# Object Storage alone cannot host the Next.js Node server.
