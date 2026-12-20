"""eldaş mühendislik — akıllı yayın planı (7 Aralık 2026, kullanıcı kararı).

Her akışta (Reels · Gönderi · Story) seriler sıklıklarına göre EŞİT ARALIKLA dağıtılır:
  - Aralık = 7 / haftalık gün (Ayda 1 → 30 gün, 2 haftada 1 → 14, haftada 1 → 7, haftada 2 → 3,5 …).
  - Serinin son içeriği varsa sıradaki = son + aralık.
  - Hiç içeriği olmayan (yeni) seri: aynı akıştaki benzer sıklıklı serilerin ("akranlar": aralığı en az yarısı kadar
    olanlar) tarihlerinden EN UZAK güne başlar. Ör. iki "Ayda 1" seri ~15 gün arayla düşer; 2 gün arayla değil.
  - Hedef gün akışın slot tablosundaki (OTOMASYON.md) en yakın uygun güne oturtulur; aynı akışta aynı güne iki
    içerik konmaz (en yakın boş güne kayar). Bugün ve geçmiş kullanılmaz.
  - "Özel günler" (haftalik -1) ve pasif seriler plana girmez.

Kullanım:
    python3 araclar/plan.py veri/seriler.json [--bugun 2026-12-07] [--ufuk 30]
veri/seriler.json: [{"id","baslik","akis": "reels|gonderi|story","haftalik","aktif","olusturma","tur"(gönderi: gonderi|karusel|hepsi)}]
İçerikler veri/icerik/*.json aynasından okunur (tarih, saat, tur, seri).
Çıktı: bugünden ufka kadar planlanan, henüz içeriği olmayan slotlar (tarih, saat, akış, tür, seri) ve seri özeti.
"""
import datetime as dt
import json
import pathlib
import sys

KOK = pathlib.Path(__file__).resolve().parent.parent
# Pazartesi=0 … Pazar=6
SLOT = {
    "REEL": [(5, "10:00"), (2, "19:00"), (0, "19:00"), (4, "19:00"), (6, "11:00"), (1, "19:00"), (3, "12:00")],
    "POST": [(1, "10:00"), (0, "10:00"), (3, "10:00"), (6, "12:00"), (2, "10:00"), (5, "13:00"), (4, "13:00")],
    "KARUSEL": [(4, "10:00"), (2, "13:00"), (0, "13:00"), (6, "15:00"), (1, "13:00"), (3, "13:00"), (5, "15:00")],
    "STORY": [(3, "19:00"), (0, "19:30"), (5, "19:00"), (1, "19:30"), (6, "19:00"), (2, "21:00"), (4, "21:00")],
}
HAZIRLIK = 3
# Kullanıcı kuralı (20.12): aynı serinin iki paylaşımı arasında EN AZ bu kadar gün olur (art arda paylaşımı önler).
EN_AZ = {1.0: 5, 0.5: 10, 0.33: 15, 0.25: 20, 0.15: 35}


def en_az(h):
    h = float(h)
    return EN_AZ.get(h, max(1, int(7 / h * 0.6)))  # yeni seri en erken bugün+3 (hazırlık ve onay payı)
GUN = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]


def arg(ad, vars_=None):
    return sys.argv[sys.argv.index(ad) + 1] if ad in sys.argv else vars_


def akis_of(it):
    return {"REEL": "reels", "STORY": "story"}.get(it.get("tur"), "gonderi")


def main():
    bugun = dt.date.fromisoformat(arg("--bugun", dt.date.today().isoformat()))
    ufuk = int(arg("--ufuk", "30"))
    son_gun = bugun + dt.timedelta(days=ufuk)
    seriler = json.loads(pathlib.Path(sys.argv[1]).read_text())
    icerik = [json.loads(p.read_text()) for p in (KOK / "veri/icerik").glob("*.json")]

    dolu = {}  # (akis, tarih) -> True
    son = {}   # seri -> son içerik tarihi
    for it in icerik:
        d = dt.date.fromisoformat(it["tarih"])
        dolu[(akis_of(it), d)] = True
        if it.get("seri"):
            son[it["seri"]] = max(son.get(it["seri"], d), d)

    aktif = [s for s in seriler if s.get("aktif", True) is not False and float(s.get("haftalik", 1)) > 0]
    for s in aktif:
        s["aralik"] = {0.15: 45.0, 0.25: 30.0, 0.33: 21.0}.get(float(s["haftalik"]), 7.0 / float(s["haftalik"]))

    hedef = {}  # seri -> [tarih, …] (ham hedef günler)
    olaylar = {"reels": [], "gonderi": [], "story": []}  # (tarih, aralık)
    # 1) içeriği olan seriler: son + aralık zinciri
    for s in sorted(aktif, key=lambda x: x.get("olusturma", "")):
        if s["id"] in son:
            t, lst = son[s["id"]], []
            while True:
                t = t + dt.timedelta(days=s["aralik"])
                if t > son_gun + dt.timedelta(days=60):  # akran hesabı için ufkun ötesi de
                    break
                lst.append(t)
            hedef[s["id"]] = lst
            olaylar[s["akis"]] += [(son[s["id"]], s["aralik"])] + [(x, s["aralik"]) for x in lst]
    # 2) yeni seriler: akranlardan en uzak başlangıç
    for s in sorted([x for x in aktif if x["id"] not in son], key=lambda x: x.get("olusturma", "")):
        akran = [d for d, a in olaylar[s["akis"]] if a >= s["aralik"] / 2]
        aday = [bugun + dt.timedelta(days=k) for k in range(HAZIRLIK, HAZIRLIK + max(2, int(round(s["aralik"]))))]
        en_iyi = max(aday, key=lambda d: (min([abs((d - x).days) for x in akran] or [999]), -d.toordinal()))
        lst, t = [], en_iyi
        while t <= son_gun + dt.timedelta(days=60):
            lst.append(t)
            t = t + dt.timedelta(days=s["aralik"])
        hedef[s["id"]] = lst
        olaylar[s["akis"]] += [(x, s["aralik"]) for x in lst]

    # 3) slota oturt
    plan = []
    for s in aktif:
        for t in hedef.get(s["id"], []):
            if t <= bugun or t > son_gun:
                continue
            if any(abs((t - dt.date.fromisoformat(it["tarih"])).days) < s["aralik"] / 2 and it.get("seri") == s["id"] for it in icerik):
                continue  # bu hedefin içeriği zaten var
            tur = {"reels": "REEL", "story": "STORY"}.get(s["akis"]) or {"karusel": "KARUSEL"}.get(s.get("tur"), "POST")
            gunler = {g: saat for g, saat in SLOT[tur]}
            for fark in sorted(range(-3, 8), key=lambda x: (abs(x), x)):
                d = t + dt.timedelta(days=fark)
                ayni = [dt.date.fromisoformat(it["tarih"]) for it in icerik if it.get("seri") == s["id"]] + \
                       [dt.date.fromisoformat(p["tarih"]) for p in plan if p["seri"] == s["id"]]
                if any(abs((d - x).days) < en_az(s["haftalik"]) for x in ayni):
                    continue
                if d >= bugun + dt.timedelta(days=HAZIRLIK) and d.weekday() in gunler and not dolu.get((s["akis"], d)):
                    dolu[(s["akis"], d)] = True
                    plan.append({"tarih": d.isoformat(), "saat": gunler[d.weekday()], "akis": s["akis"], "tur": tur,
                                 "seri": s["id"], "baslik": s.get("baslik", "")})
                    break
    plan.sort(key=lambda x: (x["tarih"], x["saat"]))
    for p in plan:
        d = dt.date.fromisoformat(p["tarih"])
        print(f'{p["tarih"]} {GUN[d.weekday()]} {p["saat"]} · {p["akis"]:7} · {p["tur"]:7} · {p["baslik"]}')
    print("\nSeri özeti:")
    for s in aktif:
        sn = son.get(s["id"])
        sira = next((p["tarih"] for p in plan if p["seri"] == s["id"]), "-")
        print(f'  {s["akis"]:7} {s.get("baslik",""):28} aralık {s["aralik"]:.1f} gün · son {sn or "yok"} · sıradaki {sira}')


if __name__ == "__main__":
    main()
