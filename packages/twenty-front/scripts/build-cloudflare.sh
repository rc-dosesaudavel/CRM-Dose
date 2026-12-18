#!/bin/sh
set -e

# Workers Builds caps memory at 8 GB, so the heap stays below the Dockerfile's 8192.
# Worker threads miss lingui's 10s init timeout on the loaded build machine.
npx nx run twenty-front:lingui:extract --args="--workers=1"
npx nx run twenty-front:lingui:compile
NODE_OPTIONS="--max-old-space-size=6144" npx nx build twenty-front

# Without the variable the front calls its own origin, so a first deploy still works before the API exists.
if [ -n "$REACT_APP_SERVER_BASE_URL" ]; then
  cd packages/twenty-front && sh scripts/inject-runtime-env.sh
fi
