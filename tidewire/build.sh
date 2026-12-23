#!/bin/sh
# Bundles tidewire/src into tidewire/tidewire.bundle.js (three.js is the only dependency).
# Run from the repository root after `npm install`:  sh tidewire/build.sh
set -e
ESBUILD="${ESBUILD:-node_modules/.bin/esbuild}"
"$ESBUILD" tidewire/src/game.js --bundle --minify --format=iife --target=es2020 --outfile=tidewire/tidewire.bundle.js "$@"
