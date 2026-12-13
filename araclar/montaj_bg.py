"""Montaj serisi: aşama karelerinden "kendi kendine kurulan oda" arka plan videosu.

Her geçişte bir sonraki kare, değişen bölgede bir sıra haritasıyla (order) açılır:
borular aşağı doğru çizilir, yerden ısıtma borusu kolektörden yola çıkıp boru boyunca ilerler,
şap bir noktadan yayılır, sıva yukarıdan aşağı iner, parke sıra sıra döşenir. Kamera sabit.

Kullanım: python3 araclar/montaj_bg.py reels/montaj-1 /tmp/montaj-1-bg.mp4
Klasörde 1.jpg … 5.jpg (1080x1920) olmalı. Zamanlama aşağıdaki PLAN'dadır.
"""
import subprocess
import sys

import cv2
import numpy as np

W, H, FPS = 1080, 1920, 30
SURE = 19.0
# (başlangıç sn, bitiş sn) — geçiş k: k.jpg → (k+1).jpg
PLAN = [(1.8, 4.2), (4.7, 8.2), (8.7, 10.9), (11.3, 14.3)]
FLOOR_Y = 1215          # arka duvar ile zeminin birleştiği çizgi (1. kare, orta sütun)
SOFT = 0.045            # açılma kenarının yumuşaklığı (ilerleme birimi)

klasor, cikti = sys.argv[1], sys.argv[2]
I = [cv2.imread(f"{klasor}/{i}.jpg") for i in range(1, 6)]
LW, LH = 270, 480
sx = W / LW


def kucuk(im):
    return cv2.resize(im, (LW, LH), interpolation=cv2.INTER_AREA)


def fark(a, b, esik=26):
    d = cv2.absdiff(cv2.GaussianBlur(kucuk(a), (5, 5), 0), cv2.GaussianBlur(kucuk(b), (5, 5), 0)).max(2)
    m = (d > esik).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return cv2.dilate(m, np.ones((3, 3), np.uint8)).astype(bool)


def buyut(o):
    return cv2.resize(o.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)


def gurultu(seed, olcek=24):
    r = np.random.default_rng(seed).random((LH // olcek + 2, LW // olcek + 2)).astype(np.float32)
    return cv2.resize(r, (LW, LH), interpolation=cv2.INTER_CUBIC)


yy, xx = np.mgrid[0:LH, 0:LW].astype(np.float32)
fy = FLOOR_Y / sx

# --- Geçiş 1: kombi belirir, borular aşağı doğru çizilir
D1 = fark(I[0], I[1])
ys = np.where(D1.any(1))[0]
b2 = kucuk(I[1]).astype(int)
beyaz = (b2.min(2) > 200) & D1
kombi_alt = np.where(beyaz.any(1))[0].max() if beyaz.any() else ys.min() + (ys.max() - ys.min()) // 3
o1 = np.full((LH, LW), -1, np.float32)
kb = D1 & (yy <= kombi_alt)
if kb.any():
    cy, cx = yy[kb].mean(), xx[kb].mean()
    r = np.hypot(yy - cy, xx - cx)
    o1[kb] = 0.28 * r[kb] / r[kb].max()
bor = D1 & (yy > kombi_alt)
if bor.any():
    o1[bor] = 0.3 + 0.7 * (yy[bor] - kombi_alt) / max(1, yy[bor].max() - kombi_alt)
G1 = [(I[0], I[1], buyut(o1))]

# --- Geçiş 2: yalıtım levhaları arkadan öne, sonra boru kolektörden boru boyunca
D2 = fark(I[1], I[2])
B3, G3, R3 = [I[2][..., i].astype(int) for i in range(3)]
kirmizi = (R3 > 130) & (R3 - G3 > 55) & (R3 - B3 > 45)
kirmizi &= buyut(D2) > 0.5
ara = cv2.inpaint(I[2], cv2.dilate(kirmizi.astype(np.uint8) * 255, np.ones((7, 7), np.uint8)), 5, cv2.INPAINT_TELEA)
oa = np.full((LH, LW), -1, np.float32)
oa[D2] = np.clip((yy[D2] - yy[D2].min()) / max(1, yy[D2].max() - yy[D2].min()), 0, 1) * 0.85 + 0.15 * gurultu(3)[D2]
# boru sırası: kare spiral parametresi (dıştan içe, çevre boyunca dönerek)
MW, MH = 540, 960
km = cv2.resize(kirmizi.astype(np.uint8) * 255, (MW, MH), interpolation=cv2.INTER_AREA) > 60
km = cv2.dilate(km.astype(np.uint8), np.ones((3, 3), np.uint8))
my, mx = np.mgrid[0:MH, 0:MW].astype(np.float32)
pts = np.argwhere(km > 0)
alt = pts[pts[:, 0] > np.percentile(pts[:, 0], 5)]
# spiral merkezi: en içteki halkanın ortası ~ boru piksellerinin ağırlık merkezi (zemin bölgesinde)
cy, cx = np.median(alt[:, 0]), np.median(alt[:, 1])
ay = max(cy - alt[:, 0].min(), 1.0)
ax = max(np.percentile(np.abs(alt[:, 1] - cx), 95), 1.0)
rx, ry = (mx - cx) / ax, (my - cy) / ay
halka = np.maximum(np.abs(rx), np.abs(ry))
aci = (np.arctan2(ry, rx) / (2 * np.pi)) % 1.0
ARALIK = 0.13
s_par = halka + ARALIK * aci
ob_m = np.zeros((MH, MW), np.float32)
kv = km > 0
sv = s_par[kv]
rk = np.argsort(np.argsort(-sv)).astype(np.float32)
ob_m[kv] = rk / max(1, len(sv) - 1)   # sıra eşitleme: boru sabit hızla döşenir
_, lab = cv2.distanceTransformWithLabels((1 - km).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
idx = np.zeros(lab.max() + 1, np.float32)
idx[lab[kv]] = ob_m[kv]
ob_m = idx[lab]
ob = cv2.resize(ob_m, (W, H), interpolation=cv2.INTER_LINEAR)
G2 = [(I[1], ara, buyut(oa)), (ara, I[2], ob)]

# --- Geçiş 3: şap bir noktadan yayılır
D3 = fark(I[2], I[3])
py, px = (fy + LH) / 2 + 10, LW * 0.5
r = np.hypot((yy - py) * 1.25, xx - px)
o3 = np.full((LH, LW), -1, np.float32)
o3[D3] = r[D3] / r[D3].max() * 0.88 + 0.12 * gurultu(5, 16)[D3]
G3 = [(I[2], I[3], buyut(o3))]

# --- Geçiş 4: duvarlar yukarıdan aşağı sıva/boya, sonra parke sıra sıra
b5 = kucuk(I[4]).astype(int)
ahsap = (b5[..., 2] - b5[..., 0] > 35) & (b5[..., 2] > 115) & (yy > fy - 10)
ahsap = cv2.morphologyEx(ahsap.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)).astype(bool)
o4 = np.zeros((LH, LW), np.float32)
duvar = ~ahsap
o4[duvar] = 0.48 * (yy[duvar] / fy).clip(0, 1) + 0.04 * gurultu(7, 12)[duvar]
SIRA = 11
t = ((yy - fy) / (LH - fy)).clip(0, 1)
sira = np.floor(np.sqrt(t) * SIRA)           # perspektif: arkadaki sıralar daha ince
kaydir = (xx / LW + (sira % 2) * 0.5) % 1.0
o4[ahsap] = 0.52 + 0.46 * ((sira[ahsap] + kaydir[ahsap] * 0.9) / SIRA)
G4 = [(I[3], I[4], buyut(o4))]

GECIS = [G1, G2, G3, G4]
# parlama yalnızca gerçekten değişen yerde
PARLA = [[np.clip(cv2.absdiff(A, B).max(2).astype(np.float32) / 45.0, 0, 1) for A, B, _ in g] for g in GECIS]
# alt aşama süre payları
PAY = [[1.0], [0.35, 0.65], [1.0], [1.0]]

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
            kare = I[k]
            break
        if tt <= b:
            p = (tt - a) / (b - a)
            acc = 0.0
            for (A, B, O), pay, Pw in zip(GECIS[k], PAY[k], PARLA[k]):
                if p <= acc + pay:
                    q_ = ease((p - acc) / pay) * (1 + SOFT * 2) - SOFT
                    al = np.clip((q_ - O) / SOFT, 0, 1)
                    kenar = al * (1 - al) * 4 * Pw             # açılma cephesinde hafif parlama
                    al3 = al[..., None]
                    kare = A.astype(np.float32) * (1 - al3) + B.astype(np.float32) * al3
                    kare += (kenar * 38)[..., None]
                    kare = np.clip(kare, 0, 255).astype(np.uint8)
                    break
                acc += pay
            break
    if kare is None:
        kare = I[4]
    z = 1 + 0.06 * min(tt / 16, 1)
    M = cv2.getRotationMatrix2D((W / 2, 880), 0, z)
    kare = cv2.warpAffine(kare, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    proc.stdin.write(kare.tobytes())
proc.stdin.close()
proc.wait()
print(cikti, n, "kare")
