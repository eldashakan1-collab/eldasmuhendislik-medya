"""Montaj serisi: seslendirme satırlarını ve efekt katmanını karıştırıp sessiz videoya ekler.

Kullanım: python3 araclar/montaj_ses.py reels/montaj-2.json /tmp/montaj-2-sfx.wav /tmp/montaj-2-sessiz.mp4 reels/montaj-2-r1.mp4
Ayar dosyasındaki "ses": {"klasor": …, "zaman": [satır başlangıçları, sn]} — satırlar 1.wav, 2.wav … sırasıyla.
Karışım: seslendirme highpass + kompresör + loudnorm (−15 LUFS); efektler −24 LUFS, seslendirme altında kısılır
(sidechain); limitör. Bölüm 1 (r3) ile aynı ayar, sonuç ≈ −14 LUFS.
"""
import json
import subprocess
import sys

ayar = json.load(open(sys.argv[1], encoding="utf-8"))
sfx, sessiz, cikti = sys.argv[2], sys.argv[3], sys.argv[4]
ses = ayar["ses"]
sure = float(ayar["sure"])
girdi, filtre = [], []
for i, t in enumerate(ses["zaman"]):
    girdi += ["-i", f"{ses['klasor']}/{i + 1}.wav"]
    ms = int(round(t * 1000))
    filtre.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=mono,adelay={ms}:all=1[v{i}]")
n = len(ses["zaman"])
girdi += ["-i", sfx, "-i", sessiz]
filtre.append("".join(f"[v{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0:duration=longest,"
              f"apad=whole_dur={sure},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,"
              "loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000,asplit=2[vo][vosc]")
filtre.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=mono,loudnorm=I={ses.get('efekt', -24)}:TP=-6,aresample=48000[sf]")
filtre.append("[sf][vosc]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[sfd]")
filtre.append(f"[vo][sfd]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89,atrim=0:{sure},"
              "aformat=channel_layouts=stereo[a]")
komut = ["ffmpeg", "-y", "-loglevel", "error", *girdi, "-filter_complex", ";".join(filtre),
         "-map", f"{n + 1}:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-t", str(sure), "-movflags", "+faststart", cikti]
subprocess.run(komut, check=True)
olc = subprocess.run(["ffmpeg", "-hide_banner", "-i", cikti, "-af", "ebur128", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ozet = [s.strip() for s in olc.splitlines() if s.strip().startswith(("I:", "LRA:", "Peak:"))]
print(cikti, " ".join(ozet[-3:]))
