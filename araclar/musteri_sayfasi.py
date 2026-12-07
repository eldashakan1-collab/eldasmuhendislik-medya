"""eldaş mühendislik — müşteri onay sayfasını üretir.

Kullanım:
    python3 araclar/musteri_sayfasi.py [--onaysiz ID1,ID2,...] [--bugun YYYY-MM-DD]

Girdi:
  veri/icerik/<id>.json   takvimdeki içeriklerin aynası (DB'ye her yazışta güncellenir)
  veri/musteri.json       {"wa": "<sizin WhatsApp numaranız, ülke koduyla>", "hesap": "...", "slug": "...", "url": "..."}
  musteri-onay/sablon.html

Seçim: bugünden (Europe/Istanbul) itibaren durumu "bekliyor" ya da "revize" olanlar.
--onaysiz verilirse aynadaki durum yerine bu kimlikler esas alınır (DB'den okunan onaysız liste).

Çıktı: .musteri-onay/index.html ve .musteri-onay/medya/* (git'e girmez).
Son satırda yayın için JSON: {"files": [{"as", "path"}...], "remove": [...], "ids": [...]}
Yayın: publish_files (mode "patch"), files = yalnızca yeni/değişen dosyalar + index.html; remove = artık kullanılmayanlar.
"""
import datetime as dt
import hashlib
import json
import pathlib
import shutil
import subprocess
import sys
from zoneinfo import ZoneInfo

from PIL import Image

KOK = pathlib.Path(__file__).resolve().parent.parent
RAW = "https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/"
CIKTI = KOK / ".musteri-onay"
MEDYA = CIKTI / "medya"
AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
GUN = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]


def arg(ad):
    if ad in sys.argv:
        i = sys.argv.index(ad)
        return sys.argv[i + 1] if i + 1 < len(sys.argv) else ""
    return None


def webp(kaynak: pathlib.Path, hedef: pathlib.Path):
    if not hedef.exists() or hedef.stat().st_mtime < kaynak.stat().st_mtime:
        with Image.open(kaynak) as im:
            im.convert("RGB").save(hedef, "WEBP", quality=88, method=6)
    with Image.open(hedef) as im:
        return im.size


def kapak(video: pathlib.Path, hedef: pathlib.Path):
    if hedef.exists() and hedef.stat().st_mtime >= video.stat().st_mtime:
        return
    tmp = hedef.with_suffix(".png")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", "0.3", "-i", str(video), "-frames:v", "1", str(tmp)], check=True)
    with Image.open(tmp) as im:
        im.convert("RGB").save(hedef, "WEBP", quality=86, method=6)
    tmp.unlink()


def main():
    simdi = dt.datetime.now(ZoneInfo("Europe/Istanbul"))
    bugun = arg("--bugun") or simdi.date().isoformat()
    onaysiz = arg("--onaysiz")
    onaysiz = set(x.strip() for x in onaysiz.split(",") if x.strip()) if onaysiz is not None else None
    ayar = json.loads((KOK / "veri/musteri.json").read_text())

    secilen = []
    for p in sorted((KOK / "veri/icerik").glob("*.json")):
        it = json.loads(p.read_text())
        if it["tarih"] < bugun:
            continue
        if onaysiz is not None:
            if it["id"] not in onaysiz:
                continue
        elif it.get("durum") not in ("bekliyor", "revize"):
            continue
        secilen.append(it)
    secilen.sort(key=lambda x: x["tarih"] + x.get("saat", ""))

    MEDYA.mkdir(parents=True, exist_ok=True)
    kullanilan = set()
    veri = []
    for it in secilen:
        md = []
        for m in it.get("medya", []):
            yol = m["raw"][len(RAW):] if m["raw"].startswith(RAW) else None
            if not yol or not (KOK / yol).exists():
                sys.exit(f"medya bulunamadı: {it['id']} {m['raw']}")
            kaynak = KOK / yol
            if m.get("tip") == "video":
                hedef = MEDYA / kaynak.name
                if not hedef.exists() or hedef.stat().st_size != kaynak.stat().st_size:
                    shutil.copy2(kaynak, hedef)
                kp = MEDYA / (kaynak.stem + "-kapak.webp")
                kapak(kaynak, kp)
                kullanilan.update({hedef.name, kp.name})
                md.append({"src": "medya/" + hedef.name, "kapak": "medya/" + kp.name, "tip": "video", "alt": m.get("alt", "")})
            else:
                hedef = MEDYA / (kaynak.stem + ".webp")
                w, h = webp(kaynak, hedef)
                kullanilan.add(hedef.name)
                md.append({"src": "medya/" + hedef.name, "tip": "image", "alt": m.get("alt", ""), "w": w, "h": h})
        imza = hashlib.sha1(json.dumps([it.get("aciklama", ""), it.get("baslik", ""), [x["src"] for x in md]], ensure_ascii=False).encode()).hexdigest()[:10]
        veri.append({k: it.get(k, "") for k in ("id", "tarih", "saat", "tur", "baslik", "aciklama", "durum")} | {"medya": md, "imza": imza})

    gun_adi = GUN[simdi.weekday()]
    paket = {
        "guncelleme": f"{simdi.day} {AY[simdi.month - 1]} {simdi.year} {gun_adi} {simdi:%H:%M}",
        "wa": ayar.get("wa", ""),
        "hesap": ayar.get("hesap", "eldasmuhendislikk"),
        "icerik": veri,
    }
    js = json.dumps(paket, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    sablon = (KOK / "musteri-onay/sablon.html").read_text()
    logo = (KOK / "marka/isaret-path.txt").read_text().strip()
    html = sablon.replace("{{LOGO_D}}", logo).replace("<!--VERI-->", '<script type="application/json" id="veri">' + js + "</script>")
    (CIKTI / "index.html").write_text(html)

    eski = sorted(x.name for x in MEDYA.iterdir() if x.name not in kullanilan)
    for ad in eski:
        (MEDYA / ad).unlink()
    files = [{"as": "index.html", "path": str(CIKTI / "index.html")}] + [
        {"as": "medya/" + ad, "path": str(MEDYA / ad)} for ad in sorted(kullanilan)
    ]
    toplam = sum(pathlib.Path(f["path"]).stat().st_size for f in files)
    print(f"{len(veri)} içerik, {len(files)} dosya, {toplam / 1048576:.1f} MiB", file=sys.stderr)
    print(json.dumps({"files": files, "remove": ["medya/" + a for a in eski], "ids": [x["id"] for x in veri]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
