#!/bin/bash
set -e
PART=$1
mkdir -p out
echo "madar 20-machine trial, part $PART on $(nproc) cores"
node --version
which google-chrome || which chromium || which chromium-browser
mkdir -p madar
cat madar-pack/part-* | base64 -d | tar xzf - -C madar
cd madar && npm install --no-audit --no-fund && cd ..
export MADAR_BROWSER=/usr/bin/google-chrome
node madar-chunk.mjs "$PART"
ls -lh out
