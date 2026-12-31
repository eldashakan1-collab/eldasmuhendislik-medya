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
def hizaKombi(m, r):                             # eşya farkına takılmadan: kombi ve pencere kasasından
    o = cv2.ORB_create(6000, fastThreshold=8); g = lambda x: cv2.createCLAHE(3, (8, 8)).apply(cv2.cvtColor(x, 6)); mk = np.zeros((H0, W0), np.uint8); mk[520:1650, 320:1330] = 255
    k1, d1 = o.detectAndCompute(g(m), mk); k2, d2 = o.detectAndCompute(g(r), mk); e = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True).match(d1, d2)
    e = [q for q in e if np.hypot(*(np.subtract(k1[q.queryIdx].pt, k2[q.trainIdx].pt))) < 90]
    M, i_ = cv2.estimateAffinePartial2D(np.float32([k1[q.queryIdx].pt for q in e]), np.float32([k2[q.trainIdx].pt for q in e]), ransacReprojThreshold=5); print("hiza", len(e), int(i_.sum()), M.round(3).tolist())
    return cv2.warpAffine(m, M, (W0, H0), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
B = hizala(B, A); C = hizaKombi(C, B); KN = 905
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
# 31.12 revizesi: su ve petek boruları beyaz PPR; gaz kapı tarafından üst duvardan gelir, kombinin sağından iner,
# vana, ucunda sarı esnek hortumla kombinin altına bağlanır. Hepsi kodla çizilir (kredi yok), pirinç rakorlar fotoğraftan.
def oranla(X, dis, s=70):                       # X/A ışık oranı, dis maskesi dışındaki duvardan yumuşatılır
    q = 8; k = lambda im: cv2.resize(im, (W0 // q, H0 // q), interpolation=cv2.INTER_AREA).astype(np.float32)
    w = (cv2.erode(k((1 - dis) * 255), np.ones((3, 3))) > 250).astype(np.float32); r = (k(X) + 1) / (k(A) + 1)
    b = lambda z: cv2.GaussianBlur(z, (0, 0), s / q)
    ust = 0; top = 0
    for n_, g_ in ((1, 1.0), (3, .02), (9, .0005)):
        bb = lambda z: cv2.GaussianBlur(z, (0, 0), s * n_ / q); ust = ust + g_ * bb(r * w[..., None]); top = top + g_ * bb(w)
    r = ust / (top + 1e-7)[..., None]; return cv2.resize(r, (W0, H0), interpolation=cv2.INTER_CUBIC)
def kutu(x0, y0, x1, y1, f=5): m = np.minimum(np.clip(np.minimum(vx - x0, x1 - vx) / f, 0, 1), np.clip(np.minimum(vy - y0, y1 - vy) / f, 0, 1)); return m.astype(np.float32)
def yol(pts, r):                                # noktalar → (mesafe, işaretli kesit, yay uzunluğu, yarıçap)
    D = np.full((H0, W0), 1e6, np.float32); S = np.zeros_like(D); O = np.zeros_like(D); RR = np.ones_like(D); L = 0
    r = r if isinstance(r, list) else [r] * len(pts)
    for (a, b, ra, rb) in zip(pts, pts[1:], r, r[1:]):
        ax, ay = a; ux, uy = b[0] - ax, b[1] - ay; l = float(np.hypot(ux, uy)); ux /= l; uy /= l; h = 40
        X0, Y0, X1, Y1 = R(min(ax, b[0]) - h, min(ay, b[1]) - h, max(ax, b[0]) + h, max(ay, b[1]) + h); w = (slice(max(Y0, 0), max(Y1, 0)), slice(max(X0, 0), max(X1, 0)))
        px, py = vx[w] - ax, vy[w] - ay; u = np.clip(px * ux + py * uy, 0, l); nx, ny = px - u * ux, py - u * uy; dd = np.hypot(nx, ny); y = dd < D[w]
        isik = nx * .8 - ny * .6                 # ışık sağ üstten (pencere)
        D[w] = np.where(y, dd, D[w]); S[w] = np.where(y, isik, S[w]); O[w] = np.where(y, L + u, O[w]); RR[w] = np.where(y, ra + (rb - ra) * u / l, RR[w]); L += l
    return D, S, O / L, RR, L
def egri(p0, p1, p2, p3, n=46): u = np.linspace(0, 1, n)[:, None]; p0, p1, p2, p3 = map(np.float32, (p0, p1, p2, p3)); return [tuple(map(float, q)) for q in (1 - u) ** 3 * p0 + 3 * u * (1 - u) ** 2 * p1 + 3 * u * u * (1 - u) * p2 + u ** 3 * p3]
def boya(F, a, kol, golge=None, isik=1.0):
    if golge is not None:
        M = np.float32([[1, 0, -9], [0, 1, 9]]); g = cv2.GaussianBlur(cv2.warpAffine(golge, M, (W0, H0)), (0, 0), 7); F = F * (1 - .30 * g)[..., None]
    return F * (1 - a[..., None]) + kol * isik * a[..., None]
def silindir(S, D, RR, renk, parlak=.10):
    q = np.clip(S / RR, -1, 1); t_ = np.clip(D / RR, 0, 1); sh = .80 + .20 * np.sqrt(1 - t_ ** 2 * .98) + .13 * q - .06 * t_ ** 6 + parlak * np.exp(-((q - .38) / .16) ** 2)
    return sh[..., None] * np.float32(renk)
PPR, SARI, SIYAH = (198, 204, 206), (22, 178, 226), (36, 36, 37)
# 2. revize (31.12): dıştaki iki boru 25'lik (petek gidiş/dönüş), ortadaki ikisi 20'lik (sıcak/soğuk su, duvardan çıkar);
# kombinin 20 cm altında her hatta vana, soğuk su ve petek dönüşünde filtre; gaz üstten siyah boru, ucunda sarı esnek boru
BR = {"sic": [(166, 668), (166, 965)], "sog": [(257, 668), (257, 965)], "gid": [(118, 668), (118, 1106), (1027, 1106), (1027, 1088)], "don": [(308, 668), (308, 1071), (566, 1071)]}
YR = {"sic": 9.5, "sog": 9.5, "gid": 13, "don": 13}
GAZ = [(1385, -348), (1137, -90), (440, -90), (440, 540)]; HOR = egri((440, 622), (442, 752), (214, 758), (211, 676))
PV = {k: yol(v, YR[k]) for k, v in BR.items()}; PV["gaz"] = yol(GAZ, [10.5, 8.5, 8.5, 8.5]); PV["hor"] = yol(HOR, 8.5)
UZ = {k: v[4] for k, v in PV.items()}
def cap(D, RR, e=0, y0=-1e4, y1=1e4): return (np.clip((RR + e - D) / 1.3 + .5, 0, 1) * np.clip((vy - y0) / 1.3, 0, 1) * np.clip((y1 - vy) / 1.3, 0, 1)).astype(np.float32)
def somun(F, x, y, w, h, isik, renk=(120, 160, 176)):   # pirinç altıgen
    a = kutu(x - w, y - h, x + w, y + h, f=1.4); q = (vx - x) / w; k = (.62 + .30 * (np.abs(q) < .5) + .12 * (q > .1) + .25 * np.exp(-((q - .25) / .12) ** 2))[..., None] * np.float32(renk)
    return boya(F, a, k, a, isik)
def daire(x, y, r, f=1.4): return np.clip((r - np.hypot(vx - x, vy - y)) / f + .5, 0, 1).astype(np.float32)
def gazCiz(F, isik, perde=None):                 # siyah çelik boru, üst duvardan
    F0 = F; D, S, O, RR, L = PV["gaz"]; a = cap(D, RR); F = boya(F, a, silindir(S, D, RR, SIYAH, .6), a, isik)
    for cx, cy in ((440, -90), (1137, -90)): e = (np.clip((26 - np.hypot(vx - cx, vy - cy)) / 2, 0, 1) * cap(D, RR, 3.2)).astype(np.float32); F = boya(F, e, silindir(S, D, RR + 3.2, (30, 30, 31), .5), None, isik)
    for cx, cy in ((620, -90), (860, -90), (1050, -90), (440, 100), (440, 350)):
        dik = cy != -90; e = kutu(cx - (14 if dik else 5), cy - (5 if dik else 14), cx + (14 if dik else 5), cy + (5 if dik else 14), f=1.5); F = boya(F, e, np.float32([176, 180, 182]) * (.86 + .14 * np.clip(((vx - cx) + (cy - vy)) / 14, -1, 1))[..., None], e, isik)
    return F if perde is None else F0 * perde[..., None] + F * (1 - perde[..., None])
def pprCiz(F, ad, isik, kes=1.0):
    D, S, O, RR, L = PV[ad]; r = YR[ad]; b = BR[ad]; m = cap(D, RR, 0, 668) * kes; F = boya(F, m, silindir(S, D, RR, PPR, .07), m, isik)
    muf = [(b[0][0], 682, 0)] + ([(b[1][0], b[1][1] - 26, 0), (b[1][0] + 26, b[1][1], 1)] if len(b) > 2 else []) + ([(554, 1071, 1)] if ad == "don" else []) + ([(1001, 1106, 1)] if ad == "gid" else [])
    for cx, cy, yat in muf: e = (kutu(cx - 13, cy - 22, cx + 13, cy + 22, 1.5) if yat else kutu(cx - 22, cy - 13, cx + 22, cy + 13, 1.5)) * cap(D, RR, 3.4, 668) * kes; F = boya(F, e, silindir(S, D, RR + 3.4, PPR, .07), None, isik)
    for x, y in b[1:3] if ad == "gid" else b[1:2] if ad == "don" else []: e = daire(x, y, 23) * cap(D, RR, 3.0) * kes; F = boya(F, e, silindir(S, D, RR + 3, PPR, .07), None, isik)
    if len(b) == 2:                              # 20'lik hat duvara girer: rozet + dirsek
        x, y = b[1]; e = daire(x, y, 21); q = ((vx - x) - (vy - y)) / 21; F = boya(F, e, (.93 + .07 * q)[..., None] * np.float32([206, 211, 213]), e, isik); e = np.maximum(daire(x, y, 14), kutu(x - 13, y - 26, x + 13, y, 1.5)); F = boya(F, e, (.90 + .16 * np.clip((vx - x) / 14, -1, 1) - .10 * np.clip((vy - y) / 14, 0, 1))[..., None] * np.float32(PPR), e * .8, isik)
    kel = [(b[0][0], 985, 0)] if len(b) > 2 else []
    kel += [(430, b[1][1], 1)] if len(b) > 2 else []; kel += [(780, 1106, 1)] if ad == "gid" else []
    for cx, cy, yat in kel: e = kutu(cx - (6 if yat else r + 6), cy - (r + 6 if yat else 6), cx + (6 if yat else r + 6), cy + (r + 6 if yat else 6), 1.5) * kes; F = boya(F, e, np.float32([182, 187, 189]) * (.88 + .12 * np.clip((vx - cx + cy - vy) / 18, -1, 1))[..., None], e, isik)
    return F
NIKEL, PIRINC, KIRMIZI, MAVI = (178, 186, 190), (96, 150, 178), (38, 34, 200), (178, 92, 28)
def suVana(F, x, y, r, renk, isik):              # küresel vana, kelebek kollu
    F = somun(F, x, y - 19, r + 5, 7, isik, NIKEL); F = somun(F, x, y + 19, r + 5, 7, isik, NIKEL)
    g = np.maximum(kutu(x - r - 1, y - 14, x + r + 1, y + 14, 1.5), daire(x, y, r + 4)); q = (vx - x) / (r + 4); F = boya(F, g, (.70 + .22 * q + .32 * np.exp(-((q - .3) / .2) ** 2))[..., None] * np.float32(NIKEL), g, isik)
    D, S, O, RR, L = yol([(x - r - 4.5, y + 2), (x, y - 1), (x + r + 4.5, y + 2)], [6, 4.6, 6]); a = cap(D, RR); F = boya(F, a, silindir(S, D, RR, renk, .3), a, isik); c = daire(x, y, 5.5); return boya(F, c, np.full(F.shape, 1, np.float32) * np.float32([120, 126, 130]), None, isik)
def suVanaM(x, y, r): return np.maximum(kutu(x - r - 7, y - 27, x + r + 7, y + 27, 1.5), kutu(x - r - 11, y - 7, x + r + 11, y + 10, 1.5))
def eksen(x, y, dx, dy):                         # (boyunca, dik) koordinat ve ışığın dik yöndeki etkisi
    l = float(np.hypot(dx, dy)); ux, uy = dx / l, dy / l; k = -uy * .8 - ux * .6; k = k if abs(k) > .55 else -.55
    return (vx - x) * ux + (vy - y) * uy, -(vx - x) * uy + (vy - y) * ux, k
def silme(u, n, u0, u1, h, f=1.4): return (np.clip(np.minimum(u - u0, u1 - u) / f + .5, 0, 1) * np.clip((h - np.abs(n)) / f + .5, 0, 1)).astype(np.float32)
BEYAZ, KOL = (209, 215, 217), (27, -27)          # filtre plastiği; kolun yönü (yatay, dikey): yukarı = akış yönü
def filtre(F, x, y, r, yon, isik):               # beyaz PPR Y filtre (31.12, 3. revize): kol akış yönünde, kombiye doğru yukarı bakar
    u, n, k = eksen(x, y + 9, yon * KOL[0], KOL[1]); d = vx - x; l = 27 + r
    kol, conta, kapak = silme(u, n, 0, l, r + 1.5), silme(u, n, l - 2, l + 1.5, r + 4), silme(u, n, l + 1, l + 14, r + 6, 2.2)
    gov, uc = kutu(x - r - 4.5, y - 22, x + r + 4.5, y + 22, 1.6), [kutu(x - r - 7, y + m - 9, x + r + 7, y + m + 9, 1.8) for m in (-26, 26)]
    F = boya(F, np.zeros_like(kol), F, np.maximum.reduce([kol, conta, kapak, gov, *uc]), 1.0)                                   # tek gölge, yalnız duvara
    F = boya(F, kol, silindir(n * k, np.abs(n), r + 1.5, BEYAZ, .07) * (.90 + .10 * np.clip((u - r - 8) / 12, 0, 1))[..., None], None, isik)
    F = boya(F, conta, silindir(n * k, np.abs(n), r + 4, (166, 172, 175), .04), None, isik)
    t_ = (1 + .085 * np.cos(n * 2 * np.pi / 4.4) * np.clip((u - l - 2.5) / 2, 0, 1) * np.clip((l + 12 - u) / 2, 0, 1))[..., None]
    F = boya(F, kapak, silindir(n * k, np.abs(n), r + 6, BEYAZ, .06) * t_, None, isik)                                         # tırtıklı beyaz kapak
    F = boya(F, gov, silindir(d, np.abs(d), r + 4.5, BEYAZ, .08) * (1 - .10 * np.exp(-((np.abs(vy - y) - 17) / 2.2) ** 2))[..., None], None, isik)
    for a in uc: F = boya(F, a, silindir(d, np.abs(d), r + 7, BEYAZ, .08), None, isik)                                         # kaynak ağızları
    ok = np.maximum(silme(vy - y, d, -6, 11, 1.7, 1), np.clip(((vy - y + 13) * .75 - np.abs(d)) / 1.2 + .5, 0, 1) * np.clip((-4 - (vy - y)) / 1.2 + .5, 0, 1)).astype(np.float32)
    return boya(F, ok * .62, np.full(F.shape, 1, np.float32) * np.float32([128, 134, 138]), None, isik)                       # akış oku
def filtreM(x, y, r, yon): u, n, _ = eksen(x, y + 9, yon * KOL[0], KOL[1]); return np.maximum(kutu(x - r - 10, y - 38, x + r + 10, y + 38, 1.5), silme(u, n, 0, r + 44, r + 9.5))
def petekVana(F, isik, kes=1.0):                 # petek vanaları: sol alt dönüş, sağ alt gidiş
    s_ = lambda F, *a: somun(F, *a)
    F1 = somun(F, 573, 1071, 9, 15, isik, NIKEL); F1 = somun(F1, 590, 1071, 9, 11, isik, NIKEL); F1 = somun(F1, 580, 1052, 8, 8, isik, NIKEL)
    g = kutu(566, 1018, 594, 1046, 3); F1 = boya(F1, g, (.90 + .10 * np.cos((vx - 580) * 1.35) * .6 + .05 * (vx - 580) / 14)[..., None] * np.float32([214, 218, 220]), g, isik)
    F2 = somun(F1, 1027, 1086, 15, 8, isik, NIKEL); F2 = somun(F2, 1027, 1068, 11, 12, isik, NIKEL); F2 = somun(F2, 1016, 1068, 7, 9, isik, NIKEL)
    g = kutu(1039, 1055, 1064, 1081, 3); F2 = boya(F2, g, (.90 + .06 * np.cos((vy - 1068) * 1.35))[..., None] * np.float32([214, 218, 220]), g, isik)
    k = kes if np.isscalar(kes) else kes[..., None]; return F2 * k + F1 * (1 - k)
GY = 575                                         # gaz vanası, kombinin sağında
def vanaCiz(F, isik):
    y = GY; F = somun(F, 440, y - 30, 13, 9, isik); F = somun(F, 440, y + 30, 13, 9, isik)
    g = np.clip((1 - np.hypot((vx - 440) / 15, (vy - y) / 24)) * 9, 0, 1).astype(np.float32); q = (vx - 440) / 15; F = boya(F, g, (.70 + .25 * q + .3 * np.exp(-((q - .3) / .2) ** 2))[..., None] * np.float32([150, 172, 182]), g, isik)
    D, S, O, RR, L = VK; a = cap(D, RR); F = boya(F, a, silindir(S, D, RR, (16, 168, 224), .2), a, isik); return boya(F, daire(440, y, 9), np.full(F.shape, 1, np.float32) * np.float32([90, 100, 106]), None, isik)
VK = yol([(440, GY - 4), (468, GY - 6), (508, GY)], [6, 7, 8])
def hortumCiz(F, isik):
    D, S, O, RR, L = PV["hor"]; a = cap(D, RR); k = silindir(S, D, RR, (20, 190, 238), .2) * (.90 + .10 * np.cos(O * L * 2 * np.pi / 7.5))[..., None]
    F = boya(F, a, k, a, isik); F = somun(F, 440, 622, 12, 9, isik); return somun(F, 211, 672, 12, 9, isik)
VY, FY = 792, 880                                # vana ve filtre yükseklikleri
SV = {"v_sic": (166, 9.5, KIRMIZI), "v_sog": (257, 9.5, MAVI), "v_gid": (118, 13, KIRMIZI), "v_don": (308, 13, MAVI)}; SF = {"f_sog": (257, 9.5, -1), "f_don": (308, 13, 1)}
def zincir(F, isik, perde=None, kes=1.0):        # her adımın ayrı karesi: animasyon doğru sırayla açılsın
    I = {}
    for ad in ("sic", "sog"): F = pprCiz(F, ad, isik)
    I["sic"] = I["sog"] = F
    for ad in ("v_sic", "v_sog"): x, r, c = SV[ad]; F = suVana(F, x, VY, r, c, isik)
    I["v_sic"] = I["v_sog"] = F; F = filtre(F, 257, FY, 9.5, -1, isik); I["f_sog"] = F
    G = gazCiz(F, isik, perde); I["gaz"] = G; G = vanaCiz(G, isik); I["vana"] = G; I["hor"] = hortumCiz(G, isik)
    for ad in ("gid", "don"): G = pprCiz(G, ad, isik, kes)
    I["gid"] = I["don"] = hortumCiz(G, isik)
    for ad in ("v_gid", "v_don"): x, r, c = SV[ad]; G = suVana(G, x, VY, r, c, isik)
    I["v_gid"] = I["v_don"] = hortumCiz(G, isik); G = filtre(G, 308, FY, 13, 1, isik); I["f_don"] = hortumCiz(G, isik); I["son"] = petekVana(I["f_don"], isik, kes)
    return I
def temizle(X, dis, sil): r = oranla(X, dis); return np.clip(X.astype(np.float32) * (1 - sil[..., None]) + A.astype(np.float32) * r * sil[..., None], 0, 255), r
eskiB = np.maximum.reduce([kutu(90, 600, 410, 1190), kutu(200, 1040, 1130, 1130), kutu(40, 60, 380, 650), kutu(540, 800, 1050, 1120)])
sil = np.maximum.reduce([kutu(88, 661, 398, 1190, 10), kutu(200, 1040, 562, 1128), kutu(1013, 1048, 1140, 1124, 3), kutu(562, 1048, 594, 1090, 2), kutu(550, 1088, 1140, 1124, 2)])
silC = sil * np.clip((KN - vx) / 2, 0, 1)
B, _ = temizle(B, eskiB, sil)
disG = np.maximum.reduce([cv2.dilate(govde, np.ones((9, 9))), cv2.dilate(baca, np.ones((9, 9))), kutu(530, 780, 1130, 1130), kutu(90, 600, 345, 676), kutu(280, 660, 345, 700), kutu(195, 660, 280, 1130), kutu(100, 660, 190, 1190), kutu(200, 1040, 1130, 1130)])
GOLGE = np.clip(oranla(B, disG, 14), .6, 1.06)       # duvardaki gerçek kombi gölgesi ve ton farkı
# salon karesi: sol perde pencereye doğru toplanır, kombinin sağındaki duvar açılır (gaz hattı ve vana görünür kalır)
px = lambda dx, dy: ((1.294 * dx - 220) * 1.6, (1.294 * dy - 380) * 1.6)
(cx0, cy0), (cx1, cy1), (cxm, _) = px(343, 214), px(458, 712), px(412, 0)
mk = np.zeros((H0, W0), np.uint8); a_ = R(176, 598, 232, 620); mk[a_[1]:a_[3], a_[0]:a_[2]] = 255; C = cv2.inpaint(C, mk, 5, cv2.INPAINT_TELEA)
C0 = C.astype(np.float32); eskiC = np.maximum.reduce([eskiB, kutu(cx0 - 10, cy0 - 20, 1500, 760), kutu(-400, 760, 30, 1300), kutu(960, 500, 1500, 1300), (vy > 1130).astype(np.float32), (vy < -175).astype(np.float32)])
silC2 = np.maximum(silC, np.clip((512 - vx) / 110, 0, 1) * np.clip((vx - 88) / 10, 0, 1) * np.clip((vy - 661) / 10, 0, 1) * np.clip((1190 - vy) / 10, 0, 1)).astype(np.float32)   # sağ kenar yumuşak: duvarda ton basamağı kalmaz
C, rC = temizle(C, eskiC, silC2)
ac_ = (kutu(cx0, cy0 + 4, cxm + 6, 1200, f=8) * np.clip((922 - vy) / 36, 0, 1)).astype(np.float32); Cw = np.clip(A.astype(np.float32) * rC, 0, 255); C = C * (1 - ac_[..., None]) + Cw * ac_[..., None]
sx = cx1 - (cx1 - vx) * (cx1 - cx0) / (cx1 - cxm); mpx, mpy = (sx / 1.6 + 220) * Q, (vy / 1.6 + 380) * Q
Cp = cv2.remap(C0, mpx.astype(np.float32), mpy.astype(np.float32), cv2.INTER_LINEAR); pm = np.clip((vx - cxm) / 3, 0, 1) * (vx < cx1) * np.clip((vy - cy0 - 2) / 4, 0, 1) * np.clip((px(0, 688)[1] - vy) / 5, 0, 1)
C = C * (1 - pm[..., None]) + Cp * pm[..., None]
perde = np.maximum(pm * .93, kutu(px(618, 0)[0], cy0 - 30, px(726, 0)[0], 800, f=4) * .93).astype(np.float32)
IM = zincir(B.astype(np.float32), 1.0); B = IM['son']
kes = np.clip((KN - vx) / 2, 0, 1).astype(np.float32); iC = cv2.GaussianBlur(np.clip(rC, .3, 1.15), (0, 0), 5); C = np.clip(zincir(C, iC, perde, kes)['son'], 0, 255).astype(np.uint8)
sifir = np.zeros((H0, W0), np.float32)
def boruMaske(ad):
    if ad in SV: x, r, _ = SV[ad]; return suVanaM(x, VY, r), sifir
    if ad in SF: x, r, y = SF[ad]; return filtreM(x, FY, r, y), sifir
    if ad == "vana": return np.maximum.reduce([kutu(426, GY - 40, 454, GY + 40, 1.5), np.clip((1 - np.hypot((vx - 440) / 16.5, (vy - GY) / 26)) * 9, 0, 1).astype(np.float32), cap(VK[0], VK[3], 1)]), sifir
    D, S, O, RR, L = PV[ad]; m = np.clip((25 - D) / 6, 0, 1)
    if ad in BR: x = BR[ad][0][0]; m = np.maximum(m, kutu(x - 22, 628, x + 22, 676, 2)); O = np.where(vy < 668, 0, O)
    if ad == "hor": m = np.maximum(m, kutu(191, 628, 231, 684, 2)); O = np.where((vx < 235) & (vy < 684), .999, O)
    if ad == "gaz": m = m * (vy < 541)
    if ad == "gid": m = m * np.where(vx > 545, vy > 1089, 1) * np.clip((PV["don"][0] - 15) / 3, 0, 1)
    if ad == "don": m = m * (vx < 562)
    return m.astype(np.float32), O.astype(np.float32)
SIRALI = ("sic", "sog", "v_sic", "v_sog", "f_sog", "gaz", "vana", "hor", "gid", "don", "v_gid", "v_don", "f_don"); BM = {k: boruMaske(k) for k in SIRALI}
ease = lambda x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, x))); seg = lambda t, a, b: min(1, max(0, (t - a) / (b - a)))
rng = np.random.default_rng(4); toz = [(rng.random(), rng.random() * 2 - 1, rng.random(), rng.random()) for _ in range(150)]
Af, Bf, Cf = (k.astype(np.float32) for k in (A, B, C))
HX, HY, HR = 238, 112, 30                        # baca deliği
def delik(F, t):                                 # 1.35–1.6 işaret, 1.6–2.95 karot, 2.95–3.4 parça düşer, sonra açık delik
    r_ = np.hypot(vx - HX, vy - HY); aci = np.arctan2(vy - HY, vx - HX)
    x0, y0, x1, y1 = R(HX - 130, HY - 90, HX + 130, 640); w = (slice(y0, y1), slice(x0, x1)); f = F[w]; r = r_[w]; ac = aci[w]; X = vx[w] - HX; Y = vy[w] - HY
    if t < 2.95:
        k = np.clip((1.6 - np.abs(r - HR)) / 1.2, 0, 1) * (((ac + np.pi) / (2 * np.pi)) < seg(t, 1.3, 1.6)) + np.clip(1.4 - np.minimum(np.abs(X), np.abs(Y)), 0, 1) * (r < 11) * (t > 1.4); f = f * (1 - .75 * np.clip(k, 0, 1))[..., None]
    if 1.6 <= t < 2.95:
        g = seg(t, 1.6, 2.9); oy = np.clip((5.5 - np.abs(r - HR)) / 1.5, 0, 1); dis = .5 + .5 * np.sign(np.sin(ac * 14 + t * 60)); c = (90 + 90 * np.clip((X - Y) / HR * .5 + .5, 0, 1) + 45 * dis)[..., None] * np.float32([1, 1, 1]); f = f * (1 - oy[..., None]) + c * oy[..., None]
        ic = np.clip((HR - 5 - r) / 2, 0, 1); f = f * (1 - .35 * g * ic * np.clip((r - 8) / 20, 0, 1))[..., None]
    if t >= 2.95:
        m = np.clip((HR - r) / 1.5 + .5, 0, 1); duv = np.clip((r - HR + 11 + (X * .5 - Y * .5) / HR * 7) / 3, 0, 1); ic = np.float32([196, 186, 176]) * (1 - .15 * Y[..., None] / HR); bet = np.float32([112, 122, 130]) * (.75 + .35 * np.clip((Y - X) / HR * .5 + .5, 0, 1))[..., None]
        c = ic * (1 - duv[..., None]) + bet * duv[..., None]; f = f * (1 - m[..., None]) + c * m[..., None]
        q = t - 2.95
        if q < .5:
            s_ = 1 + .25 * min(1, q / .12); yy_ = 1500 * max(0, q - .1) ** 2; rr = np.hypot(X + 18 * q, Y - yy_); m = np.clip((HR - 5) * s_ - rr, 0, 1) * (1 - seg(q, .38, .5)); f = f * (1 - m[..., None]) + np.float32([150, 158, 164]) * (.85 + .2 * np.clip((X - Y + yy_) / HR * .5, -.5, .5))[..., None] * m[..., None]
    F[w] = f
    if 1.6 < t < 3.6:
        for a, b, c, d in toz:
            q = t - 1.65 - a * 1.25
            if 0 < q < .9: px_, py_ = P(HX + b * 28 + b * 20 * q, HY + 22 + c * 10 + 30 * q + 620 * q * q); cv2.circle(F, (int(px_), int(py_)), 1 + int(2.2 * d), (188, 196, 202), -1, cv2.LINE_AA)
    return F
gx0, gy0, gx1, gy1 = R(-220, 0, 1300, 1230); gx0 = max(gx0, 0); gx1 = min(gx1, W0); ROI = (slice(gy0, gy1), slice(gx0, gx1))
kar = lambda a, b, m: a * (1 - m[..., None]) + b * m[..., None]
Kz = [P(205, 400)[0], P(205, 400)[1]]
def yer(src, m, dx, dy, s, mrk):
    M = np.float32([[s, 0, mrk[0] * (1 - s) + dx], [0, s, mrk[1] * (1 - s) + dy]]); f = lambda q: cv2.warpAffine(q, M, (W0, H0), flags=cv2.INTER_LINEAR)
    return f(src), f(m)
golgeM = cv2.GaussianBlur(govde, (0, 0), 26)
Z = [(0, 540, 960, 1.0), (1.1, 540, 960, 1.02), (1.6, 369, 460, 2.35), (3.1, 372, 470, 2.4), (3.8, 540, 940, 1.05), (4.5, 540, 940, 1.05), (5.2, 430, 830, 1.5), (7.0, 420, 840, 1.55), (7.6, 370, 900, 1.8), (9.9, 360, 905, 1.95), (10.7, 640, 760, 1.12), (11.6, 600, 760, 1.15), (12.2, 430, 760, 1.75), (13.9, 415, 775, 1.8), (14.8, 560, 1010, 1.32), (15.6, 520, 980, 1.4), (16.1, 400, 890, 1.75), (16.9, 400, 895, 1.75), (17.4, 620, 1040, 1.32), (19.2, 610, 1030, 1.28), (20.7, 540, 960, 1.0), (40, 540, 960, 1.06)]
ORD = {"sic": (7.25, 8.1), "sog": (7.55, 8.5), "v_sic": (8.55, 8.8), "v_sog": (8.8, 9.05), "f_sog": (9.25, 9.5), "gaz": (10.5, 12.0), "vana": (12.1, 12.4), "hor": (12.65, 13.55), "gid": (14.3, 15.9), "don": (14.5, 15.6), "v_gid": (15.95, 16.2), "v_don": (16.15, 16.4), "f_don": (16.45, 16.7)}
def kare(tt):
    F = Af.copy(); t = tt - 2.5                  # kombi bölümü 2.5 sn sonra başlar
    if tt > 1.3 and tt < 7.0: F = delik(F, tt)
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
            if tt < a or tt > 17.9: continue
            m, o = BM[ad]; I_ = IM[ad]
            if ad == "vana": q = seg(tt, a, b); e = 1 - (1 - q) ** 3; k, mm = yer(I_, m, (1 - e) * 420, 0, 1, Kz); F = kar(F, k, mm * min(1, q * 4)); continue
            if ad in SV or ad in SF:
                q = seg(tt, a, b); sc = 1 + .7 * (1 - q) ** 2 - .06 * np.sin(q * np.pi)
                if q >= 1: F = kar(F, I_, m)
                else: k, mm = yer(I_, m, 0, 0, sc, P(*((SV[ad][0], VY) if ad in SV else (SF[ad][0], FY)))); F = kar(F, k, mm * min(1, q * 3))
                continue
            u = ease(seg(tt, a, b)) * 1.04; k = m * np.clip((u - o) / .012, 0, 1); F = kar(F, I_, k)
            if u < 1.03: hl = np.exp(-((o - u) / .025) ** 2) * m; F += hl[..., None] * np.float32([35, 85, 150])
        T = tt - 7.3
        if T > 9.7:
            u = seg(T, 9.85, 10.35); e = 1 - (1 - u) ** 3; k, m = yer(Bf, petek, (1 - e) * 900, 0, 1 + .05 * (1 - e), P(800, 950))
            if u > 0: F = kar(F, Bf * 0 + k, m)
            F = kar(F, Bf, np.full((H0, W0), ease(seg(T, 10.35, 10.8)), np.float32))
            is_ = ease(seg(T, 10.7, 11.5)) * (1 - ease(seg(T, 12.6, 13.4)))
            if is_ > 0:
                F += (ISI * is_ * (.9 + .1 * np.sin(t * 5)))[..., None] * np.float32([12, 42, 92])
                L = np.zeros((H0, W0), np.float32)
                for i in range(8):
                    f = (t * .55 + i * .37) % 1; pts = np.int32([P(625 + i * 52 + 9 * np.sin(q / 26 + t * 4 + i), 800 - f * 150 - q) for q in range(0, 90, 4)]); cv2.polylines(L, [pts], False, float(np.sin(f * np.pi)), 7, cv2.LINE_AA)
                F += (cv2.GaussianBlur(L, (0, 0), 4) * is_ * .8)[..., None] * np.float32([25, 85, 165])
        else:
            pass
        if T > 12.0:
            u = ease(seg(T, 12.1, 13.7)) * 1.12; m = np.clip((u - SIRA) / .1, 0, 1); F = kar(F, Cf, m)
        if t < 4.4:                                   # oturma parıltısı
            q = seg(t, 4.02, 4.4); F += (govde * (1 - q) * 26)[..., None]
    for i in range(1, len(Z)):
        if tt <= Z[i][0]: a, b = Z[i - 1], Z[i]; k = ease(seg(tt, a[0], b[0])); cx, cy, z = (a[j] + (b[j] - a[j]) * k for j in (1, 2, 3)); break
    sar = 5 * max(0, 1 - abs(t - 3.98) / .16) if t > 3.9 else 0
    cx = min(max(cx, 540 / z), 1080 - 540 / z); cy = min(max(cy + sar, 960 / z), 1920 - 960 / z); s = z / Q
    return cv2.warpAffine(np.clip(F, 0, 255).astype(np.uint8), np.float32([[s, 0, 540 - cx * z], [0, s, 960 - cy * z]]), (1080, 1920), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
# kombinin gerçek duvar gölgesi (B/A oranı), boru ve petek bölgesi hariç
ISI = np.exp(-(((vx - 805) / 330) ** 2 + ((vy - 940) / 260) ** 2))
r = np.random.default_rng(2).random((30, 18)).astype(np.float32); SIRA = np.hypot((vx - 805) / 1000, (vy - 950) / 1500); SIRA = SIRA / SIRA.max() * .85 + .15 * cv2.resize(r, (W0, H0), interpolation=cv2.INTER_CUBIC)
if len(sys.argv) > 2:
    for s in sys.argv[2].split(","): cv2.imwrite(f"/tmp/mk_{float(s):05.2f}.jpg", kare(float(s)))
    sys.exit()
N = int(25.8 * 30); p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "fast", "-crf", "15", "-pix_fmt", "yuv420p", sys.argv[1]], stdin=subprocess.PIPE)
for i in range(N): p.stdin.write(kare(i / 30)[..., ::-1].tobytes())
p.stdin.close(); p.wait(); print(sys.argv[1], N)
