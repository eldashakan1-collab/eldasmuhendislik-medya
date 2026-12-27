// eldaş mühendislik — ek 3D nesneler (kit.js'in devamı): yüzlü kombi, klima iç ünitesi, boks eldiveni, çaydanlık, buhar,
// eşanjör kesiti, kedi, soba, şampiyonluk kemeri, konfeti, rüzgâr çizgisi. Hepsi markasızdır; yüzler kit'teki karakterlerle aynı dildedir (koyu göz, basit ağız).
import * as K from './kit.js';
const { THREE, R, M, kutu, silindir, kure } = K;
const golge = m => { m.castShadow = m.receiveShadow = true; return m; };
export const P = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .4, clearcoat: .4, clearcoatRoughness: .35 }, o));
export const CELIK = () => P('#D3DAE2', { metalness: .92, roughness: .2, clearcoat: .6, clearcoatRoughness: .1 });
export const BAKIR = () => P('#D98A55', { metalness: .75, roughness: .3, clearcoat: .3 });

// kalınlığı değişen boru: r0 → r1
export function konikBoru(pts, r0, r1, mat, n = 60, k = 20) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(c, n, 1, k), p = g.attributes.position, m = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) { c.getPointAt(i / n, m); const r = r0 + (r1 - r0) * (i / n); for (let j = 0; j <= k; j++) { const q = i * (k + 1) + j; v.fromBufferAttribute(p, q).sub(m).multiplyScalar(r).add(m); p.setXYZ(q, v.x, v.y, v.z); } }
  g.computeVertexNormals(); const o = golge(new THREE.Mesh(g, mat)); o.userData.egri = c; return o;
}
export function torna(prof, mat, n = 72) { return golge(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(80), n), mat)); }

// --- yüz ---  .bak(x, y) .goz('acik'|'kapali'|'iri') .kas(k: -1 kızgın … 0 düz … 1 üzgün) .agiz('gulen'|'uzgun'|'titrek'|'saskin'|'duz')
export function yuzEkle(g, { y = 0, z = 0, goz = .2, ayr = .27, kasY = .36, agizY = -.36, agizR = .17 } = {}) {
  { const gizli = new THREE.Group(); gizli.visible = false; g.add(gizli); g = gizli; } // 27.12 kurumsal: cihazların yüzü yok
  const ak = P('#FFFFFF', { roughness: .12, clearcoat: 1 }), kara = P(R.koyu, { roughness: .2, clearcoat: 1 }), koyu = M(R.koyu, { roughness: .5 });
  const gozler = [-1, 1].map(s => { const b = new THREE.Group(); b.position.set(s * ayr, y, z); const w = golge(new THREE.Mesh(new THREE.SphereGeometry(goz, 36, 28), ak)); w.scale.set(1, 1.12, .5); b.add(w);
    const ir = new THREE.Group(); const p = new THREE.Mesh(new THREE.SphereGeometry(goz * .58, 28, 20), kara); p.scale.set(1, 1.1, .4); p.position.z = goz * .36; const h = new THREE.Mesh(new THREE.SphereGeometry(goz * .17, 14, 10), new THREE.MeshBasicMaterial({ color: '#fff' })); h.position.set(-goz * .18, goz * .24, goz * .58); ir.add(p, h); b.add(ir);
    const kp = golge(new THREE.Mesh(new THREE.TorusGeometry(goz * .8, goz * .14, 10, 28, Math.PI), koyu)); kp.rotation.z = Math.PI; kp.position.z = goz * .1; kp.scale.y = .55; b.add(kp); kp.visible = false;
    g.add(b); return { b, w, ir, kp }; });
  const kaslar = [-1, 1].map(s => { const k = golge(new THREE.Mesh(new THREE.CapsuleGeometry(goz * .19, goz * 1.35, 8, 16), koyu)); g.add(k); return [k, s]; });
  const agizlar = {};
  const yay = (rr, bas, uzn, kal) => golge(new THREE.Mesh(new THREE.TorusGeometry(rr, kal, 12, 36, uzn), koyu));
  { const a = yay(agizR, 0, Math.PI, agizR * .2); a.rotation.z = Math.PI; a.position.set(0, agizY + agizR * .5, z); agizlar.gulen = a; }
  { const a = yay(agizR, 0, Math.PI, agizR * .2); a.position.set(0, agizY - agizR * .4, z); agizlar.uzgun = a; }
  { const pts = []; for (let i = 0; i <= 8; i++) pts.push([(i - 4) * agizR * .36, agizY + (i % 2 ? 1 : -1) * agizR * .22, z]); agizlar.titrek = konikBoru(pts, agizR * .2, agizR * .2, koyu, 80, 12); }
  { const a = golge(new THREE.Mesh(new THREE.SphereGeometry(agizR * .75, 24, 18), koyu)); a.scale.set(.85, 1.1, .35); a.position.set(0, agizY, z); agizlar.saskin = a; }
  { const a = golge(new THREE.Mesh(new THREE.CapsuleGeometry(agizR * .2, agizR * 1.2, 8, 14), koyu)); a.rotation.z = Math.PI / 2; a.position.set(0, agizY, z); agizlar.duz = a; }
  Object.values(agizlar).forEach(a => g.add(a));
  const Y = {
    bak(x, yy) { gozler.forEach(o => o.ir.position.set(x * goz * .3, yy * goz * .34, 0)); return Y; },
    goz(ad, yalniz) { gozler.forEach((o, i) => { const kpl = ad === 'kapali' || (ad === 'kirp' && i === (yalniz ?? 1)); o.w.visible = o.ir.visible = !kpl; o.kp.visible = kpl; o.b.scale.setScalar(ad === 'iri' ? 1.18 : 1); }); return Y; },
    kas(k, yuk = 0) { kaslar.forEach(([m, s]) => { m.position.set(s * ayr, y + kasY + yuk, z + goz * .3); m.rotation.z = Math.PI / 2 + s * -k * .42; }); return Y; },
    agiz(ad) { for (const n in agizlar) agizlar[n].visible = n === ad; return Y; },
    kasGor(v) { kaslar.forEach(([m]) => m.visible = v); return Y; } };
  return Y.bak(0, 0).goz('acik').kas(0).agiz('gulen');
}

// --- kombi (yüzlü, bağlantı borulu) --- gövde 2 x 2.8 x 1; merkez gövde ortası
export function kombiYuz({ borular = true } = {}) {
  const g = new THREE.Group(), bey = P('#FCFBF8', { roughness: .28, clearcoat: .7 });
  const gv = kutu(2, 2.8, 1, null, { r: .2, mat: bey }); g.add(gv);
  const cz = kutu(1.86, .025, .03, '#D5DBE3', { r: .01 }); cz.position.set(0, -.98, .5); g.add(cz);
  const ek = kutu(.72, .24, .04, '#16263C', { r: .06, o: { roughness: .2 } }); ek.position.set(-.38, -1.19, .5); g.add(ek);
  const led = kure(.045, '#3FD07A', { o: { emissive: '#3FD07A', emissiveIntensity: 1.3 } }); led.position.set(-.62, -1.19, .53); g.add(led);
  for (const x of [.32, .66]) { const d = silindir(.1, .1, .07, '#E3E8EE'); d.rotation.x = Math.PI / 2; d.position.set(x, -1.19, .52); g.add(d); const c = kutu(.025, .1, .02, R.koyu, { r: .005 }); c.position.set(x, -1.16, .56); g.add(c); }
  if (borular) [[-.72, '#F2B632'], [-.36, '#E2553A'], [0, '#3C8BD9'], [.36, '#E2553A'], [.72, '#3C8BD9']].forEach(([x, c]) => { const b = silindir(.065, .065, .62, null, { mat: BAKIR() }); b.position.set(x, -1.68, 0); g.add(b); const s = silindir(.1, .1, .13, null, { mat: CELIK() }); s.position.set(x, -1.5, 0); g.add(s); const h = kutu(.2, .06, .09, c, { r: .02 }); h.position.set(x, -1.78, .1); g.add(h); });
  g.yuz = yuzEkle(g, { y: .34, z: .5, goz: .33, ayr: .42, kasY: .56, agizY: -.4, agizR: .25 }); g.led = led; return g;
}
// --- klima iç ünitesi --- gövde 3.6 x 1.15 x .85
export function klimaYuz() {
  const g = new THREE.Group(), bey = P('#FCFDFE', { roughness: .22, clearcoat: .8 });
  g.add(kutu(3.6, 1.15, .85, null, { r: .24, mat: bey }));
  const yar = kutu(2.9, .13, .1, '#2A3B52', { r: .05 }); yar.position.set(0, -.44, .4); g.add(yar);
  const kan = new THREE.Group(), k1 = kutu(2.9, .05, .3, null, { r: .02, mat: P('#EEF3F8') }); k1.position.z = .13; kan.add(k1); kan.position.set(0, -.5, .4); kan.rotation.x = .75; g.add(kan);
  const cz = kutu(3.3, .02, .03, '#D5DBE3', { r: .008 }); cz.position.set(0, -.3, .425); g.add(cz);
  const led = kure(.04, '#3FD07A', { o: { emissive: '#3FD07A', emissiveIntensity: 1.3 } }); led.position.set(1.5, -.18, .43); g.add(led);
  g.yuz = yuzEkle(g, { y: .16, z: .43, goz: .235, ayr: .34, kasY: .36, agizY: -.16, agizR: .13 }); g.kanat = kan; g.led = led; return g;
}
// --- boks eldiveni --- yumruk +y yönünde, bilek aşağıda; yaklaşık 1 x 1.6
export function eldiven(c = '#E30613', s = 1) {
  const g = new THREE.Group(), m = P(c, { roughness: .28, clearcoat: .9, clearcoatRoughness: .2 }), b = P('#FFFFFF', { roughness: .5 });
  const y = golge(new THREE.Mesh(new THREE.SphereGeometry(.5, 40, 30), m)); y.scale.set(1.02, 1, .92); y.position.y = .32; g.add(y);
  const y2 = golge(new THREE.Mesh(new THREE.SphereGeometry(.42, 36, 26), m)); y2.scale.set(1, .9, .9); y2.position.y = -.06; g.add(y2);
  const bp = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.15, .3, 10, 20), m)); bp.position.set(-s * .42, .14, .2); bp.rotation.set(.1, 0, s * -.35); g.add(bp);
  const bl = golge(new THREE.Mesh(new THREE.CylinderGeometry(.33, .36, .42, 40), m)); bl.position.y = -.42; g.add(bl);
  const bt = golge(new THREE.Mesh(new THREE.CylinderGeometry(.352, .372, .2, 40), b)); bt.position.y = -.5; g.add(bt);
  const dk = golge(new THREE.Mesh(new THREE.TorusGeometry(.3, .02, 8, 40, Math.PI), M('#FFFFFF'))); dk.position.set(0, .2, .43); dk.rotation.z = Math.PI; dk.scale.set(1, .4, 1); g.add(dk);
  return g;
}
// --- iki katlı çaydanlık --- taban y=0, boy ≈ 2.2, emzik +x
export function caydanlik() {
  const g = new THREE.Group(), ce = CELIK(), sy = P('#17191F', { roughness: .3, clearcoat: .8 });
  const kap = (r, h, y, emz) => { const k = new THREE.Group(); k.position.y = y;
    k.add(torna([[0, 0], [r * .8, 0], [r * .93, h * .06], [r * 1.02, h * .32], [r * .98, h * .62], [r * .8, h * .9], [r * .66, h], [0, h]], ce));
    const hl = golge(new THREE.Mesh(new THREE.TorusGeometry(r * .7, r * .045, 12, 60), ce)); hl.rotation.x = Math.PI / 2; hl.position.y = h * .98; k.add(hl);
    k.add(konikBoru([[r * .86, h * .3, 0], [r * 1.22, h * .42, 0], [r * 1.42, h * .72, 0], [r * 1.66, h * .98, 0]], r * .21, r * .1, ce));
    const sp = golge(new THREE.Mesh(new THREE.TorusGeometry(r * .5, r * .105, 16, 40, Math.PI), sy)); sp.position.set(-r * .84, h * .55, 0); sp.rotation.z = Math.PI / 2; sp.scale.set(.92, 1.05, 1); k.add(sp); return k; };
  g.add(kap(.86, .98, 0)); const u = kap(.6, .72, 1.0); g.add(u);
  const kpk = torna([[0, .2], [.12, .19], [.3, .13], [.43, .04], [.44, 0], [0, 0]], ce); kpk.position.y = 1.72; g.add(kpk);
  const tp = golge(new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 18), sy)); tp.position.y = 1.99; g.add(tp); g.kapak = kpk; g.topuz = tp; return g;
}
// --- buhar öbeği --- yol boyunca büyüyüp sonda küçülen dolgun bulut topları
export function buhar(yol, n = 9, r0 = .12, r1 = .42, { op = 1, c = '#FFFFFF' } = {}) {
  const g = new THREE.Group(), cu = new THREE.CatmullRomCurve3(yol.map(p => new THREE.Vector3(...p))), m = new THREE.MeshStandardMaterial({ color: c, roughness: 1, emissive: c, emissiveIntensity: .3, transparent: op < 1, opacity: op });
  for (let i = 0; i < n; i++) { const u = i / (n - 1), r = (r0 + (r1 - r0) * Math.sin(Math.min(1, u * 1.25) * Math.PI / 2)) * (u > .8 ? 1 - (u - .8) * 1.6 : 1), q = cu.getPointAt(u);
    for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.SphereGeometry(r * (k ? .72 : 1), 30, 22), m); t.castShadow = false; t.receiveShadow = true; t.position.set(q.x + (k ? Math.cos(i * 2.1 + k * 2.6) * r * .72 : 0), q.y + (k ? Math.sin(i * 1.7 + k * 2.6) * r * .5 : 0), q.z + (k ? .1 * r : 0)); g.add(t); } }
  return g;
}
// --- alev --- taban y=0, boy ≈ 1.25·s
export function alev(s = 1, { ic = '#FFE08A', dis = '#F97316' } = {}) {
  const g = new THREE.Group(), pr = (w, h) => [[0, 0], [w * .55, h * .06], [w * .5 + w * .35, h * .28], [w * .62, h * .55], [w * .25, h * .83], [0, h]];
  const d = torna(pr(.36, 1.25), new THREE.MeshStandardMaterial({ color: dis, emissive: dis, emissiveIntensity: .38, roughness: .5 }), 40); d.castShadow = false; g.add(d);
  const i = torna(pr(.2, .72), new THREE.MeshStandardMaterial({ color: ic, emissive: ic, emissiveIntensity: .7, roughness: .5 }), 32); i.castShadow = false; i.position.set(0, .04, .2); g.add(i); g.scale.setScalar(s); return g;
}
// --- eşanjör borusu kesiti --- x ekseni boyunca; uçlarda tam boru, ortada öne açılan pencere; içinde su, altta kireç, kabarcıklar
export function esanjorKesit({ L = 5.2, uc = 1.3, r = 1.15, kal = .17, kirec = true } = {}) {
  const g = new THREE.Group(), a0 = Math.PI * 1.30, a1 = Math.PI * 2.54; // açı a: z = -cos a, y = sin a; açık ağız kameraya ve hafif yukarı bakar
  const yuzZ = y => .59 * r - .2556 * (y + .81 * r), bm = BAKIR(); // yuzZ: suyun ön yüzü
  const uzat = (sh, d, x, m) => { const o = golge(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 220 }), m)); o.rotation.y = Math.PI / 2; o.position.x = x; g.add(o); return o; };
  const sh = new THREE.Shape(); sh.absarc(0, 0, r + kal, a0, a1, false); sh.absarc(0, 0, r, a1, a0, true); sh.closePath(); uzat(sh, L, -L / 2, bm);
  const hl = new THREE.Shape(); hl.absarc(0, 0, r + kal, 0, Math.PI * 2, false); const dl = new THREE.Path(); dl.absarc(0, 0, r, 0, Math.PI * 2, true); hl.holes.push(dl); uzat(hl, uc, -L / 2 - uc, bm); uzat(hl, uc, L / 2, bm);
  for (const x of [-L / 2 - .72, L / 2 + .72]) { const b = golge(new THREE.Mesh(new THREE.TorusGeometry(r + kal, .07, 14, 72), bm)); b.rotation.y = Math.PI / 2; b.position.x = x; g.add(b); }
  const sm = P('#3FA3F0', { transparent: true, opacity: .74, roughness: .08, clearcoat: 1 });
  const su = new THREE.Shape(); su.absarc(0, 0, r * .995, a0, a1, false); su.closePath(); uzat(su, L * .998, -L / 2, sm).castShadow = false;
  const td = new THREE.Shape(); td.absarc(0, 0, r * .99, 0, Math.PI * 2, false); uzat(td, uc * .98, -L / 2 - uc, sm).castShadow = false; uzat(td, uc * .98, L / 2, sm).castShadow = false;
  const rs = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  if (kirec) { const km = P('#F6EFE2', { roughness: .95, clearcoat: 0 }), km2 = P('#E2D6C1', { roughness: .95, clearcoat: 0 }), km3 = P('#CDBFA6', { roughness: .95, clearcoat: 0 });
    for (let i = 0; i < 260; i++) { const x = (rs(i, 4) - .5) * L * .985, tep = -.80 * r + (.30 + .16 * Math.sin(x * 2.1 + 1) + .1 * Math.sin(x * 5.3)) * r, y = -.74 * r + rs(i, 1) * (tep + .74 * r), b = golge(new THREE.Mesh(new THREE.IcosahedronGeometry(.1 + rs(i, 3) * .12, 1), [km, km, km2, km, km3][i % 5]));
      b.position.set(x, y, yuzZ(y) + .02 - rs(i, 2) * .12); b.scale.set(1.3, .85, .9); b.rotation.set(rs(i, 5) * 3, rs(i, 6) * 3, 0); g.add(b); } }
  const kb = new THREE.Group(); g.add(kb); const bb = P('#FFFFFF', { transparent: true, opacity: .95, roughness: .05, clearcoat: 1, emissive: '#FFFFFF', emissiveIntensity: .3 });
  for (let i = 0; i < 40; i++) { const u = rs(i, 8), b = new THREE.Mesh(new THREE.SphereGeometry(.045 + rs(i, 7) * .12 * (.4 + u), 24, 18), bb), y = -r * .28 + u * r * 1.05; b.position.set((rs(i, 9) - .5) * L * .92, y, yuzZ(y) + .01); kb.add(b); }
  g.kabarcik = kb; return g;
}
// --- kronometre --- çap ≈ 2, ibre açısı derece
export function kronometre(deg = 40) {
  const g = new THREE.Group(), ce = CELIK();
  const d = golge(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .32, 64), ce)); d.rotation.x = Math.PI / 2; g.add(d);
  const y = golge(new THREE.Mesh(new THREE.CylinderGeometry(.86, .86, .34, 64), P('#FFFFFF', { roughness: .3 }))); y.rotation.x = Math.PI / 2; g.add(y);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, c = kutu(i % 3 ? .04 : .07, i % 3 ? .1 : .18, .03, R.koyu, { r: .01 }); c.position.set(Math.sin(a) * .7, Math.cos(a) * .7, .18); c.rotation.z = -a; g.add(c); }
  const ib = new THREE.Group(), i1 = kutu(.07, .62, .05, '#E30613', { r: .03 }); i1.position.y = .27; ib.add(i1); ib.position.z = .21; ib.rotation.z = -deg * Math.PI / 180; g.add(ib);
  const gb = kure(.09, '#E30613'); gb.position.z = .22; g.add(gb);
  const t = golge(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .26, 24), ce)); t.position.y = 1.12; g.add(t); const t2 = golge(new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .13, 28), P('#E30613'))); t2.position.y = 1.29; g.add(t2);
  for (const s of [-1, 1]) { const k = golge(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .2, 20), ce)); k.position.set(s * .74, .82, 0); k.rotation.z = -s * .73; g.add(k); } g.ibre = v => { ib.rotation.z = -v * Math.PI / 180; }; return g;
}
// --- lastik ördek --- boy ≈ 1.3, yüzü +z
export function ordek() {
  const g = new THREE.Group(), s = P('#FFC928', { roughness: .3, clearcoat: .8 }), t = P('#F97316', { roughness: .35 }), k = P(R.koyu, { clearcoat: 1, roughness: .2 });
  const gv = golge(new THREE.Mesh(new THREE.SphereGeometry(.62, 40, 30), s)); gv.scale.set(1.0, .78, 1.12); gv.position.y = .45; g.add(gv);
  const ky = golge(new THREE.Mesh(new THREE.ConeGeometry(.26, .5, 28), s)); ky.position.set(0, .68, -.62); ky.rotation.x = -.95; g.add(ky);
  for (const x of [-1, 1]) { const kn = golge(new THREE.Mesh(new THREE.SphereGeometry(.3, 28, 20), s)); kn.scale.set(.35, .62, 1); kn.position.set(x * .6, .5, -.05); kn.rotation.z = x * -.25; g.add(kn); }
  const bs = golge(new THREE.Mesh(new THREE.SphereGeometry(.42, 40, 30), s)); bs.position.set(0, 1.12, .3); g.add(bs);
  const gg = golge(new THREE.Mesh(new THREE.SphereGeometry(.17, 28, 18), t)); gg.scale.set(1.3, .5, 1.1); gg.position.set(0, 1.04, .72); g.add(gg);
  for (const x of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.07, 18, 14), k); e.position.set(x * .17, 1.24, .65); g.add(e); } return g;
}
// --- duş başlığı + su --- başlık merkezi 0, su aşağı akar
export function dus({ n = 46, boy = 2.6, c = '#FF8A3C', isi = '#F97316' } = {}) {
  const g = new THREE.Group(), ce = CELIK();
  g.add(torna([[0, .3], [.16, .3], [.2, .16], [.78, .04], [.84, -.04], [.8, -.1], [0, -.1]], ce)); g.add(konikBoru([[0, .25, 0], [0, .62, 0], [.1, .92, -.1], [.75, 1.06, -.2], [1.35, 1.06, -.2]], .13, .13, ce)); const fl = golge(new THREE.Mesh(new THREE.CylinderGeometry(.3, .34, .12, 40), ce)); fl.rotation.z = -Math.PI / 2; fl.position.set(1.38, 1.06, -.2); g.add(fl);
  const dm = P(c, { roughness: .1, clearcoat: 1, emissive: isi, emissiveIntensity: .25 }), rs = i => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
  for (let i = 0; i < n; i++) { const a = rs(i) * Math.PI * 2, r = Math.sqrt(rs(i + 50)) * .7, u = rs(i + 99), d = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.032, .13 + rs(i + 7) * .12, 6, 12), dm)); d.position.set(Math.cos(a) * r * (1 + u * .25), -.25 - u * boy, Math.sin(a) * r); g.add(d); } return g;
}
// --- güneş gözlüğü --- iki cam arası ayr, cam yarıçapı r
export function gunesGozlugu(r = .32, ayr = .36) {
  const g = new THREE.Group(), c = P('#0B1220', { roughness: .08, clearcoat: 1, clearcoatRoughness: .02 }), f = P('#F97316', { roughness: .3 });
  for (const s of [-1, 1]) { const m = kutu(r * 2, r * 1.42, .1, null, { r: .045, mat: c }); m.position.set(s * ayr, 0, 0); g.add(m); const u = kutu(r * 2.12, .085, .13, null, { r: .04, mat: f }); u.position.set(s * ayr, r * .7, 0); g.add(u); const p = kutu(r * .28, r * .9, .02, '#9CC9F5', { r: .01, o: { transparent: true, opacity: .55 } }); p.position.set(s * ayr - r * .45, .02, .055); p.rotation.z = -.4; g.add(p); }
  const kp = kutu(ayr * .5, .08, .1, null, { r: .035, mat: f }); kp.position.y = r * .55; g.add(kp); return g;
}
// --- fatura kâğıdı --- 1.7 x 2.4, yüzü +z; üst metin HTML katmanında yazılmaz, çizgilerle gösterilir
export function kagit(w = 1.7, h = 2.4) {
  const g = new THREE.Group(), sh = new THREE.Shape(), n = 9; sh.moveTo(-w / 2, h / 2); sh.lineTo(w / 2, h / 2); sh.lineTo(w / 2, -h / 2); for (let i = 0; i < n; i++) { const x = w / 2 - (i + .5) * w / n; sh.lineTo(x, -h / 2 + .12); sh.lineTo(w / 2 - (i + 1) * w / n, -h / 2); } sh.closePath();
  g.add(golge(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }), P('#FFFFFF', { roughness: .7, clearcoat: 0 }))));
  const ci = (x, y, ww, c, hh = .075) => { const k = kutu(ww, hh, .02, c, { r: .01 }); k.position.set(x, y, .065); g.add(k); };
  ci(0, h * .36, w * .72, R.lac, .2); for (let i = 0; i < 4; i++) { ci(-w * .16, h * .16 - i * .27, w * .44, '#B8C4D4'); ci(w * .27, h * .16 - i * .27, w * .2, '#8FA0B8'); } ci(0, -h * .3, w * .76, '#F97316', .16); return g;
}
// --- kedi --- yere yayılmış gri tekir, yüzü +z; genişlik ≈ 2.2, boy (z) ≈ 3.6, taban y=0
// .nefes(t) .kuyruk(t) .goz(sol, sag: 0 kapalı … 1 açık) .kulak(k) .kafa (Group)
export function kedi({ c = '#929BAC', koyu = '#555E72', ak = '#F9F7F3' } = {}) {
  const g = new THREE.Group(), q = { roughness: .8, clearcoat: 0 }, m = P(c, q), mk = P(koyu, q), ma = P(ak, q), pm = P('#F08E99', { roughness: .5 }), kara = P('#1B2233', { roughness: .15, clearcoat: 1 });
  const el = (h, r, s, p, mat, d = [0, 0, 0]) => { const o = golge(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 30), mat)); o.scale.set(...s); o.position.set(...p); o.rotation.set(...d); h.add(o); return o; };
  const gv = new THREE.Group(); g.add(gv);
  el(gv, 1, [.98, .68, 1.42], [0, .64, -1.1], m); el(gv, .62, [.95, .82, 1.1], [.5, .44, -1.75], m); el(gv, .62, [.95, .82, 1.1], [-.5, .44, -1.75], m); el(gv, .7, [1, .75, .8], [0, .5, -.05], m);
  for (const dz of [-1.0, -.62, -.24, .14, .52]) { const k = Math.sqrt(1 - (dz / 1.42) ** 2), pts = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (.2 + .6 * i / 14); pts.push([Math.cos(a) * .952 * k, .64 + Math.sin(a) * .655 * k, -1.1 + dz + Math.sin(a) * .06]); } gv.add(konikBoru(pts, .052, .052, mk, 40, 10)); }
  for (const s of [-1, 1]) { const b = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.19, .72, 12, 24), m)); b.rotation.x = Math.PI / 2; b.position.set(s * .56, .19, .55); g.add(b); el(g, .225, [1, .82, 1.12], [s * .56, .185, 1.05], ma); for (const t of [-.07, .07]) { const l = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.012, .09, 4, 8), mk)); l.position.set(s * .56 + t, .2, 1.295); l.rotation.x = .25; g.add(l); } el(g, .3, [.8, .55, 1.3], [s * .98, .17, -1.45], ma, [0, s * .2, 0]); }
  const kf = new THREE.Group(); kf.position.set(0, .7, .46); g.add(kf);
  el(kf, .66, [1.12, .93, .94], [0, 0, 0], m);
  const kul = [-1, 1].map(s => { const k = new THREE.Group(); k.position.set(s * .42, .42, -.02); k.rotation.set(-.08, s * .25, -s * .3); const d = golge(new THREE.Mesh(new THREE.ConeGeometry(.27, .52, 36), m)); d.scale.z = .6; d.position.y = .16; const ic = golge(new THREE.Mesh(new THREE.ConeGeometry(.17, .34, 30), pm)); ic.scale.z = .45; ic.position.set(0, .13, .09); k.add(d, ic); kf.add(k); return k; });
  for (const s of [-1, 1]) { el(kf, .215, [1.12, .84, .85], [s * .15, -.22, .5], ma); } el(kf, .14, [1.15, .8, .9], [0, -.36, .47], ma); el(kf, .062, [1.4, .85, .8], [0, -.11, .69], pm);
  for (const s of [-1, 1]) { const a = golge(new THREE.Mesh(new THREE.TorusGeometry(.075, .016, 8, 20, Math.PI), mk)); a.rotation.z = Math.PI; a.position.set(s * .075, -.19, .69); kf.add(a); }
  for (const s of [-1, 0, 1]) { const a = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.035, .17, 6, 12), mk)); a.position.set(s * .15, .43 - Math.abs(s) * .03, .452); a.rotation.set(-.8, 0, s * -.25); kf.add(a); }
  for (const s of [-1, 1]) for (const [y, u] of [[.02, .2], [-.13, .16]]) { const a = golge(new THREE.Mesh(new THREE.CapsuleGeometry(.03, u, 6, 12), mk)); a.position.set(s * .635, y, .3); a.rotation.set(0, s * 1.0, Math.PI / 2 + s * .15); kf.add(a); }
  for (const s of [-1, 1]) for (const i of [-1, 0, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.007, .004, .62, 6), ma); b.position.set(s * .52, -.2 + i * .06, .56); b.rotation.set(0, s * -.35, Math.PI / 2 + s * i * .16); kf.add(b); }
  const gozler = [-1, 1].map(s => { const o = new THREE.Group(); o.position.set(s * .285, .05, .545); o.rotation.y = s * .42; const kp = golge(new THREE.Mesh(new THREE.TorusGeometry(.125, .026, 10, 28, Math.PI), kara)); kp.rotation.z = Math.PI; kp.scale.y = .62; kp.position.set(0, .03, .055); kp.rotation.x = -.06; o.add(kp);
    const ac = new THREE.Group(); const i1 = golge(new THREE.Mesh(new THREE.SphereGeometry(.15, 30, 22), P('#D7E05A', { roughness: .15, clearcoat: 1 }))); i1.scale.set(1, .92, .4); const i2 = new THREE.Mesh(new THREE.SphereGeometry(.09, 24, 18), kara); i2.scale.set(.55, 1.2, .4); i2.position.z = .04; const h = new THREE.Mesh(new THREE.SphereGeometry(.026, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff' })); h.position.set(-.03, .05, .085); ac.add(i1, i2, h); o.add(ac); kf.add(o); return { kp, ac }; });
  g.goz = (a, b) => [a, b].forEach((k, i) => { gozler[i].kp.visible = k < .15; gozler[i].ac.visible = k >= .15; gozler[i].ac.scale.set(1, Math.max(.1, k), 1); }); g.goz(0, 0);
  g.kulak = (k, i = 1) => { kul[i].rotation.z = (i ? -1 : 1) * (.3 + k * .35); };
  const kt = []; for (let i = 0; i < 22; i++) kt.push(el(g, .15 - i * .0022, [1, 1, 1], [0, 0, 0], i % 4 === 3 || i > 18 ? mk : m));
  g.kuyruk = t => kt.forEach((o, i) => { const u = i / 21, a = -2.25 + u * 2.5, w = Math.sin(t * 1.8 - u * 2.2) * .22 * u; o.position.set(.35 + 1.05 * Math.cos(a * .9) * (1 - .1 * u) + .55 * u + w * .5, .17 + Math.max(0, u - .8) * (.9 + Math.sin(t * 2.6) * .5), -1.95 + 1.0 * Math.sin(a) + 1.25 * u + w); }); g.kuyruk(0);
  g.nefes = t => { const n = Math.sin(t * 2.3); gv.scale.set(1 + n * .012, 1 + n * .035, 1); kf.position.y = .7 + n * .018; }; g.kafa = kf; return g;
}
// --- kömür sobası --- taban y=0, boy ≈ 2 + boru
export function soba(mat) {
  const g = new THREE.Group(), m = mat || P('#3A3F4B', { roughness: .5 }), ekle = (o, x, y, z, d = [0, 0, 0]) => { o.position.set(x, y, z); o.rotation.set(...d); g.add(golge(o)); };
  ekle(new THREE.Mesh(new THREE.CylinderGeometry(.68, .74, 1.5, 48), m), 0, 1.08, 0); ekle(new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, .1, 48), m), 0, 1.88, 0); ekle(new THREE.Mesh(new THREE.CylinderGeometry(.86, .86, .1, 48), m), 0, .32, 0);
  for (const a of [.5, 2.6, 4.7]) ekle(new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .36, 16), m), Math.cos(a) * .6, .14, Math.sin(a) * .6);
  ekle(new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, 2.5, 32), m), 0, 3.1, -.2); ekle(new THREE.Mesh(new THREE.SphereGeometry(.21, 28, 20), m), 0, 4.35, -.2); ekle(new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, 1.2, 32), m), 0, 4.35, -.8, [Math.PI / 2, 0, 0]);
  const kp = kutu(.6, .5, .1, null, { r: .06, mat: mat || P('#F97316', { emissive: '#F97316', emissiveIntensity: .5 }) }); kp.position.set(0, .98, .72); g.add(kp); return g;
}
// --- çarpı işareti --- yaklaşık 1.5 x 1.5
export function carpi(c = '#E30613') { const g = new THREE.Group(); for (const s of [-1, 1]) { const k = kutu(1.75, .34, .22, null, { r: .1, mat: P(c, { emissive: c, emissiveIntensity: .25 }) }); k.rotation.z = s * Math.PI / 4; k.position.z = s * .02; g.add(k); } return g; }
// --- duvar saati --- çap ≈ 2; .kur(saat) (12 saatlik, ondalıklı)
export function saat(c = '#0A2F6B') {
  const g = new THREE.Group(), d = golge(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .18, 64), P(c))); d.rotation.x = Math.PI / 2; g.add(d); const y = golge(new THREE.Mesh(new THREE.CylinderGeometry(.86, .86, .2, 64), P('#FFFFFF'))); y.rotation.x = Math.PI / 2; g.add(y);
  for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, k = kutu(.05, i % 3 ? .1 : .18, .03, R.koyu, { r: .01 }); k.position.set(Math.sin(a) * .7, Math.cos(a) * .7, .11); k.rotation.z = -a; g.add(k); }
  const kol = (b, w, cc, z) => { const h = new THREE.Group(), k = kutu(w, b, .04, cc, { r: .02 }); k.position.y = b / 2 - .05; h.add(k); h.position.z = z; g.add(h); return h; }; const ak = kol(.45, .09, R.koyu, .13), ye = kol(.66, .06, '#F97316', .16); const p = kure(.07, R.koyu); p.position.z = .17; g.add(p);
  g.kur = s => { ak.rotation.z = -s / 6 * Math.PI; ye.rotation.z = -s * 2 * Math.PI; }; g.kur(10.15); return g;
}
// --- termometre (rakamsız) --- taban y=0, boy ≈ 3; .doldur(k 0–1, renk)
export function termometre() {
  const g = new THREE.Group(), cam = P('#FFFFFF', { transparent: true, opacity: .42, roughness: .05, clearcoat: 1 }), sv = new THREE.MeshStandardMaterial({ color: '#E30613', emissive: '#E30613', emissiveIntensity: .35, roughness: .3 });
  const gv = kutu(.92, 3.3, .22, '#FFFFFF', { r: .4 }); gv.position.set(0, 1.62, -.12); g.add(gv);
  const t = new THREE.Mesh(new THREE.CapsuleGeometry(.2, 2.1, 12, 28), cam); t.position.set(0, 1.75, .1); g.add(t); const b = golge(new THREE.Mesh(new THREE.SphereGeometry(.34, 32, 24), sv)); b.position.set(0, .5, .12); g.add(b);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, 1, 24), sv); s.position.set(0, 1, .12); g.add(s); for (let i = 0; i < 6; i++) { const l = kutu(i % 2 ? .12 : .2, .035, .02, '#94A3B8', { r: .01 }); l.position.set(.33, .98 + i * .34, .01); g.add(l); }
  g.doldur = (k, c) => { const h = Math.max(.02, k * 2.05); s.scale.y = h; s.position.y = .72 + h / 2; if (c) { sv.color.set(c); sv.emissive.set(c); } }; g.doldur(.3); return g;
}
// --- aç/kapa düğmesi --- .ac(k 0 kapalı … 1 açık)
export function dugme() {
  const g = new THREE.Group(); g.add(kutu(1.5, 2.1, .16, '#FFFFFF', { r: .16 })); const yv = kutu(.8, 1.4, .1, '#E6EBF1', { r: .12 }); yv.position.z = .06; g.add(yv);
  const k = kutu(.66, 1.22, .22, null, { r: .1, mat: P('#F8FAFC') }); k.position.z = .16; g.add(k); const l = kure(.07, '#94A3B8'); l.position.set(0, .82, .1); g.add(l);
  g.ac = v => { k.rotation.x = lerp1(.2, -.2, v); l.material.color.set(v > .5 ? '#F97316' : '#94A3B8'); l.material.emissive.set(v > .5 ? '#F97316' : '#000000'); }; g.ac(0); return g;
}
const lerp1 = (a, b, k) => a + (b - a) * k;
// --- şampiyonluk kemeri --- w x d gövdeye sarılır, ortasında alev armalı altın levha; merkez kayışın ortası
export function kemer(w = 2, d = 1, h = .5) {
  const g = new THREE.Group(), al = P('#FFC83D', { metalness: .35, roughness: .22, clearcoat: 1, emissive: '#FFA800', emissiveIntensity: .2 }), al2 = P('#F2A516', { metalness: .3, roughness: .28, clearcoat: 1, emissive: '#D97F00', emissiveIntensity: .16 });
  g.add(kutu(w + .14, h, d + .14, null, { r: Math.min(.22, h / 2 - .01), mat: P('#1B2233', { roughness: .45 }) }));
  const z = d / 2 + .1, lv = new THREE.Group(); lv.position.z = z; g.add(lv);
  const dk = (r, k, m, zz) => { const o = golge(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, k, 64), m)); o.rotation.x = Math.PI / 2; o.position.z = zz; lv.add(o); return o; };
  dk(h * 1.12, .12, al, 0); dk(h * .9, .06, al2, .07); const hk = golge(new THREE.Mesh(new THREE.TorusGeometry(h * 1.0, .035, 14, 64), al)); hk.position.z = .08; lv.add(hk);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = kure(.045, null, { mat: al }); b.position.set(Math.cos(a) * h * 1.12, Math.sin(a) * h * 1.12, .05); lv.add(b); }
  const a = alev(h * .98, { dis: '#F0480E', ic: '#FFF0B8' }); a.position.set(0, -h * .6, .1); a.scale.z *= .45; lv.add(a);
  for (const s of [-1, 1]) { const p = kutu(h * .62, h * .74, .1, null, { r: .05, mat: al }); p.position.set(s * (w / 2 - h * .3), 0, z - .02); g.add(p); const q = kutu(h * .4, h * .5, .06, null, { r: .03, mat: al2 }); q.position.set(s * (w / 2 - h * .3), 0, z + .04); g.add(q); }
  return g;
}
// --- konfeti --- [x0, x1, y0, y1, z0, z1] kutusu içinde n parça; aynı tohum aynı dağılımı verir
export function konfeti(n = 60, [x0, x1, y0, y1, z0, z1] = [-5, 5, 0, 4, -1, 1], renk = ['#FFB31A', '#FFFFFF', '#3E8BFF', '#FFD98A', '#F97316'], tohum = 3) {
  const g = new THREE.Group(), rs = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7 + tohum * 17.3) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < n; i++) { const c = renk[i % renk.length], k = .75 + rs(i, 7) * .6, o = i % 4 === 3 ? silindir(.075 * k, .075 * k, .018, c) : kutu(.19 * k, .1 * k, .018, c, { r: .008 }); o.castShadow = false; o.position.set(x0 + rs(i, 1) * (x1 - x0), y0 + rs(i, 2) * (y1 - y0), z0 + rs(i, 3) * (z1 - z0)); o.rotation.set(rs(i, 4) * 6, rs(i, 5) * 6, rs(i, 6) * 6); g.add(o); }
  return g;
}
// --- rüzgâr çizgisi --- soldan sağa boy kadar gider, ucu yukarı (yon 1) ya da aşağı (yon -1) kıvrılır
export function ruzgar(boy = 2, r = .3, yon = 1, c = '#FFFFFF', kal = .055) {
  const pts = [[0, 0, 0], [boy * .35, .035 * yon, 0], [boy * .7, -.02 * yon, 0]]; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI * 1.55, q = r * (1 - i / 12 * .22); pts.push([boy + Math.cos(a) * q, yon * (r + Math.sin(a) * q), 0]); }
  const o = konikBoru(pts, kal * .55, kal, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .45, roughness: .9 }), 120, 14); o.castShadow = false; return o;
}
