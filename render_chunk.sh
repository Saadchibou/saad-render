#!/bin/bash
set -e
PART=$1
# 20 machines: map part -> reel chunk
case $PART in
 0) REEL=reel-01-dna; C=0; N=3;; 1) REEL=reel-01-dna; C=1; N=3;; 2) REEL=reel-01-dna; C=2; N=3;;
 3) REEL=reel-02-galileo; C=0; N=3;; 4) REEL=reel-02-galileo; C=1; N=3;; 5) REEL=reel-02-galileo; C=2; N=3;;
 6) REEL=reel-03-nuclear; C=0; N=2;; 7) REEL=reel-03-nuclear; C=1; N=2;;
 8) REEL=reel-05-xray; C=0; N=2;; 9) REEL=reel-05-xray; C=1; N=2;;
 10) REEL=reel-06-heart-transplant; C=0; N=3;; 11) REEL=reel-06-heart-transplant; C=1; N=3;; 12) REEL=reel-06-heart-transplant; C=2; N=3;;
 13) REEL=reel-08-sound-barrier; C=0; N=3;; 14) REEL=reel-08-sound-barrier; C=1; N=3;; 15) REEL=reel-08-sound-barrier; C=2; N=3;;
 16) REEL=reel-09-hubble; C=0; N=2;; 17) REEL=reel-09-hubble; C=1; N=2;;
 18) REEL=reel-10-curie; C=0; N=2;; 19) REEL=reel-10-curie; C=1; N=2;;
esac
sudo apt-get update -qq && sudo apt-get install -y -qq fonts-noto-core fonts-noto-extra unzip
pip install -q pillow numpy
curl -L -o /tmp/inputs.zip "https://muse.ai/files/1532920213240977/1578229587446386/1674o9q9fd9bn0u1v056h98k/inputs.zip"
cd "$HOME" && unzip -q -o /tmp/inputs.zip
cd "$HOME/workspace/insta-arabic"
python3 build_ar.py $REEL chunk $C $N
mkdir -p "$GITHUB_WORKSPACE/out"
cp "$HOME/workspace/insta-arabic/$REEL/chunks/chunk$C.mp4" "$GITHUB_WORKSPACE/out/${REEL}-chunk$C.mp4"
ls -lh "$GITHUB_WORKSPACE/out"
