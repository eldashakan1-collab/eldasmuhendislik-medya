"""Karar Rehberi karuselleri: JSON (stil css + kareler) -> tasarim/<klasor>/N.html
Kullanım: python3 araclar/karusel_yap.py tanim.json"""
import json, sys, os
t = json.load(open(sys.argv[1]))
d = f"tasarim/{t['klasor']}"; os.makedirs(d, exist_ok=True)
open(f"{d}/_ortak.css", "w").write(t['css'])
n = len(t['kareler'])
SERIT = '<div class="marka-serit"><img src="../../marka/isaret-siyah.svg" alt=""><span>eldaş mühendislik</span><div class="iletisim"><em>eldasmuhendislik.com.tr</em><b>0507 670 14 07</b></div></div>'
for i, k in enumerate(t['kareler'], 1):
    il = ''.join('<i class="on"></i>' if j < i else '<i></i>' for j in range(n))
    h = f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="boyut" content="1080x1350">
<link rel="stylesheet" href="../../fontlar/fontlar.css"><link rel="stylesheet" href="../../sablon/temel.css"><link rel="stylesheet" href="_ortak.css">
</head><body><div class="zemin"></div>
<div class="ust teknik"><span>{t['etiket']}</span><span>{i} / {n}</span></div>
{k}
<div class="ilerleme" style="grid-template-columns:repeat({n},1fr)">{il}</div>
{'<div class="kaydir">kaydırın →</div>' if i == 1 else ''}
{SERIT}
</body></html>'''
    open(f"{d}/{i}.html", "w").write(h)
print(d, n)
