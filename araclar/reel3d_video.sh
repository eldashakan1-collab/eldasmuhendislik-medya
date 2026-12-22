#!/bin/bash
# Kullanım: araclar/reel3d_video.sh <ad>   → reels/<ad>-3d.mp4 (görüntü 3D kabuktan, ses reels/<ad>.mp4'ten aynen)
set -e
cd "$(dirname "$0")/.."
python3 araclar/reel3d.py reels/3d/$1.json >/dev/null
python3 araclar/reel_build.py reels/$1-3d.html video /tmp/$1-3d-sessiz.mp4
ffmpeg -y -loglevel error -i /tmp/$1-3d-sessiz.mp4 -i reels/$1.mp4 -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reels/$1-3d.mp4
echo "reels/$1-3d.mp4"
