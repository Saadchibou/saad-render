#!/bin/bash
set -e
PART=$1
mkdir -p out
case $PART in
  0) NAME=constantinople-hook; PROJECT=examples/constantinople-hook-ar/project.json;;
  1) NAME=babylon-investigation; PROJECT=examples/babylon-investigation-ar/project.json;;
  2) NAME=yarmouk; PROJECT=examples/yarmouk-ar/project.json;;
  *) echo "part $PART idle for madar trial"; echo idle > "out/idle-$PART.txt"; exit 0;;
esac
echo "madar trial $NAME on $(nproc) cores"
node --version
which google-chrome || which chromium || which chromium-browser
mkdir -p madar
cat madar-pack/part-* | base64 -d | tar xzf - -C madar
cd madar
npm install --no-audit --no-fund
export MADAR_BROWSER=/usr/bin/google-chrome
node scripts/check.mjs || true
mkdir -p out
node scripts/build.mjs --project "$PROJECT" --mode fast --out "out/${NAME}-trial.mp4" --no-open
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate -of default=noprint_wrappers=1 "out/${NAME}-trial.mp4"
cp "out/${NAME}-trial.mp4" "$GITHUB_WORKSPACE/out/"
ls -lh "$GITHUB_WORKSPACE/out"
