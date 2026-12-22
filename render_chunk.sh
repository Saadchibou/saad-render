#!/bin/bash
PART=$1
mkdir -p out
if [ "$PART" != "0" ]; then echo skip > out/skip.txt; exit 0; fi
exec > >(tee out/log.txt) 2>&1
set -x
curl -LsSf https://astral.sh/uv/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
uv python install 3.12
uv venv --python 3.12 /tmp/wxvenv
uv pip install --python /tmp/wxvenv/bin/python whisperx
base64 -d whisperx-test/xray.mp3.b64 > xray.mp3
/tmp/wxvenv/bin/whisperx xray.mp3 --model base --language ar --device cpu --compute_type int8 --output_dir out --output_format all
ls -lh out
exit 0
