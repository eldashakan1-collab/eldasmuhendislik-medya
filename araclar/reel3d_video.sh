#!/bin/bash
# Kullanım: araclar/reel3d_video.sh <ad>   → reels/<ad>-3d.mp4
# json'da `hiz` varsa (reel_hiz.py plan) ses yeni zamana göre yeniden mikslenir; yoksa reels/<ad>.mp4'teki ses kopyalanır.
set -e
cd "$(dirname "$0")/.."
python3 araclar/reel3d.py reels/3d/$1.json >/dev/null
python3 araclar/reel_build.py reels/$1-3d.html video /tmp/$1-3d-sessiz.mp4
if grep -q '"hiz"' reels/3d/$1.json; then
  python3 araclar/reel_hiz.py ses $1 /tmp/$1-3d-sessiz.mp4 reels/$1-3d.mp4
else
  ffmpeg -y -loglevel error -i /tmp/$1-3d-sessiz.mp4 -i reels/$1.mp4 -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart reels/$1-3d.mp4
fi
echo "reels/$1-3d.mp4"
