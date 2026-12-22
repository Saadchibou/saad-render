#!/bin/bash
set -e
PART=$1
TOTAL=11070
CHUNKS=20
CH=$(( (TOTAL + CHUNKS - 1) / CHUNKS ))
A=$(( PART * CH ))
B=$(( A + CH - 1 ))
if [ $B -ge $TOTAL ]; then B=$(( TOTAL - 1 )); fi
echo "satoshi chunk $PART frames $A-$B"
mkdir -p /tmp/engine
cat satoshi-pack/part-* | base64 -d | tar xzf - -C /tmp/engine
cd /tmp/engine/satoshi-engine
npm install --no-audit --no-fund
npx remotion render src/index.ts SatoshiDoc "/tmp/chunk-$PART.mp4" --frames=$A-$B --scale=1 --codec=h264 --crf=18 --concurrency=4 --timeout=240000
mkdir -p "$GITHUB_WORKSPACE/out"
cp "/tmp/chunk-$PART.mp4" "$GITHUB_WORKSPACE/out/chunk-$PART.mp4"
ls -lh "$GITHUB_WORKSPACE/out"
