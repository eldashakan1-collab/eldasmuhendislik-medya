// eldaş mühendislik — Reels 3D kiti (three.js r170, MIT). Karakterler ve nesneler 2D serideki görünüşlerinin 3D karşılığıdır:
// Damla (ısıya göre renk), Termo (oda termostatı), Hava (gri kabarcık), Vana (termostatik vana başlığı), kombi, petek, borular, oda.
import * as THREE from './lib/three.module.min.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
export { THREE };
export const R = { lac: '#0A2F6B', tur: '#F97316', mavi: '#3C8BD9', kir: '#F0743A', yes: '#3E9B57', sari: '#F7B32B', koyu: '#1E293B', krem: '#E9EEF4', parke: '#D3BA93' };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
export const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const zipla = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * .18;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
export const renkKar = (a, b, k) => _c1.set(a).lerp(_c2.set(b), clamp(k, 0, 1)).clone();
const golgeli = m => { m.castShadow = true; m.receiveShadow = true; return m; };
export const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: 0 }, o));
export const MB = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c }, o));

// --- sahne ---
export function kur(canvas, { bg = '#EEF2F6', gen = 992, yuk = 1000, tam = null } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(tam ? 1080 : gen, tam ? 1920 : yuk, false); renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.16; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg);
  const cam = new THREE.PerspectiveCamera(32, gen / yuk, .1, 200);
  // tam ekran: eski 992x1000 kadraj aynen kalır, üstü ve altı aynı perspektifle uzatılır (tam = kadrajın ekrandaki üst kenarı, px)
  const olc = 1080 / gen, vy = tam ? -tam / olc : 0, vh = tam ? 1920 / olc : yuk;
  if (tam) cam.setViewOffset(gen, yuk, 0, vy, gen, vh);
  const hemi = new THREE.HemisphereLight('#ffffff', '#dfe5ec', 1.35); scene.add(hemi);
  const gunes = new THREE.DirectionalLight('#ffffff', 2.25); gunes.position.set(6, 11, 8); gunes.castShadow = true;
  gunes.shadow.mapSize.set(2048, 2048); gunes.shadow.radius = 5; gunes.shadow.bias = -.0004;
  Object.assign(gunes.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: .5, far: 40 }); scene.add(gunes);
  const v = new THREE.Vector3();
  const ekran = p => { cam.updateMatrixWorld(); v.copy(p).project(cam); return { x: (v.x + 1) / 2 * gen, y: vy + (1 - v.y) / 2 * vh, z: v.z }; };
  const bak = (pos, hedef) => { cam.position.set(...pos); cam.lookAt(...hedef); };
  return { renderer, scene, cam, gunes, hemi, ekran, bak, ciz: () => renderer.render(scene, cam) };
}
// kamera anahtarları: [[t, [px,py,pz], [hx,hy,hz], fov?], ...]
export function kameraYolu(cam, anahtar, t) {
  let a = anahtar[0], b = anahtar[0], k = 0;
  for (let i = 1; i < anahtar.length; i++) if (t <= anahtar[i][0]) { a = anahtar[i - 1]; b = anahtar[i]; k = ease(seg(t, a[0], b[0])); break; } else { a = b = anahtar[i]; }
  const p = a[1].map((x, j) => lerp(x, b[1][j], k)), h = a[2].map((x, j) => lerp(x, b[2][j], k));
  cam.position.set(...p); cam.lookAt(...h);
  const f = lerp(a[3] || 32, b[3] || 32, k); if (cam.fov !== f) { cam.fov = f; cam.updateProjectionMatrix(); }
}

// --- temel biçimler ---
export function kutu(w, h, d, c, { r = .06, o = {}, mat } = {}) {
  return golgeli(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), mat || M(c, o)));
}
export function silindir(rt, rb, h, c, { seg = 32, o = {}, mat } = {}) { return golgeli(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat || M(c, o))); }
export function kure(r, c, { o = {}, mat } = {}) { return golgeli(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat || M(c, o))); }
export function boru(pts, c, r = .07, o = {}) {
  const cur = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .02);
  const m = golgeli(new THREE.Mesh(new THREE.TubeGeometry(cur, Math.max(60, pts.length * 40), r, 14), M(c, Object.assign({ roughness: .35 }, o))));
  m.userData.egri = cur; return m;
}
// boru boyunca ilerleyen kesik çizgi okları (akış): mesh dizisi, .faz(t)
export function akis(egri, c = '#FFFFFF', n = 10, r = .035) {
  const g = new THREE.Group(), mat = M(c, { emissive: c, emissiveIntensity: .4, transparent: true });
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, r * 4, 4, 8), mat); g.add(m); }
  g.faz = (t, hiz = .25) => g.children.forEach((m, i) => {
    const u = ((t * hiz + i / n) % 1 + 1) % 1, p = egri.getPointAt(u), q = egri.getTangentAt(u);
    m.position.copy(p); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q);
  });
  g.malzeme = mat; return g;
}

// --- karakterler ---
function gozler(g, x, y, z, r = .12, ayr = .17) {
  const ak = M('#FFFFFF', { roughness: .3 }), kara = M(R.koyu, { roughness: .3 });
  const s = [];
  for (const sx of [-1, 1]) { const w = kure(r, null, { mat: ak }); w.position.set(sx * ayr, y, z); const p = kure(r * .5, null, { mat: kara }); p.position.set(sx * ayr, y, z + r * .78); g.add(w, p); s.push(p); }
  return s;
}
function agizYay(g, y, z, r = .12, kal = .025) {
  const a = new THREE.Mesh(new THREE.TorusGeometry(r, kal, 10, 24, Math.PI), M(R.koyu)); a.position.set(0, y, z); g.add(a);
  return k => { a.rotation.z = k >= 0 ? Math.PI : 0; a.scale.set(1, Math.max(.15, Math.abs(k)), 1); a.position.y = y + (k >= 0 ? 0 : -r * .55 * Math.abs(k)); };
}
/* 27.12 kurumsal dil: karakterlerin yüzü yok. agiz/bak/kas çağrıları sahnelerde durabilir; Termo'da duygu, halka ışığının rengidir (üşüyor mavi, iyi turuncu). */
export function damla(c = R.mavi, boy = 1) {
  const g = new THREE.Group(), mat = M(c, { roughness: .16, metalness: .05 });
  const pr = []; for (let i = 0; i <= 64; i++) { const t = i / 64, a = t * Math.PI; pr.push(new THREE.Vector2(Math.max(.0001, Math.sin(a) * .58 * Math.pow(1 - t * .55, 1.6)), -Math.cos(a) * .62 + (t > .5 ? (t - .5) * .9 : 0))); }
  const govde = golgeli(new THREE.Mesh(new THREE.LatheGeometry(pr, 64), mat)); govde.scale.set(1.15, .85, 1.15); g.add(govde);
    g.renk = col => mat.color.set(col); g.agiz = () => {}; g.bak = () => {};
  g.scale.setScalar(boy); return g;
}
export function termo() { // akıllı oda termostatı: beyaz çerçeve, koyu ekran, ışıklı halka, ibre
  const g = new THREE.Group();
  const d = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.6, .62, .2, 64), M('#FCFDFE', { roughness: .22 }))); d.rotation.x = Math.PI / 2; g.add(d);
  const e = new THREE.Mesh(new THREE.CylinderGeometry(.47, .47, .03, 64), M('#0F1B2D', { roughness: .15 })); e.rotation.x = Math.PI / 2; e.position.z = .1; g.add(e);
  const hm = M(R.tur, { emissive: R.tur, emissiveIntensity: .9 }); const h = new THREE.Mesh(new THREE.TorusGeometry(.385, .022, 12, 64), hm); h.position.z = .12; g.add(h);
  const ib = new THREE.Group(); const ibm = kutu(.045, .17, .02, '#FFFFFF', { r: .012, o: { emissive: '#FFFFFF', emissiveIntensity: .6 } }); ibm.position.y = .24; ib.add(ibm); ib.position.z = .13; g.add(ib);
  const nk = kure(.045, '#FFFFFF', { o: { emissive: '#FFFFFF', emissiveIntensity: .6 } }); nk.scale.z = .4; nk.position.z = .125; g.add(nk);
  g.agiz = k => { const c = renkKar('#3C9BEA', R.tur, clamp((k + .35) / .75, 0, 1)); hm.color.copy(c); hm.emissive.copy(c); }; g.agiz(.4);
  g.ibre = deg => ib.rotation.z = -deg * Math.PI / 180; return g;
}
export function manometre() { // krom çerçeveli basınç göstergesi; g.ibre(derece)
  const g = new THREE.Group(), kr = M('#C9D2DB', { metalness: .55, roughness: .22 });
  const gv = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .22, 72), kr)); gv.rotation.x = Math.PI / 2; g.add(gv);
  const cr = golgeli(new THREE.Mesh(new THREE.TorusGeometry(.58, .055, 16, 72), kr)); cr.position.z = .11; g.add(cr);
  const kd = new THREE.Mesh(new THREE.CylinderGeometry(.54, .54, .02, 72), M('#FFFFFF', { roughness: .5 })); kd.rotation.x = Math.PI / 2; kd.position.z = .11; g.add(kd);
  const yay = (a0, a1, c) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.42, .032, 8, 40, a1 - a0), M(c)); m.rotation.z = a0; m.position.z = .125; m.scale.z = .3; g.add(m); };
  yay(-.4, .55, '#D93A3A'); yay(.62, 2.52, '#3E9B57'); yay(2.6, 3.55, '#D93A3A');
  for (let i = 0; i <= 10; i++) { const a = -.4 + i * .395, c = kutu(.012, i % 5 ? .05 : .08, .01, R.koyu, { r: .003 }); c.position.set(Math.cos(a) * .33, Math.sin(a) * .33, .125); c.rotation.z = a - Math.PI / 2; g.add(c); }
  const ib = new THREE.Group(); const n = kutu(.028, .42, .02, R.koyu, { r: .008 }); n.position.y = .15; ib.add(n); ib.position.z = .15; g.add(ib);
  const gb = silindir(.055, .055, .05, R.koyu); gb.rotation.x = Math.PI / 2; gb.position.z = .16; g.add(gb);
  const bg = silindir(.1, .1, .3, '#C9A24A', { o: { metalness: .5, roughness: .3 } }); bg.position.y = -.74; g.add(bg);
  g.ibre = d => ib.rotation.z = -d * Math.PI / 180; return g;
}
export function hava() { // hava cebi: saydam kabarcık kümesi
  const g = new THREE.Group();
  for (const [x, y, z, q, o] of [[0, 0, 0, .7, .82], [-.85, .25, .1, .24, .88], [.86, -.1, .1, .2, .88], [.6, .62, 0, .15, .88], [-.55, -.62, .1, .16, .88]]) { const m = kure(q, q > .5 ? '#A9D0F2' : '#C4E0F7', { o: { roughness: .12, transparent: true, opacity: o } }); m.position.set(x, y, z); g.add(m); }
  const par = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 12), MB('#FFFFFF')); par.position.set(-.3, .32, .55); par.scale.set(1, .6, .4); g.add(par);
  g.kas = () => {}; g.agiz = () => {}; return g;
}
export function vanaBas() { // termostatik vana başlığı
  const g = new THREE.Group(), by = M('#FCFDFE', { roughness: .25 });
  const gv = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.4, .45, 1.1, 48), by)); g.add(gv);
  for (let i = 0; i < 22; i++) { const r = kutu(.04, .84, .035, null, { r: .014, mat: by }); const a = i / 22 * Math.PI * 2; r.position.set(Math.sin(a) * .432, -.02, Math.cos(a) * .432); r.rotation.y = a; g.add(r); }
  const tp = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.32, .4, .1, 48), by)); tp.position.y = .6; g.add(tp);
  const hl = new THREE.Mesh(new THREE.CylinderGeometry(.468, .468, .07, 48), M(R.tur, { roughness: .35 })); hl.position.y = -.5; g.add(hl);
  const b = silindir(.24, .24, .34, '#C6CFD7', { o: { metalness: .3, roughness: .25 } }); b.position.y = -.74; g.add(b);
  g.agiz = () => {}; return g;
}

// --- nesneler ---
export function kombi() { const k = kombiKurumsal({ baca: false }); k.scale.y = 1; const g = new THREE.Group(); k.scale.set(1, 1.8 / 2.1, 1); g.add(k); g.alev = k.alev; g.led = k.led; return g; }
export function kombiKurumsal({ baca = true } = {}) { // beyaz, yüzsüz, markasız modern kombi (27.12)
  const g = new THREE.Group(), by = M('#FCFDFE', { roughness: .22 }), gr = M('#CBD3DB', { roughness: .4 }), krom = M('#C6CFD7', { metalness: .35, roughness: .25 });
  const ekle = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); return o; };
  ekle(kutu(1.3, 2.1, .62, null, { r: .07, mat: by }), 0, 0, 0);
  ekle(kutu(1.302, .012, .5, null, { r: .003, mat: gr }), 0, -.62, .075);
  ekle(kutu(.62, .2, .03, '#0F1B2D', { r: .03, o: { roughness: .15 } }), 0, -.82, .31);
  const ek = kutu(.2, .035, .012, '#F97316', { r: .008, o: { emissive: '#F97316', emissiveIntensity: 1.3 } }); ekle(ek, -.12, -.82, .33);
  const led = kure(.022, '#3FD07A', { o: { emissive: '#3FD07A', emissiveIntensity: 1.4 } }); ekle(led, .2, -.82, .33);
  const d = silindir(.055, .055, .04, null, { mat: krom }); d.rotation.x = Math.PI / 2; ekle(d, .47, -.82, .32);
  if (baca) { const bc = silindir(.17, .17, .5, null, { mat: by }); ekle(bc, 0, 1.25, -.05); ekle(silindir(.2, .2, .05, null, { mat: gr }), 0, 1.08, -.05); }
  g.alev = k => { ek.material.color.set(k > .5 ? '#F97316' : '#475569'); ek.material.emissiveIntensity = 1.3 * k; ek.scale.x = Math.max(.25, k); };
  g.led = on => { led.material.color.set(on ? '#3FD07A' : '#64748B'); led.material.emissiveIntensity = on ? 1.4 : 0; };
  return g;
}
export function petek(n = 7, { yuk = 1.4, ar = .2 } = {}) { // kurumsal: beyaz panel petek (27.12). sicak(k): renk kırmızıya dönmez, yumuşak sıcak ton + ızgarada turuncu ışık
  const g = new THREE.Group(), W = n * ar, b = Math.min(1, yuk / 1.4), der = .3 * b;
  const mat = M('#FAFBFC', { roughness: .32 }), mk = M('#E3E8ED', { roughness: .45 }), ic = M('#AEB8C2', { roughness: .6 }), metal = M('#C3CBD3', { metalness: .75, roughness: .25 }), isik = M('#D3DAE1', { roughness: .5 }), oluk = M('#BFC9D3', { roughness: .5 });
  mat.emissive.set('#FFFFFF'); mat.emissiveIntensity = .14;
  const koy = (o, x, y, z) => { o.position.set(x, y, z); g.add(o); return o; };
  koy(kutu(W, yuk, der * .8, null, { r: .035 * b, mat: mk }), 0, 0, -der * .1);
  koy(kutu(W - .03 * b, yuk - .11 * b, .05 * b, null, { r: .03 * b, mat: oluk }), 0, -.035 * b, der * .36);
  const m = Math.max(5, Math.round(W / (.17 * b))), adim = (W - .16 * b) / m;
  for (let i = 0; i < m; i++) koy(kutu(adim * .66, yuk - .32 * b, .05 * b, null, { r: .024 * b, mat }), -W / 2 + .08 * b + adim * (i + .5), -.035 * b, der * .43);
  koy(kutu(W + .02 * b, .05 * b, der + .03 * b, null, { r: .02 * b, mat }), 0, yuk / 2 - .015 * b, 0);
  const iz = Math.round(W / (.075 * b)); for (let i = 0; i < iz; i++) koy(kutu(.04 * b, .012 * b, der * .7, null, { r: .004, mat: ic }), -W / 2 + .06 * b + (W - .12 * b) * i / (iz - 1), yuk / 2 + .012 * b, 0);
  const serit = koy(kutu(W - .12 * b, .022 * b, .02 * b, null, { r: .006, mat: isik }), 0, yuk / 2 - .068 * b, der * .5);
  for (const s of [-1, 1]) koy(kutu(.022 * b, yuk - .02 * b, der, null, { r: .01, mat }), s * W / 2, 0, 0);
  const v = koy(silindir(.055 * b, .055 * b, .17 * b, null, { mat }), W / 2 + .11 * b, -yuk / 2 + .2 * b, der * .1); v.rotation.z = Math.PI / 2;
  koy(silindir(.03 * b, .03 * b, .2 * b, null, { mat: metal }), W / 2 + .06 * b, -yuk / 2 + .06 * b, der * .1);
  g.sicak = k => { mat.color.copy(renkKar('#FAFBFC', '#FFF3EA', k)); mat.emissive.copy(renkKar('#FFFFFF', '#FFE9DA', k)); oluk.color.copy(renkKar('#BFC9D3', '#DDB79F', k)); mk.color.copy(renkKar('#E3E8ED', '#EFD9CB', k)); isik.color.copy(renkKar('#D3DAE1', '#F97316', k)); isik.emissive.set('#F97316'); isik.emissiveIntensity = .9 * k; serit.scale.y = 1 + .6 * k; };
  g.genislik = W; return g;
}
export function oda({ w = 8, d = 7, h = 4.6, duvar = R.krem, yan = '#DDE4EC', zemin = R.parke, cizgi = true } = {}) {
  const g = new THREE.Group();
  const z = kutu(w, .3, d, zemin, { r: .02 }); z.position.set(0, -.15, 0); g.add(z);
  if (cizgi) for (let i = 1; i < d / .5; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(w, .004, .02), M('#BFA67C')); l.position.set(0, .003, -d / 2 + i * .5); g.add(l); }
  const a = kutu(w, h, .3, duvar, { r: .02 }); a.position.set(0, h / 2, -d / 2); g.add(a);
  const s = kutu(.3, h, d, yan, { r: .02 }); s.position.set(-w / 2, h / 2, 0); g.add(s);
  const sp = kutu(w, .22, .08, '#FFFFFF', { r: .02 }); sp.position.set(0, .11, -d / 2 + .18); g.add(sp);
  g.arka = a; g.yan = s; g.zemin = z; return g;
}
export function pencere(gen = 1.4, yuk = 1.7) {
  const g = new THREE.Group();
  g.add(kutu(gen, yuk, .1, '#FFFFFF', { r: .04 }));
  const c = kutu(gen - .2, yuk - .2, .04, '#BFDDF7', { r: .02, o: { roughness: .1, emissive: '#BFDDF7', emissiveIntensity: .35 } }); c.position.z = .05; g.add(c);
  const k = kutu(.06, yuk - .2, .05, '#FFFFFF', { r: .02 }); k.position.z = .07; g.add(k);
  const es = kutu(gen + .2, .08, .25, '#FFFFFF', { r: .02 }); es.position.set(0, -yuk / 2, .1); g.add(es);
  g.cam = c; return g;
}
export function kanepe(c = '#8E9BAC') {
  const g = new THREE.Group();
  const otur = kutu(2.4, .45, 1.0, c, { r: .15 }); otur.position.y = .45; g.add(otur);
  const arka = kutu(2.4, .8, .3, '#9CA8B8', { r: .14 }); arka.position.set(0, .9, -.38); g.add(arka);
  for (const sx of [-1, 1]) { const k = kutu(.3, .65, 1.0, '#7F8DA0', { r: .13 }); k.position.set(sx * 1.2, .6, 0); g.add(k); }
  const yas = kutu(.6, .42, .16, '#1F4A86', { r: .12 }); yas.position.set(-.6, .95, -.15); yas.rotation.z = .12; g.add(yas);
  return g;
}
export function perde(gen = 1.7, boy = 2.6, c = '#A9BBD2') {
  const g = new THREE.Group(), mat = M(c, { roughness: .8 }), ic = new THREE.Group();
  const cub = silindir(.04, .04, gen + .3, '#C6CFD7'); cub.rotation.z = Math.PI / 2; g.add(cub);
  for (let i = 0; i < 9; i++) { const p = golgeli(new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, 1, 16), mat)); p.position.set(-gen / 2 + i * gen / 8, -.5, 0); ic.add(p); }
  g.add(ic); g.boy = b => { ic.scale.y = Math.max(.001, b); }; g.boy(boy); return g;
}
export function disUnite() { // markasız, gerçeğe yakın dış ünite
  const g = new THREE.Group(), gr = M('#C9D1D9', { roughness: .4 });
  g.add(kutu(1.8, 1.25, .7, '#F7F9FB', { r: .06, o: { roughness: .3 } }));
  const cu = silindir(.5, .5, .04, '#1B2838', { seg: 64 }); cu.rotation.x = Math.PI / 2; cu.position.set(-.35, 0, .34); g.add(cu);
  const perv = new THREE.Group();
  for (let i = 0; i < 3; i++) { const k = kutu(.24, .4, .02, '#8895A5', { r: .01 }); k.position.y = .22; k.rotation.y = .45; const s = new THREE.Group(); s.add(k); s.rotation.z = i * Math.PI * 2 / 3; perv.add(s); }
  const gb = silindir(.09, .09, .05, '#AEB8C4'); gb.rotation.x = Math.PI / 2; perv.add(gb); perv.position.set(-.35, 0, .37); g.add(perv);
  for (let i = 1; i < 7; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(i * .083, .008, 6, 48), gr); h.position.set(-.35, 0, .41); g.add(h); }
  for (let i = 0; i < 4; i++) { const c = kutu(1.0, .014, .012, null, { r: .004, mat: gr }); c.rotation.z = i * Math.PI / 4; c.position.set(-.35, 0, .412); g.add(c); }
  for (let i = 0; i < 13; i++) { const l = kutu(.56, .022, .02, '#DCE2E8', { r: .008 }); l.position.set(.53, .46 - i * .075, .352); g.add(l); }
  for (const sx of [-1, 1]) { const a = kutu(.25, .1, .5, '#8895A5', { r: .02 }); a.position.set(sx * .65, -.67, 0); g.add(a); }
  g.pervane = t => perv.rotation.z = -t * 10; return g;
}
export function ev() {
  const g = new THREE.Group();
  const b = kutu(1.2, 1, 1, '#FFFFFF', { r: .06 }); b.position.y = .5; g.add(b);
  const c = golgeli(new THREE.Mesh(new THREE.ConeGeometry(.95, .6, 4), M('#44546B', { roughness: .6 }))); c.position.y = 1.35; c.rotation.y = Math.PI / 4; g.add(c);
  const k = kutu(.3, .5, .05, R.lac, { r: .03 }); k.position.set(0, .25, .51); g.add(k);
  for (const sx of [-1, 1]) { const p = kutu(.25, .25, .05, '#BFDBFE', { r: .03 }); p.position.set(sx * .35, .65, .51); g.add(p); }
  return g;
}
// ısı dalgası (3 dalgalı tüp), .faz(t, opak)
export function dalga(c = R.tur, n = 3, ar = .28, boy = .9) {
  const g = new THREE.Group(), mat = M(c, { emissive: c, emissiveIntensity: .5, transparent: true });
  for (let i = 0; i < n; i++) {
    const pts = []; for (let j = 0; j <= 20; j++) { const u = j / 20; pts.push(new THREE.Vector3(Math.sin(u * Math.PI * 3) * .07, u * boy, 0)); }
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .035, 8), mat); m.position.x = (i - (n - 1) / 2) * ar; g.add(m);
  }
  g.faz = (t, op = 1) => { mat.opacity = op; g.children.forEach((m, i) => m.position.y = ((t * .5 + i * .33) % 1) * .25); g.visible = op > .01; };
  g.malzeme = mat; return g;
}
export function kar(c = R.mavi, r = .22) {
  const g = new THREE.Group(), mat = M(c, { emissive: c, emissiveIntensity: .3 });
  for (let i = 0; i < 3; i++) { const k = kutu(.05, r * 2, .05, null, { r: .02, mat }); k.rotation.z = i * Math.PI / 3; g.add(k); }
  return g;
}
export function rozet(c = R.yes, r = .25) { // yeşil onay rozeti
  const g = new THREE.Group(), d = silindir(r, r, .08, c); d.rotation.x = Math.PI / 2; g.add(d);
  const a = kutu(r * .5, .07, .05, '#FFFFFF', { r: .02 }); a.position.set(-r * .2, -r * .1, .05); a.rotation.z = -.8; g.add(a);
  const b = kutu(r * .9, .07, .05, '#FFFFFF', { r: .02 }); b.position.set(r * .15, r * .05, .05); b.rotation.z = .9; g.add(b);
  return g;
}
export function goster(o, k) { o.visible = k > .001; o.scale.setScalar(Math.max(.001, k)); }

// tam ekran sahneler: gökyüzü rengi, geniş çimen, bulutlar (.faz(t) yavaş kayma)
export function gokyuzu(sc, { y = -.42, cim = '#C3D2C0', bulutY = 9 } = {}) {
  sc.background = new THREE.Color('#D3E3F2');
  const z = new THREE.Mesh(new THREE.BoxGeometry(160, .1, 90), M(cim)); z.position.set(0, y - .05, -14); z.receiveShadow = true; sc.add(z);
  const g = new THREE.Group(), m = M('#FFFFFF', { roughness: 1, emissive: '#FFFFFF', emissiveIntensity: .35 }); sc.add(g);
  [[-3.6, 0, 1], [3.4, 1.7, .8], [.2, 3.6, 1.1], [-5.5, 4.6, .8]].forEach(([x, dy, o]) => { const b = new THREE.Group();
    [[0, 0, .62], [.7, -.08, .48], [-.7, -.1, .45], [.25, .32, .46], [1.2, -.2, .3], [-1.15, -.2, .28]].forEach(([a, c, r]) => { const k = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); k.position.set(a, c, 0); k.scale.z = .6; b.add(k); });
    b.position.set(x, bulutY + dy, -5); b.scale.setScalar(o); g.add(b); });
  g.faz = t => { g.position.x = t * .06; }; return g;
}
