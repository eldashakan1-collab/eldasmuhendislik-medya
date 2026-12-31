"""Montaj serisi tesisat parçaları: SVG → saydam PNG (kredi yok). 1 birim = inceleme koordinatı (montaj_kombi.py vx/vy); 8 kat çizilir.
Kullanım: python3 araclar/montaj_parca.py   → reels/montaj-2b/parca/<ad>.png (merkez = görselin ortası)
filtre20/filtre25 metal görünümlüdür, kullanılmaz (kural 92: filtre beyaz PPR, kol yukarı; montaj_kombi.py filtre)."""
import pathlib
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parent.parent; CIK=KOK/'reels/montaj-2b/parca'; CIK.mkdir(exist_ok=True); K=8
TANIM='''<defs>
<linearGradient id="n" x1="0" x2="1"><stop offset="0" stop-color="#5f6468"/><stop offset=".14" stop-color="#8f959a"/><stop offset=".40" stop-color="#d3d8db"/><stop offset=".58" stop-color="#f0f3f4"/><stop offset=".72" stop-color="#c2c7ca"/><stop offset=".9" stop-color="#8b9094"/><stop offset="1" stop-color="#65696d"/></linearGradient>
<linearGradient id="ny" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7d8286"/><stop offset=".22" stop-color="#e9edee"/><stop offset=".45" stop-color="#c9ced1"/><stop offset=".8" stop-color="#83888c"/><stop offset="1" stop-color="#5a5f63"/></linearGradient>
<linearGradient id="h" x1="0" x2="1"><stop offset="0" stop-color="#6a6f73"/><stop offset=".24" stop-color="#8d9397"/><stop offset=".26" stop-color="#c9ced1"/><stop offset=".55" stop-color="#eef1f2"/><stop offset=".74" stop-color="#d0d5d8"/><stop offset=".76" stop-color="#9a9fa3"/><stop offset="1" stop-color="#70757a"/></linearGradient>
<linearGradient id="hy" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a5aaae"/><stop offset=".25" stop-color="#c0c5c8"/><stop offset=".27" stop-color="#f0f3f4"/><stop offset=".6" stop-color="#cfd4d7"/><stop offset=".74" stop-color="#b5babd"/><stop offset=".76" stop-color="#878c90"/><stop offset="1" stop-color="#63686c"/></linearGradient>
<radialGradient id="k" cx=".62" cy=".34" r=".75"><stop offset="0" stop-color="#fafcfc"/><stop offset=".35" stop-color="#cfd4d7"/><stop offset=".8" stop-color="#8a8f93"/><stop offset="1" stop-color="#62676b"/></radialGradient>
<linearGradient id="kr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0594f"/><stop offset=".4" stop-color="#d4261f"/><stop offset="1" stop-color="#9c1410"/></linearGradient>
<linearGradient id="km" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f8fe0"/><stop offset=".4" stop-color="#1f62bd"/><stop offset="1" stop-color="#123f82"/></linearGradient>
<linearGradient id="kg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8b9094"/><stop offset=".4" stop-color="#5d6266"/><stop offset="1" stop-color="#393d40"/></linearGradient>
<linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#a7adb0"/><stop offset=".3" stop-color="#dfe3e4"/><stop offset=".62" stop-color="#fafbfb"/><stop offset="1" stop-color="#b9bec1"/></linearGradient>
<linearGradient id="by" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d5d9da"/><stop offset=".3" stop-color="#fbfcfc"/><stop offset=".7" stop-color="#d9dddf"/><stop offset="1" stop-color="#a6abae"/></linearGradient>
<radialGradient id="r" cx=".60" cy=".36" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3e6e7"/><stop offset="1" stop-color="#b3b8bb"/></radialGradient></defs>'''
C='stroke="#4a4f53" stroke-opacity=".55" stroke-width=".7"'
def vana(g):   # küresel vana gövdesi (dikey), g = boru yarıçapına göre ölçek
    return f'''<g transform="scale({g})"><rect x="-13" y="-31" width="26" height="12" rx="1.6" fill="url(#h)" {C}/><rect x="-10.5" y="-20" width="21" height="8" fill="url(#n)" {C}/>
<rect x="-15.5" y="-13.5" width="31" height="27" rx="7" fill="url(#n)" {C}/><rect x="-10.5" y="12" width="21" height="8" fill="url(#n)" {C}/><rect x="-13" y="19" width="26" height="12" rx="1.6" fill="url(#h)" {C}/><circle r="7.6" fill="url(#k)" {C}/></g>'''
def kol(d,g): # kelebek kol: yatay = kapalı, dikey = açık
    return f'''<g transform="scale({g})"><path d="M-23 -4.2C-23 -8.4 -17 -8.6 -12.5 -6.6L-5.4 -5.2A7.4 7.4 0 0 1 5.4 -5.2L12.5 -6.6C17 -8.6 23 -8.4 23 -4.2V4.2C23 8.4 17 8.6 12.5 6.6L5.4 5.2A7.4 7.4 0 0 1 -5.4 5.2L-12.5 6.6C-17 8.6 -23 8.4 -23 4.2Z" fill="url(#{d})" stroke="#1a1a1a" stroke-opacity=".45" stroke-width=".7"/>
<path d="M-20 -4.6C-17 -6.4 -13 -5 -9 -3.8M9 -3.8C13 -5 17 -6.4 20 -4.6" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle r="4.3" fill="url(#k)" {C}/><path d="M-2.4 0H2.4" stroke="#44494d" stroke-width="1"/></g>'''
def filtre(g,yon): # Y tipi pislik tutucu: dikey gövde + 45° aşağı kol
    return f'''<g transform="scale({g*yon} {g})"><g transform="translate(7 5) rotate(-45)"><rect x="-10.5" y="4" width="21" height="25" rx="2" fill="url(#n)" {C}/><rect x="-13.5" y="27" width="27" height="11" rx="2" fill="url(#h)" {C}/><rect x="-6" y="37" width="12" height="5" rx="1.5" fill="url(#h)" {C}/></g>
<rect x="-13" y="-36" width="26" height="12" rx="1.6" fill="url(#h)" {C}/><path d="M-10.5 -25H10.5L13 -16V18L10.5 26H-10.5L-13 18V-16Z" fill="url(#n)" {C}/><rect x="-13" y="25" width="26" height="12" rx="1.6" fill="url(#h)" {C}/>
<path d="M0 -12V11M-4 6.5L0 11.5L4 6.5" stroke="#585d61" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/></g>'''
P={}
P['vana25']=vana(1.0); P['vana20']=vana(.84)
for a,d in (('kirmizi','kr'),('mavi','km')): P['kol25-'+a]=kol(d,.92); P['kol20-'+a]=kol(d,.80)
P['filtre25']=filtre(1.04,1); P['filtre20']=filtre(.86,-1)
# gaz vanası: nikel gövde, kısa gri kol
P['gazvana']=f'''<rect x="-13" y="-37" width="26" height="14" rx="1.6" fill="url(#h)" {C}/><rect x="-10" y="-24" width="20" height="9" fill="url(#n)" {C}/><rect x="-16" y="-17" width="32" height="34" rx="9" fill="url(#n)" {C}/><rect x="-10" y="15" width="20" height="9" fill="url(#n)" {C}/><rect x="-13" y="23" width="26" height="14" rx="1.6" fill="url(#h)" {C}/><circle r="8.5" fill="url(#k)" {C}/>'''
P['gazkol']=f'''<path d="M-7 -5.5H6L40 -7.5C45 -7.5 46.5 -3 46.5 0S45 7.5 40 7.5L6 5.5H-7A5.5 5.5 0 0 1 -7 -5.5Z" fill="url(#kg)" stroke="#222" stroke-opacity=".5" stroke-width=".7"/><path d="M8 -3.4L38 -5" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/><circle r="5.2" fill="url(#k)" {C}/>'''
# duvar rozeti (20'lik borunun duvara girdiği yer)
P['rozet']='''<circle r="21" fill="url(#r)" stroke="#8d9295" stroke-opacity=".7" stroke-width=".8"/><circle r="15.5" fill="none" stroke="#a9aeb1" stroke-width="1.1"/>'''
# petek termostatik vana (sağ kenar): solda rakor, altta boru girişi, sağda beyaz başlık
P['termo']=f'''<rect x="-24" y="-9.5" width="13" height="19" rx="1.5" fill="url(#hy)" {C}/><rect x="-12" y="-7" width="8" height="14" fill="url(#ny)" {C}/><rect x="-6" y="-11" width="22" height="22" rx="5" fill="url(#k)" {C}/><rect x="-6.5" y="9" width="23" height="9" fill="url(#n)" {C}/><rect x="-9.5" y="17" width="29" height="13" rx="1.6" fill="url(#h)" {C}/><rect x="15" y="-9" width="7" height="18" rx="1.5" fill="url(#ny)" {C}/>
<path d="M21 -12H25L49 -13.5C52.5 -13.5 53.5 -11 53.5 -8V8C53.5 11 52.5 13.5 49 13.5L25 12H21Z" fill="url(#by)" stroke="#8d9295" stroke-opacity=".7" stroke-width=".7"/>'''+''.join(f'<path d="M27 {y}L50 {y*1.08:.2f}" stroke="#9ba0a3" stroke-opacity=".6" stroke-width=".8"/>' for y in (-9,-6,-3,0,3,6,9))
# petek dönüş (köşe) vanası: yatay, üstte beyaz kapak
P['donus']=f'''<rect x="-31" y="-13.5" width="13" height="27" rx="1.6" fill="url(#hy)" {C}/><rect x="-19" y="-10" width="8" height="20" fill="url(#ny)" {C}/><rect x="-12" y="-12.5" width="24" height="25" rx="6" fill="url(#k)" {C}/><rect x="-6" y="-19" width="12" height="8" fill="url(#n)" {C}/><path d="M-8.5 -31C-8.5 -33.5 8.5 -33.5 8.5 -31L9.5 -17.5H-9.5Z" fill="url(#b)" stroke="#8d9295" stroke-opacity=".7" stroke-width=".7"/><rect x="11" y="-7" width="8" height="14" fill="url(#ny)" {C}/><rect x="18" y="-10" width="13" height="20" rx="1.6" fill="url(#hy)" {C}/>'''
if __name__=='__main__':
    B=128
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); g=b.new_page(viewport={"width":B,"height":B},device_scale_factor=K)
        for ad,ic in P.items():
            g.set_content(f'<style>html,body{{margin:0;background:transparent}}</style><svg xmlns="http://www.w3.org/2000/svg" width="{B}" height="{B}" viewBox="{-B/2} {-B/2} {B} {B}">{TANIM}{ic}</svg>'); g.screenshot(path=str(CIK/f'{ad}.png'),omit_background=True)
        b.close()
    print(len(P),'parça')
