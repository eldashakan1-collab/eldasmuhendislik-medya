"""Klima mı, kombi mi? karuselinin 9 karesini yazar: python3 tasarim/2027-01-22-klima-mi-kombi-mi/yap.py
r2 (24 Ara, kullanıcı: "Kombi yensin ısıtmada"): ısıtma rauntlarını kombi alır, klima yalnızca yaz rauntunu; sonuç 3-1."""
import pathlib
D = pathlib.Path(__file__).resolve().parent
SERIT = '<div class="marka-serit"><img src="../../marka/isaret-siyah.svg" alt=""><span>eldaş mühendislik</span><div class="iletisim"><em>eldasmuhendislik.com.tr</em><b>0507 670 14 07</b></div></div>'
N, S = 9, '-r2'


def yaz(n, govde, stil=""):
    (D / f"{n}{S}.html").write_text(f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="boyut" content="1080x1350">
<link rel="stylesheet" href="../../fontlar/fontlar.css"><link rel="stylesheet" href="../../sablon/temel.css"><link rel="stylesheet" href="../../sablon/guvenli.css"><link rel="stylesheet" href="_ortak.css">
<style>{stil}</style></head><body>
{govde}
{SERIT}
</body></html>''', encoding="utf-8")


MAVI_Z = "background:radial-gradient(80% 60% at 50% 42%,#4B97FF 0%,#1F6FE0 55%,#1450B4 100%)"
KIR_Z = "background:radial-gradient(80% 60% at 50% 42%,#FF6A45 0%,#E2331C 55%,#B51E0C 100%)"
IKI_Z = "background:linear-gradient(105deg,#1F6FE0 0%,#1450B4 49.8%,#C9260F 50.2%,#E2331C 100%)"

yaz(1, f'''<div class="zem" style="background:radial-gradient(60% 46% at 50% 62%,#2A5BB0 0%,#0E2A5E 55%,#071533 100%)"></div>
<svg class="zem" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M120 -20 L230 -20 L640 980 L250 980Z" fill="url(#g)"/><path d="M960 -20 L850 -20 L440 980 L830 980Z" fill="url(#g)"/></svg>
<img class="nesne" style="left:0;top:0;width:1080px" src="kapak.png" alt="">
<div class="ust"><span>Karar Rehberi · Isınma</span><span>1 / {N}</span></div>
<h1>Klima mı,<em>kombi mi?</em></h1>
<div class="alt">Kışın evi hangisi ısıtsın? <b>5 rauntta karar verin.</b></div>
<div class="kaydir" style="right:auto;left:262px;top:978px;font-size:58px;color:#0A2F6B">kaydırın →</div>''',
    ".alt{position:absolute;left:129px;width:822px;top:560px;font-size:36px;font-weight:500;z-index:3}.alt b{color:#FFB31A;font-weight:700}")

RAUNT = [
    ("Bütün ev", "Bütün ev<br>sıcak olsun?", "ev", "Raunt kombinin.", "Petekler ısıyı her odaya taşır. Klima yalnızca bulunduğu odayı ısıtır.", 0, 1, KIR_Z, "var(--kir)", "d", ""),
    ("Yaz", "Yazın da<br>işe yarasın?", "yaz", "Raunt klimanın.", "Aynı klima yazın odayı serinletir. Kombi yazın yalnızca sıcak su verir.", 1, 1, MAVI_Z, "var(--mavi)", "a", ""),
    ("Sıcak su", "Duştan sıcak<br>su aksın?", "su", "Raunt kombinin.", "Kombi, ısıtmanın yanında musluğa ve duşa da sıcak su verir. Klima vermez.", 1, 2, KIR_Z, "var(--kir)", "d", ""),
    ("Fatura", "Faturası<br>az gelsin?", "fatura", "Raunt berabere.", "Faturayı cihaz tek başına belirlemez: kaç oda, kaç saat, nasıl bir yalıtım, hangi tarife?", 1, 2, IKI_Z, "#0A2F6B", "", ""),
    ("Sessizlik", "Sessizce,<br>üflemeden ısıtsın?", "sessiz", "Raunt kombinin.", "Petekte fan yok: hava üflemez, sessizce ısıtır. Klima sıcak havayı fanla üfler.", 1, 3, KIR_Z, "var(--kir)", "d",
     '<i class="ses" style="left:404px;top:604px;font-size:70px;transform:rotate(-9deg)">vuuu</i><i class="ses" style="left:590px;top:438px;font-size:64px;transform:rotate(-6deg)">şşş…</i>'
     '<i class="ses z" style="left:660px;top:752px;font-size:36px">z</i><i class="ses z" style="left:618px;top:712px;font-size:50px">z</i>'),
]


def tabela(a, b, kazanan):
    return (f'<div class="skor"><span class="a">KLİMA</span><i class="{"yeni" if kazanan == "a" else ""}">{a}</i>'
            f'<i class="{"yeni" if kazanan == "d" else ""}">{b}</i><span class="d">KOMBİ</span></div>')


for i, (ad, soru, gor, sonuc, metin, a, b, zem, renk, kazanan, ek) in enumerate(RAUNT, 1):
    yaz(i + 1, f'''<div class="zem" style="{zem}"></div>
<img class="nesne" style="left:74px;top:398px;width:932px" src="{gor}.png" alt="">{ek}
<div class="ust"><b style="color:{renk}">Raunt {i}</b>{tabela(a, b, kazanan)}</div>
<h2>{soru}</h2>
<div class="panel"><strong style="color:{renk}">{sonuc}</strong><p>{metin}</p></div>''')

# sonuç: kemer kombinin
yaz(7, f'''<div class="zem" style="background:repeating-conic-gradient(from 5deg at 50% 47%,#E2331C 0 10deg,#CC2812 10deg 20deg)"></div>
<div class="zem" style="background:radial-gradient(46% 38% at 50% 47%,rgba(255,196,92,.85) 0%,rgba(255,122,48,.42) 48%,rgba(255,90,40,0) 100%)"></div>
<img class="nesne" style="left:0;top:300px;width:1080px" src="sampiyon.png" alt="">
<div class="ust"><b style="color:var(--kir)">Maç bitti!</b>{tabela(1, 3, "d")}</div>
<h2>Isıtmada kazanan:<br><em>kombi!</em></h2>
<div class="panel"><strong style="color:var(--kir)">Kemer kombinin.</strong><p>Bütün odaları ısıtır, duşa sıcak su verir, bunu hava üflemeden yapar.</p></div>''',
    "h2 em{font-style:normal;color:#FFD257;font-size:132px;line-height:.92}")

SATIR = [("Bütün ev ve sıcak su", "Kombi", "var(--kir)"), ("Tek oda, kısa süreli ısınma", "Klima yeter", "var(--mavi)"),
         ("Kışın sıcak, yazın serin", "İkisi birlikte", "#0A2F6B"), ("Doğalgaz yoksa", "Isı pompası da olur", "#C2560C")]
yaz(8, f'''<div class="zem" style="background:#F4F7FB"></div>
<div class="ust" style="color:#5B6B84"><span>Hakemin notu</span><span>8 / {N}</span></div>
<h2 style="color:#0A2F6B;font-size:92px;width:640px">Peki sizin<br>eve <em>hangisi?</em></h2>
<img class="nesne" style="right:92px;top:196px;width:262px;z-index:3" src="hakem.png" alt="">
<div class="tablo">{''.join(f'<div class="s"><span>{q}</span><b style="background:{c}">{k}</b></div>' for q, k, c in SATIR)}</div>''',
    "h2 em{font-style:normal;color:#E2331C}.tablo{position:absolute;left:129px;width:822px;top:566px;display:grid;gap:16px;z-index:2}"
    ".s{display:grid;grid-template-columns:1fr auto;gap:20px;align-items:center;background:#fff;border-radius:28px;padding:0 20px 0 32px;height:104px;box-shadow:0 8px 22px rgba(10,47,107,.10);font-size:35px;font-weight:600;color:#1E293B}"
    ".s b{font-family:var(--baslik);font-weight:800;font-size:33px;color:#fff;border-radius:18px;padding:14px 24px 16px;white-space:nowrap}")

yaz(9, f'''<div class="zem" style="background:radial-gradient(70% 55% at 70% 62%,#1D4F9E 0%,#0A2F6B 60%,#071F49 100%)"></div>
<div class="ust"><span>Karar Rehberi · Isınma</span><span>9 / {N}</span></div>
<h2 style="font-size:98px">Kombi kazandı.<br><em>Ama hangi kombi?</em></h2>
<div class="yazi">Kaç oda, kaç banyo, hangi altyapı? Yerinde bakalım, doğru kombiyi birlikte seçelim.</div>
<div class="kutular"><div><b>+15 yıl</b><span>tecrübe</span></div><div><b>1000+</b><span>mutlu müşteri</span></div><div><b>10+</b><span>marka ve ürün</span></div></div>
<div class="cagri">Ücretsiz keşif için arayın.</div>
<img class="nesne" style="right:132px;top:664px;height:372px;z-index:3" src="../../marka/maskot/tam-onay.png" alt="">''',
    "h2 em{font-style:normal;color:#FFB31A}.yazi{position:absolute;left:129px;width:800px;top:478px;font-size:38px;line-height:1.34;z-index:3}"
    ".kutular{position:absolute;left:129px;top:656px;display:grid;gap:16px;z-index:3}.kutular>div{display:flex;align-items:baseline;gap:16px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.22);border-radius:22px;padding:12px 26px 14px;width:430px}"
    ".kutular b{font-family:var(--baslik);font-weight:900;font-size:50px;color:#FFB31A;line-height:1.05}.kutular span{font-size:28px;font-weight:500}"
    ".cagri{position:absolute;left:129px;top:960px;font-family:var(--el);font-weight:700;font-size:62px;color:#fff;z-index:3}")
print(f"{N} kare")
