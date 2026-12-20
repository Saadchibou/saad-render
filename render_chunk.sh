#!/bin/bash
set -e
PART=$1; CHUNKS=$2
mkdir -p out
echo "chunk $PART of $CHUNKS on $(nproc) cores"
time ffmpeg -y -f lavfi -i testsrc2=size=1080x1920:rate=30:duration=10 -c:v libx264 -preset medium -pix_fmt yuv420p out/chunk-$PART.mp4





