"""Eldaş Mühendislik — 3D Reels kabuğu üretir.

Kullanım: python3 araclar/reel3d.py reels/3d/<ad>.json   →  reels/<ad>-3d.html
JSON: {"ad", "sure", "title", "aciklama", "sekme", "baslik": [s1, s2], "baslikPx", "soru": [s1, s2], "soruPx",
       "soruT", "sonT", "rozet": [x, y] | null, "logo": "siyah"|"beyaz"|null, "logoY", "hap": [[t0, t1, metin, renk], ...],
       "bg": "#EEF2F6"}
Sahne: reels/3d/<ad>.js  →  export function kur3(K, S) { ...; return (t, E) => { ... } }
  K: kit.js modülü, S: kur() sonucu (scene, cam, ekran…), E.etiket(anahtar, metin, renk, Vector3|{x,y}, opaklık, boyut)
Kabuk: arka plan + kart gölgesi (SVG), 3D tuval (kart alanı 992×1000, köşe 36), etiket katmanı, başlık kartı, alt hap, kapanış rozeti/logo.
"""
import html
import json
import pathlib
import sys

KOK = pathlib.Path(__file__).resolve().parent.parent
UST = 430  # 992x1000 sahne kadrajının tam ekrandaki üst kenarı (px)


def main() -> None:
    cfg = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    e = html.escape
    ad = cfg["ad"]
    b1, b2 = cfg["baslik"]
    s1, s2 = cfg["soru"]
    bp, sp = cfg.get("baslikPx", 90), cfg.get("soruPx", 80)
    kn = cfg.get("kanca")
    if kn:
        ky = kn.get("y", 1120)
        def kpx(m): return min(kn.get("px", 96), int(860 / (len(m) * .56)))
        p1, p2 = kpx(kn["s1"]), kpx(kn["s2"])
        kanca_svg = (f'<g id="kanca"><g filter="url(#golge2)"><rect x="84" y="{ky}" width="912" height="300" rx="36" fill="#0A2F6B"/></g>'
                     f'<text class="o9" x="540" y="{ky + 128}" font-size="{p1}" fill="#FFFFFF" text-anchor="middle">{e(kn["s1"])}</text>'
                     f'<text class="o9" x="540" y="{ky + 128 + int(max(p1, p2) * 1.08)}" font-size="{p2}" fill="#F97316" text-anchor="middle">{e(kn["s2"])}</text>'
                     f'<g filter="url(#golgeK)" transform="translate(960 {ky + 14})"><circle r="48" fill="#F7B32B"/><text class="n9" x="0" y="24" font-size="68" fill="#1E293B" text-anchor="middle">?</text></g></g>')
    else:
        kanca_svg = ""
    mk = cfg.get("maskot")
    maskot_svg = ""
    if mk:
        from PIL import Image
        rk = bool((cfg.get("kart") or {}).get("tip") == "reklam")
        def gor(id_, poz, x, alt, boy):
            w, h = Image.open(KOK / f"marka/maskot/{poz}.png").size
            en = boy * w / h
            x = x if x >= 0 else 1036 + x - en
            return (f'<g id="{id_}" data-x="{x + en / 2:.0f}" data-y="{alt}"><image href="../marka/maskot/{poz}.png" x="{x:.0f}" y="{alt - boy}" width="{en:.0f}" height="{boy}"/></g>')
        ky2 = (kn or {}).get("y", 1120)
        maskot_svg = gor("maskotAc", mk["ac"], 40 if mk["yan"] == "sol" else -10, 1500, 560) + gor("maskotSon", mk["son"], 40, 1500, 520)
    rozet = cfg.get("rozet")
    logo = cfg.get("logo")
    kc = cfg.get("kart")
    kart = ""
    if kc and kc.get("tip") == "reklam":
        kart = (f'<g id="kartSon" opacity="0"><rect x="0" y="0" width="1080" height="1920" fill="#0A2F6B"/>'
                f'<text class="o9" x="540" y="830" font-size="138" fill="#FFFFFF" text-anchor="middle">{e(kc["s1"])}</text>'
                f'<text class="n9" x="540" y="930" font-size="52" fill="#F97316" text-anchor="middle">{e(kc["s2"])}</text>'
                f'<g id="kartCagri" filter="url(#golgeK)"><rect x="150" y="990" width="780" height="150" rx="30" fill="#F97316"/>'
                f'<text class="n9" x="540" y="1084" font-size="54" fill="#FFFFFF" text-anchor="middle">{e(kc["cagri"])}</text></g>'
                f'<image href="../marka/logo-beyaz.svg" x="440" y="1330" width="200" height="105"/></g>')
    elif kc:
        kart = (f'<g id="kartSon" opacity="0"><rect x="0" y="0" width="1080" height="1920" fill="#0A2F6B"/>'
                f'<text class="o9" x="540" y="860" font-size="{kc.get("px", 76)}" fill="#FFFFFF" text-anchor="middle">{e(kc["s1"])}</text>'
                f'<text class="o9" x="540" y="960" font-size="{kc.get("px2", 50)}" fill="#F97316" text-anchor="middle">{e(kc["s2"])}</text>'
                f'<g id="kartCagri" filter="url(#golgeK)"><rect x="220" y="1050" width="640" height="104" rx="52" fill="#F97316"/>'
                f'<text class="n9" x="540" y="1118" font-size="44" fill="#FFFFFF" text-anchor="middle">{e(kc["cagri"])}</text></g>'
                f'<image href="../marka/isaret-beyaz.svg" x="420" y="1240" width="48" height="48"/>'
                f'<text class="o7" x="480" y="1276" font-size="36" fill="#FFFFFF">eldaş mühendislik</text></g>')
    sayfa = f'''<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="sure" content="{cfg["sure"]}">
<title>{e(cfg["title"])}</title>
<link rel="stylesheet" href="../fontlar/fontlar.css">
<style>
  /* {e(cfg.get("aciklama", ""))} — 3D (three.js, reels/3d/kit.js); kabuk: araclar/reel3d.py. */
  html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #F8FAFC; }}
  svg {{ display: block; }}
  .lg {{ font-family: 'League Gothic', sans-serif; }}
  .n9 {{ font-family: 'Nunito', sans-serif; font-weight: 900; }}
  .o9 {{ font-family: 'Outfit', sans-serif; font-weight: 900; letter-spacing: -2px; }}
  .o7 {{ font-family: 'Outfit', sans-serif; font-weight: 700; }}
  .mono {{ font-family: 'JetBrains Mono', monospace; font-weight: 500; }}
  #arka, #ust {{ position: absolute; left: 0; top: 0; }}
  #kart {{ position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden; }}
  #c {{ width: 1080px; height: 1920px; display: block; }}
  #etk {{ position: absolute; left: 0; top: {UST}px; width: 992px; height: 1000px; transform: scale({1080/992:.5f}); transform-origin: 0 0; pointer-events: none; }}
  .pill {{ position: absolute; transform: translate(-50%, -50%); white-space: nowrap; color: #fff; border-radius: 14px;
          font-family: 'Outfit', sans-serif; font-weight: 700; letter-spacing: 0; padding: 7px 20px 9px; box-shadow: 0 4px 10px rgba(30,41,59,.18); }}
</style>
</head>
<body>
<div id="kart"><canvas id="c" width="1080" height="1920"></canvas><div id="etk"></div></div>
<svg id="ust" width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="golge2" x="-25%" y="-25%" width="150%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#1E293B" flood-opacity=".16"/></filter>
    <filter id="golgeK" x="-25%" y="-25%" width="150%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#1E293B" flood-opacity=".2"/></filter>
  </defs>
  {kart}
  <g id="sonRozet" opacity="0" filter="url(#golgeK)"><circle r="54" fill="#F7B32B"/><text class="n9" x="0" y="26" font-size="76" fill="#1E293B" text-anchor="middle">?</text></g>
  {f'<image id="sonLogo" opacity="0" href="../marka/logo-{logo}.svg" x="460" y="1360" width="160" height="84"/>' if logo else ''}
  {maskot_svg}
  {kanca_svg}
  <g id="imza" opacity="0"><rect id="imzaZ" x="60" y="256" height="60" rx="30" fill="#0A2F6B" fill-opacity=".88"/><image href="../marka/isaret-beyaz.svg" x="80" y="270" width="32" height="32"/><text id="imzaY" class="o7" x="124" y="295" font-size="26" fill="#FFFFFF">eldaş mühendislik</text></g>
  <g id="bant">
    <g filter="url(#golge2)">
      <rect id="sekme" x="60" y="146" width="420" height="76" rx="18" fill="#0A2F6B"/>
      <rect x="60" y="200" width="960" height="292" rx="30" fill="#0A2F6B"/>
      <rect x="60" y="200" width="44" height="44" fill="#0A2F6B"/>
    </g>
    <text id="sekmeYazi" class="mono" x="90" y="190" font-size="24" fill="#FFFFFF" letter-spacing="3">{e(cfg["sekme"])}</text>
    <g id="bantBaslik">
      <text class="o9" x="102" y="308" font-size="{bp}" fill="#FFFFFF">{e(b1)}</text>
      <text class="o9" x="102" y="{308 + int(bp * 1.04)}" font-size="{bp}" fill="#F97316">{e(b2)}</text>
    </g>
    <g id="bantSoru" opacity="0">
      <text class="o9" x="102" y="302" font-size="{sp}" fill="#FFFFFF">{e(s1)}</text>
      <text class="o9" x="102" y="{302 + int(sp * 1.15)}" font-size="{sp}" fill="#F97316">{e(s2)}</text>
    </g>
    <g opacity=".85">
      <image id="imzaIsaret" href="../marka/isaret-beyaz.svg" x="0" y="442" width="32" height="32"/>
      <text id="imzaYazi" class="o7" x="980" y="467" font-size="25" fill="#FFFFFF" text-anchor="end">eldaş mühendislik</text>
    </g>
  </g>
  <g id="hap" opacity="0" filter="url(#golge2)">
    <rect id="hapZemin" x="0" y="1480" height="92" rx="46" fill="#F97316"/>
    <text id="hapYazi" class="n9" x="540" y="1541" font-size="44" fill="#FFFFFF" text-anchor="middle"></text>
  </g>
</svg>
<script type="module">
window.HAZIR = false;
import * as K from './3d/kit.js';
import {{ kur3 }} from './3d/{ad}.js';
const $ = id => document.getElementById(id);
const {{ seg, ease, zipla }} = K;
const S = K.kur($('c'), {{ bg: {json.dumps(cfg.get("bg", "#EEF2F6"))}, tam: {UST} }});
const HAP = {json.dumps(cfg["hap"], ensure_ascii=False)};
const KART = {json.dumps(kc)};
const KANCA_T = 3, KANCA_Y = {(cfg.get("kanca") or {}).get("y", 1120)};
const SORU_T = {cfg["soruT"]}, SON_T = {cfg.get("sonT", cfg["soruT"])}, ROZET = {json.dumps(rozet)};
const etk = $('etk'), pills = new Map();
const E = {{
  _kul: new Set(),
  etiket(k, metin, renk, p, op = 1, px = 24, o = {{}}) {{
    if (op <= .01 || !p) return;
    let d = pills.get(k); if (!d) {{ d = document.createElement('div'); d.className = 'pill'; etk.append(d); pills.set(k, d); }}
    const q = p.isVector3 ? S.ekran(p) : p;
    if (!o.font && metin.length > 1 && metin === metin.toLocaleUpperCase('tr')) metin = metin[0] + metin.slice(1).toLocaleLowerCase('tr');
    d.textContent = metin; d.style.background = renk; d.style.fontSize = px + 'px'; d.style.color = o.yazi || '#fff';
    d.style.fontFamily = o.font === 'lg' ? "'League Gothic', sans-serif" : o.font === 'n9' ? "'Nunito', sans-serif" : o.font === 'o9' ? "'Outfit', sans-serif" : ''; d.style.fontWeight = (o.font === 'n9' || o.font === 'o9') ? 900 : ''; d.style.letterSpacing = o.font ? (o.font === 'lg' ? '3px' : o.font === 'o9' ? '-2px' : '0') : '';
    d.style.borderRadius = o.kose != null ? o.kose + 'px' : ''; d.style.padding = o.dolgu || ''; d.style.transform = `translate(-50%, -50%) scale(${{o.olcek ?? 1}}) rotate(${{o.don || 0}}deg)`; if (o.css) Object.assign(d.style, o.css);
    d.style.top = q.y + 'px';
    if (o.sol) {{ d.style.transform = `translate(0, -50%) scale(${{o.olcek ?? 1}})`; d.style.transformOrigin = 'left center'; d.style.left = q.x + 'px'; }}
    else {{ d.style.transformOrigin = ''; const w2 = d.offsetWidth / 2 + 16; d.style.left = Math.max(w2, Math.min(992 - w2, q.x)) + 'px'; }}
    d.style.opacity = op; d.style.display = ''; this._kul.add(k);
  }}
}};
function hap(t) {{
  let a = null; for (const h of HAP) if (t >= h[0] - .25 && t < h[1]) a = h;
  if (!a) {{ $('hap').setAttribute('opacity', 0); return; }}
  const g = (a[0] <= 0 ? 1 : seg(t, a[0] - .25, a[0])) * (1 - seg(t, a[1] - .2, a[1]));
  $('hapYazi').textContent = a[2];
  const w = $('hapYazi').getComputedTextLength() + 100;
  $('hapZemin').setAttribute('x', 540 - w / 2); $('hapZemin').setAttribute('width', w); $('hapZemin').setAttribute('fill', a[3]);
  $('hap').setAttribute('opacity', g); $('hap').setAttribute('transform', `translate(0 ${{(1 - g) * 18}})`);
}}
const guncelle = kur3(K, S);
const KN = {json.dumps((cfg.get("hiz") or {}).get("KN"))}, SURE = {cfg["sure"]};
let U = 0;
const W = u => {{ if (!KN) return u; for (let i = 1; i < KN.length; i++) {{ const [a, x] = KN[i - 1], [b, y] = KN[i]; if (u <= b) return x + (y - x) * Math.max(0, u - a) / Math.max(1e-6, b - a); }} return KN[KN.length - 1][1]; }};
window.setT = u => {{
  U = u; const t = W(u);
  $('sekme').setAttribute('width', $('sekmeYazi').getComputedTextLength() + 60);
  $('imzaIsaret').setAttribute('x', 980 - $('imzaYazi').getComputedTextLength() - 44);
  hap(t);
  const kc = $('kanca'); if (kc) {{ const t = U, c = KANCA_T, o = 1 - seg(t, c, c + .35), cik = ease(seg(t, c, c + .35));
    kc.setAttribute('opacity', o); kc.style.display = o > 0 ? '' : 'none';
    kc.setAttribute('transform', `translate(540 ${{KANCA_Y + 150 + cik * 60}}) scale(${{1 + .025 * Math.sin(t * 7)}}) translate(-540 ${{-(KANCA_Y + 150)}})`); }}
  const so = seg(t, SORU_T, SORU_T + .4), bg = Math.max(1 - seg(u, 3, 3.3), so), pop = 1 + .035 * Math.max(0, Math.sin(Math.min(1, u / .5) * Math.PI)) + (so < .01 ? .008 * Math.sin(u * 6) : 0);
  $('bant').setAttribute('opacity', bg); $('bant').setAttribute('transform', `translate(540 ${{445 - (1 - bg) * 40}}) scale(${{pop}}) translate(-540 -335)`);
  $('imza').setAttribute('opacity', KART && KART.tip === 'reklam' && t >= KART.t0 ? 0 : 1 - bg); $('imzaZ').setAttribute('width', $('imzaY').getComputedTextLength() + 92);
  $('bantBaslik').setAttribute('opacity', u < 3.3 ? 1 : 0); $('bantSoru').setAttribute('opacity', so);
  if (ROZET) {{ const r = ease(seg(t, SON_T + .4, SON_T + .8)); $('sonRozet').setAttribute('opacity', r > 0 ? 1 : 0);
    $('sonRozet').setAttribute('transform', `translate(${{540 + (ROZET[0] - 540) * 1.0887}} ${{ {UST} + (ROZET[1] - 478) * 1.0887 + Math.sin(t * 4) * 6}}) scale(${{Math.max(.001, r)}})`); }}
  if (KART) {{ $('kartSon').setAttribute('opacity', seg(t, KART.t0, KART.t0 + .3) * (1 - seg(t, KART.t1, KART.t1 + .3)));
    if (KART.cagriT != null) {{ const c = seg(t, KART.cagriT, KART.cagriT + .35), z = c <= 0 ? 0 : 1 + Math.sin(c * Math.PI) * .12;
      $('kartCagri').setAttribute('opacity', c > 0 ? 1 : 0); $('kartCagri').setAttribute('transform', `translate(540 1065) scale(${{Math.max(.001, c >= 1 ? 1 : z * c)}}) translate(-540 -1065)`); }}
    else $('kartCagri').setAttribute('transform', `translate(540 1102) scale(${{1 + .04 * Math.sin(t * 8)}}) translate(-540 -1102)`); }}
  const lg = $('sonLogo'); if (lg) lg.setAttribute('opacity', seg(t, SON_T, SON_T + .4));
  const ma = $('maskotAc'), ms = $('maskotSon');
  if (ma) {{ const c = ease(seg(u, KANCA_T, KANCA_T + .3)); ma.style.display = c < 1 ? '' : 'none';
    ma.setAttribute('transform', `translate(0 ${{c * 1100 + Math.abs(Math.sin(u * 5)) * -10}}) rotate(${{Math.sin(u * 5) * 2}} ${{ma.dataset.x}} ${{ma.dataset.y}})`); }}
  if (ms) {{ const c = ease(seg(t, SON_T + .1, SON_T + .7)); ms.style.display = c > 0 ? '' : 'none';
    ms.setAttribute('transform', `translate(0 ${{(1 - c) * 1100}}) rotate(${{Math.sin(u * 5) * 2}} ${{ms.dataset.x}} ${{ms.dataset.y}})`); }}
  E._kul.clear();
  guncelle(t, E);
  for (const [k, d] of pills) if (!E._kul.has(k)) d.style.display = 'none';
  S.ciz();
}};
await document.fonts.ready;
window.setT(0);
window.HAZIR = true;
</script>
</body>
</html>
'''
    cikti = KOK / "reels" / f"{ad}-3d.html"
    cikti.write_text(sayfa, encoding="utf-8")
    print(cikti.relative_to(KOK))


if __name__ == "__main__":
    main()
