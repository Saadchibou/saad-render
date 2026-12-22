#!/bin/bash
set -ex
PART=$1
mkdir -p out
if [ "$PART" != "0" ]; then echo skip > out/skip.txt; exit 0; fi
pip install -q whisperx
base64 -d whisperx-test/xray.mp3.b64 > xray.mp3
whisperx xray.mp3 --model base --language ar --device cpu --compute_type int8 --output_dir out --output_format all
ls -lh out
head -c 3000 out/xray.json
