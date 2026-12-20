#!/usr/bin/env bash
# Episode 3 v4: 1560 frames @30fps, 10 chunks of 156 frames.
# Existing workflow matrix is 0..19; parts 10..19 skip. $2 ignored.
set -euo pipefail
PART=$1; TOTAL_CHUNKS=10; TOTAL_FRAMES=1560
case "${GITHUB_REF:-}" in refs/heads/output-*) echo "output branch, skipping"; mkdir -p out; echo skip > out/skip.txt; exit 0;; esac
mkdir -p out
if [ "$PART" -ge 10 ]; then echo "part $PART unused, skipping"; echo skip > out/skip.txt; exit 0; fi
PER=$(( TOTAL_FRAMES / TOTAL_CHUNKS ))
A=$(( PART * PER )); B=$(( A + PER - 1 ))
echo "chunk $PART frames $A-$B"
node --version; nproc
npm install --no-audit --no-fund playwright@1.66.0
npx playwright install --with-deps chromium
mkdir -p frames
node render.mjs frames "$A-$B"
# black-frame guard: every frame must be a real render (>50KB), retry once
for f in $(seq $A $B); do
  p=$(printf "frames/f%04d.jpg" $f)
  if [ ! -s "$p" ] || [ "$(stat -c%s "$p")" -lt 50000 ]; then echo "retry black/missing $f"; rm -f "$p"; node render.mjs frames "$f"; fi
  [ "$(stat -c%s "$p")" -ge 50000 ] || { echo "STILL BLACK $f"; exit 1; }
done
ffmpeg -v error -y -framerate 30 -start_number $A -i frames/f%04d.jpg -frames:v $PER \
  -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -preset medium -crf 12 -pix_fmt yuv420p \
  "out/chunk-$PART.mp4"
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,nb_frames -of compact "out/chunk-$PART.mp4"
sha256sum "out/chunk-$PART.mp4" > out/sha256.txt
# Return chunk via a dedicated branch (split+base64) so it can be retrieved
# through the contents API; artifact upload remains as backup.
mkdir -p output
split -b 500000 -d -a 3 "out/chunk-$PART.mp4" output/part-
for p in output/part-*; do base64 -w 76 "$p" > "$p.b64"; rm "$p"; done
cp out/sha256.txt output/sha256.txt
git config user.name "render-bot"
git config user.email "render-bot@users.noreply.github.com"
git checkout --orphan "output-$PART"
git rm -rf --cached . >/dev/null 2>&1 || true
git add output
git commit -m "chunk $PART output parts"
if git push -f origin "output-$PART"; then echo "PUSHED output-$PART"; else echo "PUSH FAILED output-$PART (artifact fallback)"; fi
