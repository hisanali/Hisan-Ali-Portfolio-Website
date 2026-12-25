#!/bin/sh
# Vercel limits buildCommand in vercel.json to 256 characters, so the steps live here.
set -eu
npm run build:games
npm run build:evermile
npm run build:cube
npm ci --prefix empire-street --no-audit --no-fund
npm run --prefix empire-street build
node scripts/generate-static-site.mjs
npm run seo:audit
node scripts/build-static-output.mjs
