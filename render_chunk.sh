#!/bin/bash
PART=$1
mkdir -p out
if [ "$PART" != "0" ]; then echo skip > out/skip.txt; exit 0; fi
exec > >(tee out/log.txt) 2>&1
set -x
python3 --version; pip --version
pip install whisperx 2>&1 | tail -20
base64 -d whisperx-test/xray.mp3.b64 > xray.mp3
whisperx xray.mp3 --model base --language ar --device cpu --compute_type int8 --output_dir out --output_format all
ls -lh out
exit 0
