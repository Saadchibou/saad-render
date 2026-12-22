#!/bin/bash
set -ex
PART=$1
REEL=$(cat reel.txt)
sudo apt-get update -qq && sudo apt-get install -y -qq fonts-noto-core fonts-noto-extra unzip > /dev/null
pip install -q pillow numpy
curl -sL -o /tmp/inputs.zip "https://muse.ai/files/1532920213240977/2229167051015241/y8i5gyvudrkbxxrpg2e3ynlp/inputs.zip"
mkdir -p "$HOME/workspace" && cd "$HOME/workspace" && unzip -q -o /tmp/inputs.zip
cd "$HOME/workspace/insta-arabic"
python3 build_ar.py "batch2/$REEL" chunk $PART 20
mkdir -p "$GITHUB_WORKSPACE/out"
cp "$HOME/workspace/insta-arabic/batch2/$REEL/chunks/chunk$PART.mp4" "$GITHUB_WORKSPACE/out/${REEL}-chunk$PART.mp4"
