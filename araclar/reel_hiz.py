"""Eldaş Mühendislik — 3D Reels'i hızlandırır (kural 72: ~20 sn, en çok 30 sn).

plan:  python3 araclar/reel_hiz.py plan <ad> <tempo> [bosluk] [kuyruk]
       → reels/3d/<ad>.json içindeki `vo` ([[wav no, eski başlangıç, eski süre]...]) ve `sure0` üzerinden
         `hiz` = {tempo, sure, KN: [[yeni sn, eski sn]...], bas: [yeni başlangıçlar]} hesaplar. Sahne kodu değişmez:
         kabuk setT(yeni) çağrısını KN ile eski tasarım zamanına çevirir.
ses:   python3 araclar/reel_hiz.py ses <ad> <sessiz.mp4> <cikti.mp4>
       → replikleri perdeyi bozmadan hızlandırır (atempo), efektleri yeni zamana taşır, reel_ses miksini yapar.
"""
import json, pathlib, subprocess, sys
KOK = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "araclar"))
from reel_ses import KIRP


def main():
    mod, ad = sys.argv[1:3]
    p = KOK / f"reels/3d/{ad}.json"
    c = json.loads(p.read_text())
    if mod == "plan":
        tempo, bos = float(sys.argv[3]), float(sys.argv[4]) if len(sys.argv) > 4 else .12
        kuyruk = float(sys.argv[5]) if len(sys.argv) > 5 else .6
        KN, u, bas = [[0, 0]], .2, []
        for i, (no, t0, L) in enumerate(c["vo"]):
            bas.append(round(u, 3))
            KN.append([round(u, 3), t0])
            KN.append([round(u + L / tempo, 3), round(t0 + L, 3)])
            u += L / tempo + bos
        sure = round((u - bos + kuyruk) * 30) / 30
        KN.append([round(sure, 3), max(c["sure0"], KN[-1][1] + .3)])
        assert sure < 30
        c["hiz"] = {"tempo": tempo, "sure": round(sure, 3), "KN": KN, "bas": bas}
        c["sure"] = round(sure, 3)
        p.write_text(json.dumps(c, ensure_ascii=False))
        print(ad, sure)
        return
    video, cikti = sys.argv[3:5]
    h = c["hiz"]
    d = pathlib.Path("/tmp/hiz") / ad
    d.mkdir(parents=True, exist_ok=True)
    for f in d.glob("*.wav"): f.unlink()
    for i, (no, _, _) in enumerate(c["vo"]):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(KOK / f"reels/ses/{ad}/{no}.wav"), "-af",
                        f"{KIRP},atempo={h['tempo']}", "-ar", "48000", str(d / f"{i + 1}.wav")], check=True)

    def ters(t):
        KN = h["KN"]
        for (a, x), (b, y) in zip(KN, KN[1:]):
            if t <= y: return a + (b - a) * max(0, t - x) / max(1e-6, y - x)
        return KN[-1][0]
    cue = json.loads((KOK / f"reels/{ad}.cue.json").read_text())
    cue["duration"] = h["sure"]
    for e in cue.get("events", []) + cue.get("ambient", []):
        for k in ("t", "t0", "t1", "start", "end"):
            if k in e: e[k] = round(ters(e[k]), 3)
    q = d / "cue.json"; q.write_text(json.dumps(cue))
    subprocess.run([sys.executable, str(KOK / "araclar/reel_ses.py"), "miks", video, str(q), str(d),
                    ",".join(map(str, h["bas"])), cikti], check=True)


main()
