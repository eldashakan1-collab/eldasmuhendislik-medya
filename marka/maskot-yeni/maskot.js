// eldaş mühendislik — yeni maskot (3D, eklemli). Alev biçimli usta: ısı (turuncu alev) + iş (lacivert tulum, gözlük, anahtar).
// kullanım: const m = maskot(logoDokusu); m.poz('selam', t); m.yuz({...}); sahneye m.kok eklenir. Ayak tabanı y=0, boy ≈ 5.2
import * as THREE from '../../reels/3d/lib/three.module.min.js';
export { THREE };
export const RENK = { tur: '#F97316', kor: '#E2470B', sar: '#FFB53E', lac: '#0A2F6B', lac2: '#0D3D8C', bey: '#FFFFFF', koyu: '#12203A', kir: '#E30613' };
const P = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .42, clearcoat: .35, clearcoatRoughness: .4 }, o));
const golge = m => { m.castShadow = m.receiveShadow = true; return m; };
const ag = (g, m) => golge(new THREE.Mesh(g, m));
const kap = (r, l, m) => { const k = ag(new THREE.CapsuleGeometry(r, l, 10, 28), m); k.position.y = -l / 2; return k; };
const kure = (r, m) => ag(new THREE.SphereGeometry(r, 40, 28), m);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// küreyi alev damlasına çevir: üst uzar, sivrilir, hafif kıvrılır
function alevGeo(r, uz, kiv, { ust = RENK.kor, orta = RENK.tur, alt = '#FFBE4A', bas = .1 } = {}) {
  const g = new THREE.SphereGeometry(r, 96, 72), p = g.attributes.position, c = [], A = new THREE.Color(alt), O = new THREE.Color(orta), U = new THREE.Color(ust), q = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r; const t = cl((y - bas) / (1 - bas));
    const s = 1 - .34 * Math.pow(t, 1.4); const Y = y + uz * Math.pow(t, 2.3);
    x = x * s + kiv * Math.sin(Math.pow(t, 1.6) * Math.PI * .95) * t * .8 - kiv * .55 * Math.pow(t, 3); z = z * s - .1 * Math.pow(t, 2);
    p.setXYZ(i, x * r, Y * r, z * r);
    const h = cl((Y + 1) / (2 + uz)); q.copy(A).lerp(O, cl(h / .42)); if (h > .55) q.lerp(U, cl((h - .55) / .45)); c.push(q.r, q.g, q.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
// kafa yüzeyine oturan yama: sinir(a) -> [x,y]
const RX = 1.06, RY = .98, RZ = 1.0;
const yuzeyZ = (x, y) => { const k = 1 - (x / RX) ** 2 - (y / RY) ** 2; return RZ * Math.sqrt(Math.max(.02, k)); };
function yama(sinir, eps, mat, n = 48, h = 10) {
  const v = [], idx = []; let mx = 0, my = 0; for (let i = 0; i < n; i++) { const [x, y] = sinir(i / n * Math.PI * 2); mx += x / n; my += y / n; }
  for (let j = 0; j <= h; j++) for (let i = 0; i < n; i++) { const [x, y] = sinir(i / n * Math.PI * 2), k = j / h, X = mx + (x - mx) * k, Y = my + (y - my) * k; v.push(X, Y, yuzeyZ(X, Y) + eps); }
  for (let j = 0; j < h; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}
const yaySerit = (pts, r, mat) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y, e = .02]) => new THREE.Vector3(x, y, yuzeyZ(x, y) + e))); const g = new THREE.Group(); g.add(ag(new THREE.TubeGeometry(c, 30, r, 12), mat)); for (const u of [0, 1]) { const k = kure(r, mat); k.position.copy(c.getPointAt(u)); g.add(k); } return g; };

function el(s, m) { // s: +1 ekranda sağ kol. parmaklar -y yönünde uzar
  const g = new THREE.Group(), avuc = kure(.23, m); avuc.scale.set(1, 1.05, .78); avuc.position.y = -.14; g.add(avuc);
  const mans = ag(new THREE.TorusGeometry(.17, .065, 16, 36), P(RENK.lac)); mans.rotation.x = Math.PI / 2; mans.position.y = .05; g.add(mans);
  const par = []; for (let i = 0; i < 3; i++) { const k = new THREE.Group(), a = kap(.075, .11, m), u = new THREE.Group(), b = kap(.072, .1, m); k.add(a, u); u.add(b); u.position.y = -.12; k.position.set((i - 1) * .125, -.29, 0); g.add(k); par.push([k, u, i - 1]); }
  const bas = new THREE.Group(), b1 = kap(.082, .16, m); bas.add(b1); bas.position.set(-s * .17, -.1, .06); g.add(bas);
  g.bicim = ad => { const kv = { acik: [0, 0, 0], yari: [.7, .7, .7], yumruk: [1.75, 1.75, 1.75], isaret: [0, 1.8, 1.8], onay: [1.75, 1.75, 1.75] }[ad];
    par.forEach(([k, u, i], j) => { const x = ad === 'isaret' ? [0, 1.8, 1.8][s > 0 ? j : 2 - j] : kv[j]; k.rotation.set(-x * .85, 0, ad === 'acik' ? i * .22 : 0); u.rotation.x = -x * .95; });
    bas.rotation.set(0, 0, 0); if (ad === 'onay') { bas.rotation.set(0, 0, -s * 1.62); bas.position.set(-s * .15, -.12, .05); } else { bas.position.set(-s * .17, -.1, .06); bas.rotation.set(ad === 'yumruk' || ad === 'yari' ? -1.1 : -.2, 0, ad === 'acik' ? -s * .75 : -s * .2); } };
  g.bicim('yari'); return g;
}
export function anahtar() {
  const g = new THREE.Group(), m = P('#C9D3DE', { metalness: .85, roughness: .22 });
  const s = new THREE.Shape(); const w = .11; s.moveTo(-w, -.9); s.lineTo(-w, .55); s.bezierCurveTo(-.36, .68, -.38, 1.05, -.17, 1.24); s.lineTo(-.13, .92); s.lineTo(0, .82); s.lineTo(.13, .92); s.lineTo(.17, 1.24); s.bezierCurveTo(.38, 1.05, .36, .68, w, .55); s.lineTo(w, -.9); s.bezierCurveTo(.3, -1.0, .3, -1.42, 0, -1.42); s.bezierCurveTo(-.3, -1.42, -.3, -1.0, -w, -.9);
  const d = new THREE.Path(); d.absarc(0, -1.18, .1, 0, Math.PI * 2, true); s.holes.push(d);
  const k = ag(new THREE.ExtrudeGeometry(s, { depth: .09, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4, curveSegments: 24 }), m); k.position.z = -.045; g.add(k); return g;
}
export function pano() {
  const g = new THREE.Group(); const b = (w, h, d, c, z, y = 0) => { const k = ag(new THREE.BoxGeometry(w, h, d), P(c)); k.position.set(0, y, z); g.add(k); return k; };
  b(1.15, 1.45, .07, RENK.lac, 0); b(.98, 1.2, .02, '#FFFFFF', .045, -.06); b(.4, .14, .07, '#C9D3DE', .06, .68);
  for (let i = 0; i < 4; i++) { const c = b(.12, .12, .01, i < 3 ? RENK.tur : '#CBD5E1', .06, .33 - i * .25); c.position.x = -.34; const l = b(.55, .05, .01, '#94A3B8', .06, .33 - i * .25); l.position.x = .08; } return g;
}
// minyon tip: kısa ve ince gövde, iri kafa
const BOY = .74, INCE = .84, KAFA = .8;
export function maskot(logo) {
  const kok = new THREE.Group(), gov = new THREE.Group(); kok.add(gov);
  const ten = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .38, clearcoat: .55, clearcoatRoughness: .3, emissive: '#ff5a00', emissiveIntensity: .07 });
  const tenK = P(RENK.tur, { emissive: '#ff5a00', emissiveIntensity: .06 }), lac = P(RENK.lac, { roughness: .6, clearcoat: .15 }), lac2 = P(RENK.lac2, { roughness: .6, clearcoat: .15 }), bey = P('#FFFFFF', { roughness: .35 }), koyu = P(RENK.koyu, { roughness: .25, clearcoat: 1 });
  // gövde
  const bel = new THREE.Group(); bel.position.y = 1.02 * BOY; gov.add(bel); const tor = new THREE.Group(); tor.scale.set(INCE, 1, INCE); bel.add(tor);
  const pr = [[0, -.36], [.3, -.35], [.56, -.22], [.69, .05], [.7, .3], [.64, .58], [.54, .84], [.42, 1.02], [.25, 1.12], [0, 1.15]].map(([x, y]) => new THREE.Vector2(x, y));
  const lathe = new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(70), 72); const gv = ag(lathe, lac); gv.scale.z = .86; tor.add(gv);
  const kemer = ag(new THREE.TorusGeometry(.695, .062, 18, 72), P(RENK.tur, { roughness: .5 })); kemer.rotation.x = Math.PI / 2; kemer.scale.set(1, .87, 1.5); kemer.position.y = .12; tor.add(kemer);
  const toka = ag(new THREE.BoxGeometry(.26, .22, .07), P('#DDE4EC', { metalness: .8, roughness: .2 })); toka.position.set(0, .12, .665); tor.add(toka); const tk2 = ag(new THREE.BoxGeometry(.14, .1, .08), lac); tk2.position.set(0, .12, .672); tor.add(tk2);
  const cep = ag(new THREE.BoxGeometry(.24, .3, .16), P('#C2560C', { roughness: .6 })); cep.position.set(.6, .02, .3); cep.rotation.y = .95; tor.add(cep);
  const cepA = anahtar(); cepA.scale.setScalar(.26); cepA.position.set(.63, .2, .32); cepA.rotation.y = .95; tor.add(cepA);
  const yaka = ag(new THREE.TorusGeometry(.36, .1, 18, 48), bey); yaka.rotation.x = Math.PI / 2; yaka.scale.z = .9; yaka.position.y = 1.05; tor.add(yaka);
  // reflektif şerit
  for (const [y, r] of [[.42, .688]]) { const k = ag(new THREE.TorusGeometry(r, .03, 12, 72), P('#E8EEF5', { metalness: .3, roughness: .25 })); k.rotation.x = Math.PI / 2; k.scale.set(1, .865, 1.9); k.position.y = y; tor.add(k); }
  if (logo) { const g = new THREE.PlaneGeometry(.5, .5 * 392 / 415, 12, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.pow(p.getX(i), 2) * .8 - (p.getY(i) > 0 ? p.getY(i) * .42 : p.getY(i) * .22)); const l = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: logo, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 })); l.position.set(0, .73, .535); tor.add(l);
    const a = l.clone(); a.rotation.y = Math.PI; a.position.set(0, .73, -.535); a.scale.setScalar(1.15); tor.add(a); }
  // bacaklar
  const bacak = [-1, 1].map(s => { const k = new THREE.Group(); k.position.set(s * .275, -.18, 0); bel.add(k); k.add(kap(.235, .26, lac)); const diz = new THREE.Group(); diz.position.y = -.3; k.add(diz); diz.add(kap(.225, .2, lac));
    const sr = ag(new THREE.TorusGeometry(.228, .035, 12, 40), P('#E8EEF5', { metalness: .3, roughness: .25 })); sr.rotation.x = Math.PI / 2; sr.position.y = -.12; sr.scale.z = 1.6; diz.add(sr);
    const ay = new THREE.Group(); ay.position.y = -.33; diz.add(ay); const bot = kure(.3, bey); bot.scale.set(.98, .74, 1.3); bot.position.set(0, .0, .1); ay.add(bot); const tb = ag(new THREE.CylinderGeometry(.3, .31, .11, 40), P(RENK.tur)); tb.scale.z = 1.32; tb.position.set(0, -.155, .1); ay.add(tb); const bk = ag(new THREE.TorusGeometry(.225, .07, 14, 36), lac2); bk.rotation.x = Math.PI / 2; bk.position.y = .17; ay.add(bk);
    return { k, diz, ay }; });
  // kollar
  const kol = [-1, 1].map(s => { const k = new THREE.Group(); k.position.set(s * .45, .8, 0); bel.add(k); const om = kure(.235, lac); om.scale.set(1, 1.02, .95); k.add(om); const ko = kap(.18, .2, lac); k.add(ko); const mn = ag(new THREE.TorusGeometry(.175, .05, 14, 36), P(RENK.tur)); mn.rotation.x = Math.PI / 2; mn.position.y = -.27; k.add(mn); k.add(kap(.145, .46, tenK));
    const di = new THREE.Group(); di.position.y = -.48; k.add(di); di.add(kap(.145, .34, tenK)); const h = el(s, bey); h.position.y = -.42; di.add(h); return { k, di, h }; });
  // kafa
  const boyun = new THREE.Group(); boyun.position.y = 1.12; boyun.scale.setScalar(KAFA / BOY); bel.add(boyun); const kafa = new THREE.Group(); kafa.position.y = .86; boyun.add(kafa);
  const kg = alevGeo(1, 1.0, .42); kg.scale(RX, RY, RZ); const kf = ag(kg, ten); kafa.add(kf);
  const alevler = [[-.8, .42, -.22, .4, .95, -.4, .62], [.83, .36, -.2, .36, .9, .4, -.62], [0, .5, -.72, .46, 1.0, .2, 0], [-.42, .62, -.62, .36, .95, -.3, .3], [.45, .6, -.6, .36, .95, .3, -.3]].map(([x, y, z, r, uz, kv, d]) => { const m = ag(alevGeo(r, uz, kv, { alt: RENK.tur, bas: -.1 }), ten); m.position.set(x, y, z); m.rotation.z = d; m.userData.d = d; kafa.add(m); return m; });
  // gözlük (alında)
  const gz = new THREE.Group(); kafa.add(gz); gz.position.y = .56; gz.rotation.x = -.2;
  const kay = ag(new THREE.TorusGeometry(.93, .06, 14, 80), lac); kay.rotation.x = Math.PI / 2; kay.scale.set(1.03, .98, 1.9); gz.add(kay);
  for (const s of [-1, 1]) { const c = new THREE.Group(); c.position.set(s * .33, .02, .87); c.rotation.set(-.18, s * .34, 0); const cr = ag(new THREE.CylinderGeometry(.285, .3, .2, 44), lac2); cr.rotation.x = Math.PI / 2; c.add(cr); const cb = ag(new THREE.TorusGeometry(.262, .05, 14, 44), bey); cb.position.z = .1; c.add(cb); const cam = ag(new THREE.SphereGeometry(.26, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), P('#6CC4FF', { roughness: .05, clearcoat: 1, clearcoatRoughness: .02, metalness: .15 })); cam.rotation.x = Math.PI / 2; cam.scale.y = .28; cam.position.z = .095; c.add(cam); const pa = new THREE.Mesh(new THREE.CapsuleGeometry(.028, .13, 6, 12), new THREE.MeshBasicMaterial({ color: '#fff' })); pa.position.set(-.09, .08, .165); pa.rotation.z = -.8; c.add(pa); gz.add(c); }
  const kop = ag(new THREE.CapsuleGeometry(.05, .1, 8, 16), bey); kop.rotation.z = Math.PI / 2; kop.position.set(0, .02, 1.0); gz.add(kop);
  // yüz
  const goz = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .37, -.05, yuzeyZ(.37, -.05) - .035); g.rotation.y = s * .33; const ak = kure(.25, P('#FFFFFF', { roughness: .15, clearcoat: 1 })); ak.scale.set(.92, 1.16, .42); g.add(ak);
    const ir = new THREE.Group(); g.add(ir); const i1 = kure(.165, P('#0E4FB5', { roughness: .15, clearcoat: 1 })); i1.scale.set(1, 1.14, .3); i1.position.z = .076; const i2 = kure(.115, koyu); i2.scale.set(1, 1.16, .3); i2.position.z = .1; const w = new THREE.MeshBasicMaterial({ color: '#fff' }); const h1 = new THREE.Mesh(new THREE.SphereGeometry(.052, 16, 12), w); h1.scale.z = .35; h1.position.set(-.05, .08, .134); const h2 = new THREE.Mesh(new THREE.SphereGeometry(.026, 12, 10), w); h2.scale.z = .35; h2.position.set(.055, -.07, .134); ir.add(i1, i2, h1, h2); kafa.add(g); return { g, ir }; });
  const kap2 = [-1, 1].map(s => { const y = yaySerit([-1, -.5, 0, .5, 1].map(u => [s * .37 + u * .2, -.12 + .13 * (1 - u * u), .035]), .035, koyu); kafa.add(y); y.visible = false; return y; });
  const kasM = P('#8A2A06', { roughness: .6 }); const kas = [-1, 1].map(s => { const g = new THREE.Group(); const k = ag(new THREE.CapsuleGeometry(.05, .2, 10, 18), kasM); k.rotation.z = Math.PI / 2; k.scale.set(1, 1, .8); g.add(k); g.position.set(s * .39, .32, 0); kafa.add(g); return g; });
  const ya = P('#FF8A5C', { roughness: .7, transparent: true, opacity: .75, clearcoat: 0 }); for (const s of [-1, 1]) kafa.add(yama(a => [s * .68 + .12 * Math.cos(a), -.3 + .078 * Math.sin(a)], .012, ya));
  const agz = {}; const agM = P('#5A0F12', { roughness: .5, side: 2 }), dilM = P('#FF6B6B', { roughness: .4 }), disM = P('#FFFFFF', { roughness: .2 });
  const D = (w, h, cy) => a => { const x = Math.cos(a) * w, y = Math.sin(a) > 0 ? cy + .05 * (1 - (x / w) ** 2) * -1 : cy + Math.sin(a) * h; return [x, y]; };
  { const g = new THREE.Group(); g.add(yama(D(.27, .27, -.36), .02, agM), yama(a => [.15 * Math.cos(a), -.545 + .065 * Math.sin(a)], .034, dilM), yama(a => { const x = Math.cos(a) * .22; return [x, -.4 - .05 * (1 - (x / .27) ** 2) * .2 + Math.sin(a) * .03]; }, .034, disM)); agz.guluyor = g; }
  { const g = new THREE.Group(); g.add(yaySerit([-1, -.5, 0, .5, 1].map(u => [u * .22, -.47 + .1 * u * u, .02]), .034, koyu)); agz.tebessum = g; }
  { const g = new THREE.Group(); g.add(yama(a => [.11 * Math.cos(a), -.47 + .14 * Math.sin(a)], .02, agM), yama(a => [.07 * Math.cos(a), -.54 + .045 * Math.sin(a)], .032, dilM)); agz.saskin = g; }
  { const g = new THREE.Group(); g.add(yaySerit([-1, -.5, 0, .5, 1].map(u => [u * .15 + .05, -.46 + .05 * u, .02]), .034, koyu)); agz.dusun = g; }
  { const g = new THREE.Group(); g.add(yaySerit([0, 1, 2, 3, 4, 5, 6].map(i => [-.21 + i * .07, -.47 + (i % 2 ? .035 : -.035), .02]), .03, koyu)); agz.titrek = g; }
  Object.values(agz).forEach(g => kafa.add(g));
  // tutulan eşya
  const elA = anahtar(); elA.scale.setScalar(.95); elA.position.set(0, -.2, .05); elA.rotation.set(0, 0, 0); const elP = pano();
  const M = { kok, bel, boyun, kafa, kol, bacak, alevler };
  M.yuz = ({ agiz = 'guluyor', goz: gzl = 'acik', kas: ks = 0, bak = [0, 0] } = {}) => { for (const k in agz) agz[k].visible = k === agiz;
    goz.forEach((g, i) => { const kpl = gzl === 'kapali' || (gzl === 'kirp' && i === 1); g.g.visible = !kpl; kap2[i].visible = kpl; const b = gzl === 'iri' ? 1.14 : 1; g.g.scale.setScalar(b); g.ir.position.set(bak[0] * .07, bak[1] * .08, 0); });
    kas.forEach((g, i) => { const s = i ? 1 : -1, y = .285 + (gzl === 'iri' ? .05 : 0) + ks * .03; g.position.y = y; g.position.z = yuzeyZ(.39, y) + .02; g.rotation.set(-.3, s * .4, s * (-.12 - ks * .22)); }); };
  const kolAyar = (i, a, f, d, db = 0, bic = 'yari', el = [0, 0, 0]) => { const s = i ? 1 : -1, K = kol[i]; K.k.rotation.set(-f, 0, s * a); K.di.rotation.set(-d, 0, s * db); K.h.rotation.set(el[0], s * el[1], s * el[2]); K.h.bicim(bic); };
  const bacakAyar = (i, f = 0, d = 0, a = .04) => { const s = i ? 1 : -1, B = bacak[i]; B.k.rotation.set(-f, 0, s * a); B.diz.rotation.x = d; B.ay.rotation.x = f - d; };
  M.poz = (ad = 'durus', t = 0) => {
    elA.removeFromParent(); elP.removeFromParent(); gov.position.set(0, 0, 0); bel.rotation.set(0, 0, 0); boyun.rotation.set(0, 0, 0); bacakAyar(0); bacakAyar(1);
    const n = Math.sin(t * 2.4) * .02; bel.scale.set(BOY * (1 - n * .4), BOY * (1 + n), BOY * (1 - n * .4));
    alevler.forEach((m, i) => { m.rotation.z = m.userData.d + Math.sin(t * 6 + i * 1.3) * .08; m.scale.y = 1 + Math.sin(t * 7 + i) * .05; });
    const Y = { durus() { kolAyar(0, .42, .1, .5); kolAyar(1, .42, .1, .5); M.yuz(); },
      selam() { kolAyar(0, .5, .1, .7); const w = Math.sin(t * 9) * .3; kolAyar(1, 1.75, .45, 0, .75 + w, 'acik', [0, 0, w * .5]); boyun.rotation.z = -.08; M.yuz(); },
      onay() { kolAyar(0, .75, -.1, 0, -1.7, 'yumruk'); kolAyar(1, .62, .62, 1.3, .1, 'onay', [0, 2.1, 0]); boyun.rotation.z = .1; M.yuz({ goz: 'kirp', kas: .4 }); },
      anahtar() { kolAyar(0, .75, -.1, 0, -1.7, 'yumruk'); kolAyar(1, .95, .45, 1.25, .2, 'yumruk', [0, 0, 0]); kol[1].h.add(elA); elA.rotation.order = 'YXZ'; elA.rotation.set(1.35, 1.2, 0); elA.position.set(0, -.27, .06); boyun.rotation.z = .07; M.yuz({ kas: .3 }); },
      isaret() { kolAyar(0, .75, -.1, 0, -1.7, 'yumruk'); kolAyar(1, 1.3, .45, .1, 1.6, 'isaret', [0, 0, 0]); boyun.rotation.set(-.05, 0, .08); M.yuz({ kas: 1, bak: [.35, .35] }); },
      sunum() { kolAyar(0, .45, .1, .6); kolAyar(1, 1.45, .45, .25, .1, 'acik', [0, -1.2, .1]); bel.rotation.y = .12; boyun.rotation.set(0, .22, .04); M.yuz({ bak: [.6, 0] }); },
      dusun() { kolAyar(0, .4, .55, 1.0, -1.05, 'yumruk'); kolAyar(1, .35, 1.05, 1.75, -.35, 'isaret', [.1, 0, .2]); boyun.rotation.set(-.05, -.1, .14); M.yuz({ agiz: 'dusun', kas: .2, bak: [-.7, .7] }); },
      pano() { kolAyar(0, .3, .55, 1.15, -.35, 'yari'); kolAyar(1, .3, .55, 1.15, -.35, 'yari'); bel.add(elP); elP.scale.setScalar(.82); elP.position.set(0, .45, .98); elP.rotation.x = -.18; M.yuz({ agiz: 'tebessum' }); },
      kutla() { const z = Math.abs(Math.sin(t * 5 + 1.2)); gov.position.y = .15 + z * .35; kolAyar(0, 1.95, .35, .1, .35, 'yumruk'); kolAyar(1, 1.95, .35, .1, .35, 'yumruk'); bacakAyar(0, .25, .8, .22); bacakAyar(1, .05, .95, .22); M.yuz({ goz: 'kapali', kas: 1 }); },
      saskin() { kolAyar(0, .55, .7, 2.05, .1, 'acik'); kolAyar(1, .55, .7, 2.05, .1, 'acik'); bel.rotation.x = -.06; M.yuz({ agiz: 'saskin', goz: 'iri', kas: 1.3 }); },
      usuyor() { const w = Math.sin(t * 40) * .02; kolAyar(0, .22, .75, 1.5, -1.0, 'yumruk'); kolAyar(1, .22, .6, 1.5, -1.0, 'yumruk'); bacakAyar(0, .1, .2, -.1); bacakAyar(1, .1, .2, -.1); bel.rotation.z = w; boyun.rotation.x = .1; M.yuz({ agiz: 'titrek', kas: 1.2 }); },
      yuru() { const f = Math.sin(t * 6); bacakAyar(0, f * .6, f < 0 ? .5 : .15, .02); bacakAyar(1, -f * .6, f > 0 ? .5 : .15, .02); kolAyar(0, .3, -f * .7, .8); kolAyar(1, .3, f * .7, .8); gov.position.y = Math.abs(Math.cos(t * 6)) * .06; bel.rotation.z = f * .05; M.yuz(); } };
    (Y[ad] || Y.durus)();
  };
  M.poz('durus'); return M;
}
// yumuşak stüdyo ışığı
export function studyo(renderer, sc) {
  const e = new THREE.Scene(); e.background = new THREE.Color('#8fa6c6'); const pl = (c, i, w, h, p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); e.add(m); };
  pl('#ffffff', 5, 6, 4, [0, 7, 3]); pl('#ffffff', 3, 3, 6, [-7, 2, 4]); pl('#ffe2c4', 3, 3, 6, [7, 1, 3]); pl('#9cc7ff', 3, 8, 3, [0, 2, -8]); pl('#ffdcb8', 1.5, 14, 14, [0, -5, 0]);
  sc.environment = new THREE.PMREMGenerator(renderer).fromScene(e, .03).texture; sc.environmentIntensity = .7;
  const g = new THREE.DirectionalLight('#fff3e2', 2.0); g.position.set(-4, 9, 8); g.target.position.set(0, 2, 0); g.castShadow = true; g.shadow.mapSize.set(2048, 2048); g.shadow.radius = 6; g.shadow.bias = -.0004; g.shadow.normalBias = .02; Object.assign(g.shadow.camera, { left: -4, right: 4, top: 6, bottom: -2 }); sc.add(g, g.target);
  const a = new THREE.DirectionalLight('#8fc0ff', 1.6); a.position.set(5, 5, -7); sc.add(a);
}
