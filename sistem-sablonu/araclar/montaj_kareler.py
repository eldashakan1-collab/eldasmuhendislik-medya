"""Montaj serisi: yapay zekâ aşama karelerini 1080x1920'ye büyütür ve hepsini aynı kameraya hizalar.

Kullanım: python3 araclar/montaj_kareler.py <ham_klasor> <cikti_klasor> [referans=1]
  ham_klasor  : 0-on.jpg … N-on.jpg (ElevenLabs tam çözünürlük 1536x2720; ağ izni yoksa ~578x1024 önizleme)
  cikti_klasor: 0.jpg … N.jpg (1080x1920, hizalı) ve hiza.json

Büyütme: FSRCNN x2 (opencv-contrib 4.x, /tmp/cvc4; model /tmp/srmodel/FSRCNN_x2.pb), yoksa Lanczos + hafif keskinleştirme.
Hizalama: yapay zekâ düzenlemeleri kareyi birkaç piksel kaydırıp %1 kadar ölçekleyebiliyor; ardışık kareler
kenar (gradyan) görüntüleri üzerinden ECC ile afin hizalanır, zincirlenerek referans kareye taşınır.
Böylece fark maskesi yalnızca gerçekten değişen yerleri gösterir.
"""
import glob
import json
import os
import re
import sys

import numpy as np

sys.path.insert(0, "/tmp/cvc4")
import cv2  # noqa: E402

W, H = 1080, 1920
ham, cikti = sys.argv[1], sys.argv[2]
ref = int(sys.argv[3]) if len(sys.argv) > 3 else 1
os.makedirs(cikti, exist_ok=True)
dosyalar = sorted(glob.glob(f"{ham}/*-on.jpg"), key=lambda p: int(re.match(r"(\d+)", os.path.basename(p)).group(1)))
N = len(dosyalar)

sr = None
try:
    sr = cv2.dnn_superres.DnnSuperResImpl_create()
    sr.readModel("/tmp/srmodel/FSRCNN_x2.pb")
    sr.setModel("fsrcnn", 2)
except Exception as e:  # model yoksa Lanczos
    print("FSRCNN yok, Lanczos:", e, file=sys.stderr)
    sr = None


def buyut(im):
    if im.shape[0] >= H:  # tam çözünürlük (ör. 1536x2720): büyütme gerekmez, yalnızca oturt
        up = im
    elif sr is not None:
        up = sr.upsample(im)
    else:
        up = cv2.resize(im, None, fx=2, fy=2, interpolation=cv2.INTER_LANCZOS4)
        up = cv2.addWeighted(up, 1.5, cv2.GaussianBlur(up, (0, 0), 1.2), -0.5, 0)
    h, w = up.shape[:2]
    if w / h > W / H:
        hw = round(h * W / H)
        x0 = (w - hw) // 2
        up = up[:, x0:x0 + hw]
    else:
        hh = round(w * H / W)
        y0 = (h - hh) // 2
        up = up[y0:y0 + hh]
    return cv2.resize(up, (W, H), interpolation=cv2.INTER_AREA if up.shape[0] > H else cv2.INTER_CUBIC)


def kenar(im):
    g = cv2.cvtColor(cv2.resize(im, (W // 2, H // 2), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    g = cv2.GaussianBlur(g, (5, 5), 0).astype(np.float32)
    gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
    m = cv2.magnitude(gx, gy)
    return cv2.GaussianBlur(m / (m.max() + 1e-6), (7, 7), 0)


def afin(sabit, hareketli):
    """hareketli → sabit afin dönüşüm (tam çözünürlükte, 2x3)."""
    w = np.eye(2, 3, dtype=np.float32)
    try:
        cc, w = cv2.findTransformECC(kenar(sabit), kenar(hareketli), w, cv2.MOTION_AFFINE,
                                     (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 300, 1e-6), None, 5)
    except cv2.error as e:
        print("ECC yakınsamadı:", e, file=sys.stderr)
        return np.eye(2, 3, dtype=np.float32), 0.0
    w[:, 2] *= 2  # yarım çözünürlükten tam çözünürlüğe
    return w, float(cc)


def ust(w):
    return np.vstack([w, [0, 0, 1]])


K = [buyut(cv2.imread(p)) for p in dosyalar]
# T[k]: referans koordinatı → k. karenin koordinatı (ECC: sabit koordinatı → hareketli koordinatı)
T = {ref: np.eye(3)}
rapor = {}
for k in range(ref + 1, N):
    w, cc = afin(K[k - 1], K[k])
    T[k] = ust(w) @ T[k - 1]   # ref → k-1 → k
    rapor[k] = {"komsu": k - 1, "cc": round(cc, 3), "afin": np.round(w, 4).tolist()}
for k in range(ref - 1, -1, -1):
    w, cc = afin(K[k + 1], K[k])
    T[k] = ust(w) @ T[k + 1]
    rapor[k] = {"komsu": k + 1, "cc": round(cc, 3), "afin": np.round(w, 4).tolist()}
for k in range(N):
    M = T[k][:2]
    # ECC'nin dönüşümü sabit←hareketli eşlemesidir: hareketliyi sabite oturtmak için WARP_INVERSE_MAP
    out = cv2.warpAffine(K[k], M.astype(np.float32), (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP,
                         borderMode=cv2.BORDER_REPLICATE)
    cv2.imwrite(f"{cikti}/{k}.jpg", out, [cv2.IMWRITE_JPEG_QUALITY, 95])
json.dump(rapor, open(f"{cikti}/hiza.json", "w"), indent=1)
print(N, "kare →", cikti, json.dumps({k: v["cc"] for k, v in rapor.items()}))
