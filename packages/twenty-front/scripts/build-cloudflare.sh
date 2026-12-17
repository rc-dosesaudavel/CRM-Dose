#!/bin/sh
set -e

# Workers Builds caps memory at 8 GB, so the heap stays below the Dockerfile's 8192.
npx nx run twenty-front:lingui:extract
npx nx run twenty-front:lingui:compile
NODE_OPTIONS="--max-old-space-size=6144" npx nx build twenty-front
cd packages/twenty-front && sh scripts/inject-runtime-env.sh
