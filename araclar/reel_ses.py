"""Eldaş Mühendislik — Reels seslendirme miksi.

Süreler:  python3 araclar/reel_ses.py sure reels/ses/<ad>
          → her N.wav için baştaki/sondaki sessizlik kırpılmış süre (saniye).
Miks:     python3 araclar/reel_ses.py miks /tmp/<ad>-sessiz.mp4 reels/<ad>.cue.json reels/ses/<ad> 0.3,3.4,... reels/<ad>.mp4
          → replikler (1.wav, 2.wav, … sırayla) verilen saniyelere adelay ile konur, ses yolu loudnorm I=-17 TP=-2;
            efekt (araclar/sfx.py) volume 0.6 + sidechaincompress (konuşma altında kısılır);
            toplam loudnorm I=-17 TP=-1.5 + alimiter 0.95, 48 kHz AAC 160k. Görüntü kopyalanır.
"""
import json
import pathlib
import subprocess
import sys

KIRP = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse")


def sure_al(yol: pathlib.Path) -> float:
    tmp = f"/tmp/kirp_{yol.parent.name}_{yol.stem}.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(yol), "-af", KIRP, "-ar", "48000", tmp], check=True)
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", tmp],
                         capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def replikler(klasor: pathlib.Path):
    return sorted(klasor.glob("[0-9]*.wav"), key=lambda p: int(p.stem))


def main() -> None:
    mod = sys.argv[1]
    if mod == "sure":
        k = pathlib.Path(sys.argv[2])
        print(json.dumps({p.stem: round(sure_al(p), 2) for p in replikler(k)}))
        return
    video, cue, klasor, zamanlar, cikti = sys.argv[2:7]
    klasor = pathlib.Path(klasor)
    zam = [float(x) for x in zamanlar.split(",")]
    dosyalar = replikler(klasor)
    assert len(dosyalar) == len(zam), f"{len(dosyalar)} replik, {len(zam)} zaman"
    sure = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                                capture_output=True, text=True, check=True).stdout.strip())
    sfx = f"/tmp/{klasor.name}-sfx.wav"
    subprocess.run(["python3", str(pathlib.Path(__file__).parent / "sfx.py"), cue, sfx], check=True)
    args = ["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", sfx]
    for d in dosyalar:
        args += ["-i", str(d)]
    fc = []
    for i, t in enumerate(zam):
        ms = int(round(t * 1000))
        fc.append(f"[{i + 2}:a]{KIRP},aresample=48000,aformat=channel_layouts=mono,adelay={ms}|{ms}[v{i}]")
    fc.append("".join(f"[v{i}]" for i in range(len(zam))) + f"amix=inputs={len(zam)}:normalize=0,"
              f"loudnorm=I=-17:TP=-2,aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={sure}[ses]")
    fc.append("[ses]asplit=2[ses1][anahtar]")
    fc.append(f"[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.6,apad=whole_dur={sure}[ef]")
    fc.append("[ef][anahtar]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[efk]")
    fc.append(f"[ses1][efk]amix=inputs=2:normalize=0,loudnorm=I=-17:TP=-1.5,alimiter=limit=0.95,"
              f"aresample=48000,atrim=0:{sure}[son]")
    args += ["-filter_complex", ";".join(fc), "-map", "0:v", "-map", "[son]", "-c:v", "copy",
             "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", cikti]
    subprocess.run(args, check=True)
    print(cikti)


if __name__ == "__main__":
    main()
