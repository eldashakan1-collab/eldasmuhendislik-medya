"""Montaj MT-2 (28.12 revizesi): normal boş ev; kombi sağdan gelir, matkapla sabitlenir, borular kombinin altından
tek tek uzar, petek yerine oturur, oda salona döner. Kareler: reels/montaj-2b/ham/{0,2,3}-on.jpg (Seedream 5.5).
Kullanım: python3 araclar/montaj_kombi.py <cikti.mp4> [önizleme saniyeleri 1,2,3]"""
import subprocess, sys, cv2, numpy as np
H0, W0, Q = 2720, 1530, 1530 / 1080
def ac(n): im = cv2.imread(f"reels/montaj-2b/ham/{n}-on.jpg"); return im[:2720, 3:1533].copy()
A, B, C = ac(0), ac(2), ac(3)
def hizala(m, r):
    g = lambda x: cv2.GaussianBlur(cv2.cvtColor(cv2.resize(x, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA), 6), (0, 0), 2).astype(np.float32)
    w = np.eye(2, 3, dtype=np.float32); _, w = cv2.findTransformECC(g(r), g(m), w, cv2.MOTION_AFFINE, (3, 80, 1e-6), None, 5); w[:, 2] *= 2
    return cv2.warpAffine(m, w, (W0, H0), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
B, C = hizala(B, A), hizala(C, B)
P = lambda x, y: ((x / 1.6 + 220) * Q, (y / 1.6 + 380) * Q)      # inceleme görüntüsü → kare
def R(x0, y0, x1, y1): a, b = P(x0, y0), P(x1, y1); return [int(round(v)) for v in (*a, *b)]
# boşta kalan iki beyaz boru ucu silinir
x0, y0, x1, y1 = R(204, 1118, 280, 1176); B[y0:y1, x0:x1] = A[y0:y1, x0:x1]
mk = np.zeros((H0, W0), np.uint8); mk[y0:y1, x0:x1] = 255; C = cv2.inpaint(C, mk, 7, cv2.INPAINT_TELEA)
yy, xx = np.mgrid[0:H0, 0:W0].astype(np.float32)
vx, vy = (xx / Q - 220) * 1.6, (yy / Q - 380) * 1.6
def poly(p, f=1.6): m = np.zeros((H0, W0), np.uint8); cv2.fillPoly(m, [np.int32([P(*q) for q in p])], 255, cv2.LINE_AA); return cv2.GaussianBlur(m, (0, 0), f).astype(np.float32) / 255
govde = poly([(49, 175), (346, 175), (351, 180), (361, 629), (61, 629)])
baca = poly([(176, 174), (240, 174), (242, 150), (270, 130), (270, 96), (246, 68), (200, 68), (166, 96), (166, 132), (178, 150)])
petek = poly([(551, 824), (592, 824), (592, 815), (1016, 815), (1026, 828), (1026, 1106), (1012, 1106), (1012, 1088), (592, 1088), (592, 850), (551, 850)])
# borular: [merkez x, dönüş y, yatay bitiş x]
BR = {"su1": (118, 1172, None), "su2": (166, 1172, None), "gaz": (308, 1172, None), "p1": (212, 1101, 1110), "p2": (258, 1071, 597)}
def boruMaske(ad):
    x, y, xs = BR[ad]; g = 13 if ad == "gaz" else 23
    dik = np.minimum(np.clip((g - np.abs(vx - x - (3 if ad != "gaz" else 0))) / 3, 0, 1), np.clip((vy - 626) / 3, 0, 1)) * (vy < y + (3 if xs is None else 16))
    o = vy - 626
    if xs:
        yat = np.clip((15 - np.abs(vy - y - 2)) / 3, 0, 1) * (vx > x + 6) * (vx < xs); o = np.where((yat > 0) & (vx > x + 14), (y - 626) + (vx - x), o); dik = np.maximum(dik, yat)
        uz = y - 626 + xs - x
    else: uz = y - 626
    if ad[0] == "p": dik = dik * (1 - np.clip((14 - np.abs(vx - 308)) / 2, 0, 1) * (vy > 626))
    return dik.astype(np.float32), (o / uz).astype(np.float32)
BM = {k: boruMaske(k) for k in BR}
ease = lambda x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, x))); seg = lambda t, a, b: min(1, max(0, (t - a) / (b - a)))
rng = np.random.default_rng(4); toz = [(rng.random(), rng.random() * 2 - 1, rng.random(), rng.random()) for _ in range(150)]
Af, Bf, Cf = (k.astype(np.float32) for k in (A, B, C))
gx0, gy0, gx1, gy1 = R(-220, 0, 1300, 1230); gx0 = max(gx0, 0); gx1 = min(gx1, W0); ROI = (slice(gy0, gy1), slice(gx0, gx1))
kar = lambda a, b, m: a * (1 - m[..., None]) + b * m[..., None]
Kz = [P(205, 400)[0], P(205, 400)[1]]
def yer(src, m, dx, dy, s, mrk):
    M = np.float32([[s, 0, mrk[0] * (1 - s) + dx], [0, s, mrk[1] * (1 - s) + dy]]); f = lambda q: cv2.warpAffine(q, M, (W0, H0), flags=cv2.INTER_LINEAR)
    return f(src), f(m)
golgeM = cv2.GaussianBlur(govde, (0, 0), 26)
Z = [(0, 540, 960, 1.0), (1.2, 540, 960, 1.03), (2.0, 540, 940, 1.05), (2.7, 430, 830, 1.5), (4.5, 420, 840, 1.55), (5.2, 400, 960, 1.55), (7.2, 410, 970, 1.5), (8.2, 560, 1030, 1.32), (9.7, 620, 1040, 1.32), (11.9, 610, 1030, 1.28), (13.4, 540, 960, 1.0), (30, 540, 960, 1.06)]
ORD = {"su1": (4.75, 5.55), "su2": (5.35, 6.15), "gaz": (6.05, 7.1), "p1": (7.45, 9.2), "p2": (7.75, 9.3)}
def kare(t):
    F = Af.copy()
    # kombi: 1.25–1.95 sağdan gelir, 2.6–3.85 matkap, 3.9 duvara oturur
    if 2.6 < t < 4.9:                                 # matkap tozu: kombinin arkasından dökülür
        for a, b, c, d in toz:
            q = t - 2.62 - a * 1.15
            if 0 < q < 1.1:
                px, py = P(205 + b * 158 + b * 26 * q, 560 + c * 40 + 40 * q + 560 * q * q); cv2.circle(F, (int(px), int(py)), 1 + int(2.4 * d), (205, 210, 214), -1, cv2.LINE_AA)
    if t > 1.2 and t < 4.02:
        n = 7 if t < 1.98 else 1; top = np.zeros_like(F); tm = np.zeros((H0, W0), np.float32)
        for j in range(n):
            tj = t - j * .006; u = seg(tj, 1.25, 1.98); e = 1 - (1 - u) ** 3; e += .05 * np.sin(u * np.pi) * (u > .6)
            dx = (1 - e) * 1500; s = 1 + .085 * (1 - ease(seg(t, 3.86, 3.96))); ti = 2.2 * (seg(t, 2.6, 2.65) * (1 - seg(t, 3.15, 3.2)) + seg(t, 3.35, 3.4) * (1 - seg(t, 3.78, 3.82)))
            k, m = yer(Bf, govde, dx + ti * np.sin(t * 190), -14 * (s - 1) / .085 + ti * np.cos(t * 163), s, Kz); top += k * m[..., None]; tm += m
        ac_ = (1 - ease(seg(t, 3.86, 3.98)))
        _, gm = yer(Bf[:, :, 0], golgeM, dx + 46 * ac_ + 10, 40 * ac_ + 14, 1.02, Kz); F *= (1 - .3 * gm)[..., None]
        F = F * (1 - tm / n)[..., None] + top / n
    elif t >= 4.02:
        g = np.maximum(govde, 0); etki = cv2.GaussianBlur
        sm = ease(seg(t, 3.98, 4.3)); F[ROI] = kar(F[ROI], F[ROI] * GOLGE[ROI], np.full(F[ROI].shape[:2], sm, np.float32)); F = kar(F, Bf, govde)
        bk = 1 - (1 - seg(t, 4.1, 4.4)) ** 3
        if bk > 0: k, m = yer(Bf, baca, 0, -(1 - bk) * 330, 1, Kz); F = kar(F, k, m * min(1, bk * 3))
        for ad, (a, b) in ORD.items():
            u = ease(seg(t, a, b)) * 1.04
            if u <= 0: continue
            m, o = BM[ad]; k = m * np.clip((u - o) / .012, 0, 1); F = kar(F, Bf, k)
            if u < 1.03:
                hl = np.exp(-((o - u) / .025) ** 2) * m; F += hl[..., None] * np.float32([35, 85, 150])
        if t > 9.7:
            u = seg(t, 9.85, 10.35); e = 1 - (1 - u) ** 3; k, m = yer(Bf, petek, (1 - e) * 900, 0, 1 + .05 * (1 - e), P(800, 950))
            if u > 0: F = kar(F, Bf * 0 + k, m)
            F = kar(F, Bf, np.full((H0, W0), ease(seg(t, 10.35, 10.8)), np.float32))
            is_ = ease(seg(t, 10.7, 11.5)) * (1 - ease(seg(t, 12.6, 13.4)))
            if is_ > 0:
                F += (ISI * is_ * (.9 + .1 * np.sin(t * 5)))[..., None] * np.float32([12, 42, 92])
                L = np.zeros((H0, W0), np.float32)
                for i in range(8):
                    f = (t * .55 + i * .37) % 1; pts = np.int32([P(625 + i * 52 + 9 * np.sin(q / 26 + t * 4 + i), 800 - f * 150 - q) for q in range(0, 90, 4)]); cv2.polylines(L, [pts], False, float(np.sin(f * np.pi)), 7, cv2.LINE_AA)
                F += (cv2.GaussianBlur(L, (0, 0), 4) * is_ * .8)[..., None] * np.float32([25, 85, 165])
        else:
            pass
        if t > 12.0:
            u = ease(seg(t, 12.1, 13.7)) * 1.12; m = np.clip((u - SIRA) / .1, 0, 1); F = kar(F, Cf, m)
        if t < 4.4:                                   # oturma parıltısı
            q = seg(t, 4.02, 4.4); F += (govde * (1 - q) * 26)[..., None]
    for i in range(1, len(Z)):
        if t <= Z[i][0]: a, b = Z[i - 1], Z[i]; k = ease(seg(t, a[0], b[0])); cx, cy, z = (a[j] + (b[j] - a[j]) * k for j in (1, 2, 3)); break
    sar = 5 * max(0, 1 - abs(t - 3.98) / .16) if t > 3.9 else 0
    cx = min(max(cx, 540 / z), 1080 - 540 / z); cy = min(max(cy + sar, 960 / z), 1920 - 960 / z); s = z / Q
    return cv2.warpAffine(np.clip(F, 0, 255).astype(np.uint8), np.float32([[s, 0, 540 - cx * z], [0, s, 960 - cy * z]]), (1080, 1920), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
# kombinin gerçek duvar gölgesi (B/A oranı), boru ve petek bölgesi hariç
oran = cv2.GaussianBlur((Bf.mean(2) + 1) / (Af.mean(2) + 1), (0, 0), 7); w = np.clip((632 - vy) / 40, 0, 1) * np.clip((525 - vx) / 40, 0, 1); GOLGE = (1 - (1 - np.clip(oran, .6, 1.02)) * w)[..., None]
ISI = np.exp(-(((vx - 805) / 330) ** 2 + ((vy - 940) / 260) ** 2))
r = np.random.default_rng(2).random((30, 18)).astype(np.float32); SIRA = np.hypot((vx - 805) / 1000, (vy - 950) / 1500); SIRA = SIRA / SIRA.max() * .85 + .15 * cv2.resize(r, (W0, H0), interpolation=cv2.INTER_CUBIC)
if len(sys.argv) > 2:
    for s in sys.argv[2].split(","): cv2.imwrite(f"/tmp/mk_{float(s):05.2f}.jpg", kare(float(s)))
    sys.exit()
N = int(18.4 * 30); p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-pix_fmt", "yuv420p", sys.argv[1]], stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(kare(i / 30)[..., ::-1].tobytes())
p.stdin.close(); p.wait(); print(sys.argv[1], N)
