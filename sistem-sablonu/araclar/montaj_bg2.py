"""Montaj serisi (bölüm 2 ve sonrası): aşama karelerinden "kendi kendine kurulan oda" arka plan videosu.

Bölüm 1'deki montaj_bg.py'nin ayarla çalışan genel hâli. Her geçişte bir sonraki kare, değişen bölgede
bir sıra haritasıyla (order) açılır; sıra haritasının biçimi bölüm ayar dosyasında geçiş başına seçilir.

Kullanım: python3 araclar/montaj_bg2.py reels/montaj-2.json /tmp/montaj-2-bg.mp4
Ayar dosyası (JSON):
  klasor   : aşama kareleri (0.jpg … N.jpg, 1080x1920)
  sure     : video süresi (sn)
  plan     : [[başlangıç, bitiş], …]  geçiş k: k.jpg → (k+1).jpg
  zemin_y  : arka duvar ile zeminin birleştiği çizgi (orta sütun, piksel)
  zum      : {"merkez": [x, y], "oran": 0.06}  yavaş yakınlaşma
  gecisler : her geçiş için {"mod": …, …}
     dokul        söküm: duvarlar yukarıdan dökülür, zemin önden arkaya temizlenir (tüm kare)
     hat          kaynak [x, y] noktasından değişen bölge boyunca yol mesafesiyle büyür
                  (kombi önce belirir, borular ondan uzar; kopuk parçalar boşluğu pahalı geçer)
     nesne        değişen bölgenin parçaları sırayla (sira: "x" | "-x" | "y" | "kaynak") kendi
                  merkezlerinden açılır (petekler, dolaplar)
     radyal       kaynak noktadan yayılır (şap, boya), değişen bölgede
     yukaridan    değişen bölge yukarıdan aşağı
     duvar_zemin  tüm kare: duvarlar yukarıdan aşağı sıva/boya, sonra zemin sıra sıra (parke)
     isik         tüm kare: ışık kaynak noktadan yayılır, eşyalar belirir
"""
import json
import subprocess
import sys

import cv2
import numpy as np
from skimage.graph import MCP_Geometric

W, H, FPS = 1080, 1920, 30
LW, LH = 270, 480
SX = W / LW
SOFT = 0.045

ayar = json.load(open(sys.argv[1], encoding="utf-8"))
cikti = sys.argv[2]
klasor = ayar["klasor"]
PLAN = ayar["plan"]
SURE = float(ayar["sure"])
N = len(PLAN)
K = [cv2.imread(f"{klasor}/{i}.jpg") for i in range(N + 1)]
for i, k in enumerate(K):
    assert k is not None and k.shape[:2] == (H, W), f"{klasor}/{i}.jpg 1080x1920 olmalı"
fy = ayar.get("zemin_y", 1215) / SX
yy, xx = np.mgrid[0:LH, 0:LW].astype(np.float32)


def kucuk(im):
    return cv2.resize(im, (LW, LH), interpolation=cv2.INTER_AREA)


def fark(a, b, esik=26):
    """Değişen bölge (LW x LH). İnce borular kaybolmasın diye fark yarım çözünürlükte bulunur,
    sonra 'en az bir piksel değişti' kuralıyla küçültülür."""
    ya = cv2.GaussianBlur(cv2.resize(a, (W // 2, H // 2), interpolation=cv2.INTER_AREA), (3, 3), 0)
    yb = cv2.GaussianBlur(cv2.resize(b, (W // 2, H // 2), interpolation=cv2.INTER_AREA), (3, 3), 0)
    d = (cv2.absdiff(ya, yb).max(2) > esik).astype(np.uint8)
    m = (cv2.resize(d.astype(np.float32), (LW, LH), interpolation=cv2.INTER_AREA) > 0.04).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return cv2.dilate(m, np.ones((3, 3), np.uint8)).astype(bool)


def buyut(o):
    return cv2.resize(o.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)


def gurultu(seed, olcek=24):
    r = np.random.default_rng(seed).random((LH // olcek + 2, LW // olcek + 2)).astype(np.float32)
    return cv2.resize(r, (LW, LH), interpolation=cv2.INTER_CUBIC)


def esitle(v):
    """Sıra eşitleme: değerleri 0–1 arasında eşit aralıklı sıraya çevirir (sabit hızla açılır)."""
    if len(v) < 2:
        return np.zeros_like(v)
    return np.argsort(np.argsort(v)).astype(np.float32) / (len(v) - 1)


def nokta(g):
    return np.array(g["kaynak"], np.float32) / SX


def o_dokul(A, B, g, D):
    o = np.zeros((LH, LW), np.float32)
    ust = yy < fy
    o[ust] = 0.6 * (yy[ust] / fy) + 0.12 * gurultu(11, 10)[ust]
    o[~ust] = 0.42 + 0.5 * (1 - (yy[~ust] - fy) / (LH - fy)) + 0.08 * gurultu(13, 10)[~ust]
    return (o - o.min()) / (o.max() - o.min())


def o_hat(A, B, g, D):
    px, py = nokta(g)
    maliyet = np.where(D, 1.0, float(g.get("bosluk", 25.0)))
    m = MCP_Geometric(maliyet)
    dist, _ = m.find_costs([(int(np.clip(py, 0, LH - 1)), int(np.clip(px, 0, LW - 1)))])
    o = np.full((LH, LW), -1, np.float32)
    o[D] = esitle(dist[D].astype(np.float32))
    return o


def o_nesne(A, B, g, D):
    m = cv2.morphologyEx(D.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, st, mer = cv2.connectedComponentsWithStats(m)
    parca = [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] >= g.get("en_kucuk", 40)]
    sira = g.get("sira", "x")
    if sira == "kaynak":
        px, py = nokta(g)
        anahtar = lambda i: np.hypot(mer[i][0] - px, mer[i][1] - py)
    elif sira == "-x":
        anahtar = lambda i: -mer[i][0]
    elif sira == "y":
        anahtar = lambda i: mer[i][1]
    else:
        anahtar = lambda i: mer[i][0]
    parca.sort(key=anahtar)
    o = np.full((LH, LW), -1, np.float32)
    if not parca:
        return o
    ust = g.get("ortusme", 0.35)
    dilim = 1.0 / (len(parca) - (len(parca) - 1) * ust)
    for j, i in enumerate(parca):
        bol = lab == i
        cx, cy = mer[i]
        r = np.hypot(xx - cx, yy - cy)
        bas = j * dilim * (1 - ust)
        o[bol] = bas + dilim * esitle(r[bol])
    # küçük kırıntılar en sonda
    kalan = D & (o < 0)
    o[kalan] = 0.98
    return o


def o_radyal(A, B, g, D):
    px, py = nokta(g)
    r = np.hypot((xx - px) * g.get("x_carp", 1.0), (yy - py) * g.get("y_carp", 1.0))
    o = np.full((LH, LW), -1, np.float32)
    v = r[D] + g.get("gurultu", 0.12) * r[D].max() * gurultu(5, 16)[D]
    o[D] = esitle(v)
    return o


def o_yukaridan(A, B, g, D):
    o = np.full((LH, LW), -1, np.float32)
    o[D] = esitle(yy[D] + 0.08 * LH * gurultu(7, 12)[D])
    return o


def o_duvar_zemin(A, B, g, D):
    b = kucuk(B).astype(int)
    ahsap = (b[..., 2] - b[..., 0] > 30) & (b[..., 2] > 105) & (yy > fy - 10)
    ahsap = cv2.morphologyEx(ahsap.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)).astype(bool)
    if ahsap.sum() < 0.05 * LW * (LH - fy):
        ahsap = yy > fy
    else:
        # zemin = her sütunda ilk ahşap pikselden aşağısı (açık renkli tahtalar da zemine katılır)
        ahsap = np.maximum.accumulate(ahsap.astype(np.uint8), axis=0).astype(bool) & (yy > fy - 12)
    o = np.zeros((LH, LW), np.float32)
    duvar = ~ahsap
    o[duvar] = 0.48 * (yy[duvar] / fy).clip(0, 1) + 0.04 * gurultu(7, 12)[duvar]
    sira_n = g.get("sira", 11)
    t = ((yy - fy) / (LH - fy)).clip(0, 1)
    sira = np.floor(np.sqrt(t) * sira_n)
    kaydir = (xx / LW + (sira % 2) * 0.5) % 1.0
    o[ahsap] = 0.52 + 0.46 * ((sira[ahsap] + kaydir[ahsap] * 0.9) / sira_n)
    return o


def o_isik(A, B, g, D):
    px, py = nokta(g)
    o = np.hypot((xx - px) * 1.1, yy - py)
    o = 0.85 * o / o.max() + 0.15 * gurultu(17, 14)
    return (o - o.min()) / (o.max() - o.min())


MODLAR = {"dokul": o_dokul, "hat": o_hat, "nesne": o_nesne, "radyal": o_radyal,
          "yukaridan": o_yukaridan, "duvar_zemin": o_duvar_zemin, "isik": o_isik}

GECIS = []
for k, g in enumerate(ayar["gecisler"]):
    A, B = K[k], K[k + 1]
    D = fark(A, B, g.get("esik", 26))
    O = buyut(MODLAR[g["mod"]](A, B, g, D))
    Pw = np.clip(cv2.absdiff(A, B).max(2).astype(np.float32) / 45.0, 0, 1)
    GECIS.append((A.astype(np.float32), B.astype(np.float32), O, Pw))
    print(f"geçiş {k}: {g['mod']}, değişen alan %{100 * D.mean():.0f}", file=sys.stderr)

zum = ayar.get("zum", {"merkez": [540, 880], "oran": 0.06})
proc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24",
                         "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
                         "-crf", "18", "-pix_fmt", "yuv420p", cikti], stdin=subprocess.PIPE)
ease = lambda x: x * x * (3 - 2 * x)
n = int(SURE * FPS)
for f in range(n):
    tt = f / FPS
    kare = None
    for k, (a, b) in enumerate(PLAN):
        if tt < a:
            kare = K[k]
            break
        if tt <= b:
            A, B, O, Pw = GECIS[k]
            p = (tt - a) / (b - a)
            q_ = ease(p) * (1 + SOFT * 2) - SOFT
            al = np.clip((q_ - O) / SOFT, 0, 1)
            kenar = al * (1 - al) * 4 * Pw
            al3 = al[..., None]
            kare = A * (1 - al3) + B * al3 + (kenar * 38)[..., None]
            kare = np.clip(kare, 0, 255).astype(np.uint8)
            break
    if kare is None:
        kare = K[-1]
    z = 1 + zum["oran"] * min(tt / 20, 1)
    M = cv2.getRotationMatrix2D(tuple(zum["merkez"]), 0, z)
    kare = cv2.warpAffine(kare, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    proc.stdin.write(kare.tobytes())
proc.stdin.close()
proc.wait()
print(cikti, n, "kare")
