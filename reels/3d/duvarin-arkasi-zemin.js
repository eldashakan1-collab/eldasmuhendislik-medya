// Duvarın Arkası (3D): Kedi yerden neden hiç kalkmıyor? — yerden ısıtma. Zaman çizelgesi `vo` başlangıçlarına göre; hız reel_hiz.py ile.
// Kedi ortada bir parke adasında uyur, çevresindeki parkeler kalkar; Damla spiral boruyu dolaşır, zemin eşit ısınır.
import * as N from './esya.js';
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar, clamp } = K, sc = S.scene, v = new THREE.Vector3();
  const ZD = -4, rs = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  S.gunes.position.set(5, 12, 9); Object.assign(S.gunes.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11 }); S.gunes.shadow.camera.updateProjectionMatrix();
  // duvar, lambri, pencere (kar), klima, saat, düğme, Termo, eşyalar
  S.renderer.toneMappingExposure = 1.14;
  const dv = kutu(30, 26, .3, '#FBE9CC', { r: .02 }); dv.position.set(0, 12.6, ZD - .15); sc.add(dv);
  const lm = kutu(30, 2.0, .12, '#EBD9BC', { r: .02 }); lm.position.set(0, 1, ZD + .06); sc.add(lm); const lk = kutu(30, .14, .2, '#DFC9A6', { r: .04 }); lk.position.set(0, 2.05, ZD + .1); sc.add(lk);
  const pc = K.pencere(2.7, 3.1); pc.position.set(2.75, 4.75, ZD + .1); sc.add(pc); const camMat = pc.cam.material; camMat.emissiveIntensity = .5;
  const kars = new THREE.Group(); for (let i = 0; i < 30; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.035 + rs(i, 3) * .035, 10, 8), K.MB('#FFFFFF')); kars.add(f); } sc.add(kars);
  const kl = N.klimaYuz(); kl.scale.setScalar(.82); kl.position.set(-2.1, 6.1, ZD + .5); sc.add(kl); kl.yuz.goz('kapali').kasGor(false).agiz('duz'); kl.led.material.color.set('#94A3B8'); kl.led.material.emissiveIntensity = 0;
  const st = N.saat(); st.scale.setScalar(.72); st.position.set(-.05, 4.05, ZD + .15); sc.add(st);
  const tr = K.termo(); tr.scale.setScalar(.78); tr.position.set(-3.75, 3.75, ZD + .2); sc.add(tr);
  const kn = K.kanepe('#8FA9C9'); kn.scale.setScalar(1.18); kn.position.set(-3.55, 0, -2.75); kn.rotation.y = .12; sc.add(kn);
  const sk = kutu(.62, .7, .62, '#C47B4E', { r: .08 }); sk.position.set(4.75, .35, -3.1); sc.add(sk); const bt = new THREE.Group(); for (let i = 0; i < 9; i++) { const y = N.konikBoru([[0, 0, 0], [Math.cos(i * .7) * .3, .7 + (i % 3) * .2, Math.sin(i * .7) * .3], [Math.cos(i * .7) * .95, 1.25 + (i % 3) * .28, Math.sin(i * .7) * .8]], .1, .02, M(i % 2 ? '#5E9A5A' : '#79B071'), 24, 10); bt.add(y); } bt.position.set(4.75, .65, -3.1); sc.add(bt);
  const lam = new THREE.Group(); const kb = K.silindir(.03, .03, 9, '#1E293B'); kb.position.y = 5.2; lam.add(kb); const ab = new THREE.Mesh(new THREE.CylinderGeometry(.35, 1.0, .8, 48, 1, true), M('#F97316', { side: 2, emissive: '#F97316', emissiveIntensity: .25 })); ab.castShadow = true; ab.position.y = .35; lam.add(ab); const am = K.kure(.27, '#FFF1CF', { o: { emissive: '#FFE3A3', emissiveIntensity: 1.2 } }); lam.add(am); lam.position.set(.4, 8.1, -1.4); lam.traverse(o => { o.castShadow = false; }); sc.add(lam);
  // hayalet petek ve soba + çarpılar
    const gp = K.petek(8, { yuk: 1.55, ar: .3 }); gp.position.set(2.75, 1.2, ZD + .45); sc.add(gp);
  const gs = N.soba(); gs.position.set(-1.25, 0, -3.0); sc.add(gs);
  const crp = [[2.75, 1.25, ZD + .95], [-1.25, 1.35, -1.9], [-2.1, 6.1, ZD + 1.15]].map(p => { const x = N.carpi(); x.position.set(...p); sc.add(x); return x; });
  // parkeler (tek tek kalkan)
  const PW = .72, PL = 3.2, satir = 21, sut = 9, geo = kutu(PL - .03, .16, PW - .025, R.parke, { r: .03 }).geometry, pMat = M('#FFFFFF', { roughness: .5, emissive: '#FF7A1F', emissiveIntensity: 0 });
  const pk = new THREE.InstancedMesh(geo, pMat, satir * sut); pk.castShadow = pk.receiveShadow = true; pk.frustumCulled = false; sc.add(pk); const yer = [], O = new THREE.Object3D(), cc = new THREE.Color();
  for (let s = 0; s < satir; s++) for (let c = 0; c < sut; c++) { const x = (c - 4) * PL + (s % 2 ? PL / 2 : 0) - .7, z = ZD + .2 + s * PW + PW / 2, i = yer.length; const ada = z > -.62 && z < 3.5 && x - PL / 2 < .1 && x + PL / 2 > .25; yer.push({ x, z, ada, g: clamp((Math.hypot(x - .15, (z - 1.5) * .8)) / 12, 0, 1), r: rs(i) }); pk.setColorAt(i, cc.set(['#CF9A64', '#C68E58', '#D6A46F', '#BF8650'][Math.floor(rs(i, 5) * 4)])); }
  const sap = kutu(30, .1, 18, '#7D5230', { r: .01 }); sap.position.set(0, -.23, 4); sc.add(sap);
  // zemin altı: yalıtım levhası + düğmeler
  const yl = kutu(30, .3, 18, '#A9BEDA', { r: .02 }); yl.position.set(0, -.82, 4); sc.add(yl);
  const dg = new THREE.InstancedMesh(new THREE.CylinderGeometry(.13, .17, .17, 14), M('#C3D3E8'), 17 * 17); dg.receiveShadow = true; dg.castShadow = false; let di = 0; for (let a = 0; a < 17; a++) for (let b = 0; b < 17; b++) { O.position.set(-7.4 + a * 1.0 - .5 + .1, -.6, -3.5 + b * 1.0); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); dg.setMatrixAt(di++, O.matrix); } sc.add(dg);
  // spiral: gidiş içe, dönüş arada dışa
  const p = 1.0, A = -4.4, B = 4.6, C = -3.0, D = 6.0, yy = -.44, kose = (a, b, c, d, bas) => { const l = [bas]; for (let k = 0; ; k++) { const s = 2 * p * k; if (b - a - 2 * s < .2 || d - c - 2 * s < .2) break; l.push([b - s, c + s], [b - s, d - s], [a + s, d - s], [a + s, c + s + 2 * p]); } l.pop(); return l; };
  const git = [[A + 2 * p, ZD - .2], ...kose(A, B, C, D, [A + 2 * p, C])], don = [[A + p, ZD - .2], ...kose(A + p, B - p, C + p, D - p, [A + p, C + p])], kt = [...git, ...don.reverse()];
  const yol = new THREE.CurvePath(); { const f = .36, P3 = q => new THREE.Vector3(q[0], yy, q[1]); let son = P3(kt[0]); for (let i = 1; i < kt.length - 1; i++) { const q = P3(kt[i]), a = son.clone().sub(q).setLength(1), b = P3(kt[i + 1]).sub(q); const lb = b.length(); if (lb < .01) continue; b.setLength(1); const r1 = Math.min(f, lb / 2.1), g1 = q.clone().addScaledVector(a, r1), g2 = q.clone().addScaledVector(b, r1); yol.add(new THREE.LineCurve3(son, g1)); yol.add(new THREE.QuadraticBezierCurve3(g1, q, g2)); son = g2; } yol.add(new THREE.LineCurve3(son, P3(kt[kt.length - 1]))); }
  const BS = 1100, bosB = new THREE.Mesh(new THREE.TubeGeometry(yol, BS, .165, 14), M('#F4F6F9', { roughness: .3 })); bosB.castShadow = bosB.receiveShadow = true; sc.add(bosB);
  const dolG = new THREE.TubeGeometry(yol, BS, .19, 14); { const u = dolG.attributes.position.count / 15, col = []; for (let i = 0; i < u; i++) { const c = renkKar('#FF6A1A', '#FFB45E', i / u); for (let j = 0; j < 15; j++) col.push(c.r, c.g, c.b); } dolG.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
  const dolB = new THREE.Mesh(dolG, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .3, emissive: '#FF5A10', emissiveIntensity: .32 })); dolB.castShadow = true; sc.add(dolB);
  const isi = [[-2.6, 1.3, 1.2], [2.8, 1.3, 1.2], [0, 1.3, 4.6]].map(q => { const l = new THREE.PointLight('#FF7A1F', 0, 9, 1.6); l.position.set(...q); sc.add(l); return l; });
  const dm = K.damla(R.tur, .95); sc.add(dm);
  // ısı dalgaları: bütün zeminde
  const dalg = [[-3.6, 3.6], [-2.6, .6], [-1.9, 5.4], [.1, -1.4], [2.7, -1.6], [3.3, 1.4], [2.7, 4.4], [4.4, 5.9], [-4.6, 1.7], [.6, 6.2], [-4.4, -1.0]].map(([x, z], i) => { const d = K.dalga('#FFE08A', 3, .32, 1.1); d.malzeme.emissiveIntensity = .95; d.position.set(x, .12, z); sc.add(d); d.userData.i = i; return d; });
  // karşılaştırma: petek suyu / zemin suyu termometreleri
  const t1 = N.termometre(), t2 = N.termometre(); t1.position.set(-1.85, 2.35, -1.2); t2.position.set(2.05, 2.35, -1.2); sc.add(t1, t2); t1.scale.setScalar(1.15); t2.scale.setScalar(1.15);
  const db = N.dugme(); db.position.set(-.05, 6.7, ZD + .3); sc.add(db); const dc = N.carpi(); dc.position.set(-.05, 6.7, ZD + .95); dc.scale.setScalar(1.2); sc.add(dc);
  const kd = N.kedi(); kd.scale.setScalar(1.12); kd.position.set(.15, 0, 1.35); kd.rotation.y = -.16; sc.add(kd);
  // kamera
  const YAK = [[1.0, 3.5, 9.6], [-.55, 1.55, 1.2]], GEN = [[.3, 6.6, 16.6], [.1, 3.5, -1.6]], UST = [[.2, 15.6, 12.6], [.15, -.3, 1.55]];
  const KAM = [[0, [1.2, 3.7, 10.6], [-.55, 1.6, 1.2]], [2.35, ...YAK], [2.75, ...GEN], [5.5, [.2, 6.3, 15.4], [0, 3.5, -1.6]], [5.95, [-2.7, 4.5, 4.6], [-2.85, 3.95, -3.6]], [6.6, [-2.7, 4.5, 4.2], [-2.85, 3.95, -3.6]], [7.0, [.5, 2.9, 6.9], [.12, 1.25, 1.7]], [7.6, [.5, 2.8, 6.5], [.12, 1.2, 1.7]],
    [8.5, ...UST], [13.0, [.2, 13.9, 11.4], [.15, -.3, 1.7]], [13.75, [.1, 7.4, 13.4], [.1, 3.0, 0]], [15.2, [.1, 7.2, 12.9], [.1, 3.0, 0]], [15.9, [.3, 7.2, 15.6], [.1, 2.2, .4]], [17.1, [.3, 6.9, 15.0], [.1, 2.2, .4]],
    [17.75, [.5, 6.0, 10.4], [.35, 5.0, -3.2]], [20.2, [.4, 6.2, 9.8], [.25, 5.2, -3.2]], [20.85, ...YAK], [25, [1.2, 3.7, 10.6], [-.55, 1.6, 1.2]]];
  return (t, E) => {
    K.kameraYolu(S.cam, KAM, t); S.cam.updateMatrixWorld();
    // gün → gece → gün (geç ısınır, geç soğur)
    const gece = Math.pow(Math.sin(clamp(seg(t, 17.4, 20.3), 0, 1) * Math.PI), .7); camMat.color.copy(renkKar('#BFDDF7', '#1B2F5C', gece)); camMat.emissive.copy(renkKar('#BFDDF7', '#14264C', gece));
    kars.children.forEach((f, i) => { const u = ((t * (.16 + rs(i, 4) * .12) + rs(i)) % 1); f.position.set(2.75 + (rs(i, 2) - .5) * 2.3 + Math.sin(t * 1.5 + i) * .06, 6.1 - u * 2.75, ZD + .32); });
    st.kur(10.15 + ease(seg(t, 17.4, 20.3)) * 24);
    // kedi
    kd.nefes(t); kd.kuyruk(t); const ag = seg(t, 7.02, 7.2) * (1 - seg(t, 8.0, 8.2)), sin = seg(t, 18.9, 19.1) * (1 - seg(t, 20.3, 20.5)); kd.goz(0, Math.max(ag, sin * .6)); kd.kulak(Math.max(0, Math.sin(t * 14)) * seg(t, 1.2, 1.3) * (1 - seg(t, 1.7, 1.8)) + ag * .5);
    for (let i = 0; i < 3; i++) { const u = (t * .45 + i / 3) % 1, z = t < 2.5 || t > 20.85 ? 1 : 0; E.etiket('z' + i, 'Z', 'transparent', v.set(1.15 + u * .9 + Math.sin(u * 6) * .12, 1.75 + u * 1.9, 1.9), z * Math.sin(u * Math.PI), 34 + u * 34, { font: 'o9', yazi: R.lac, css: { padding: '0', boxShadow: 'none' } }); }
    // şüpheliler
    [[2.75, 3.15], [3.75, 4.1], [4.75, 5.05]].forEach(([a, b], i) => { K.goster(crp[i], zipla(seg(t, b, b + .28)) * (1 - seg(t, 5.55, 5.75)) * (i === 2 ? .85 : 1)); });
    K.goster(gp, zipla(seg(t, 2.75, 3.05)) * (1 - seg(t, 5.55, 5.75))); K.goster(gs, zipla(seg(t, 3.7, 4.0)) * (1 - seg(t, 5.55, 5.75)));
    E.etiket('kap', 'KAPALI', R.koyu, v.set(-2.1, 7.0, ZD + .6), seg(t, 4.75, 4.95) * (1 - seg(t, 5.55, 5.75)), 28);
    // Termo: oda sıcak
    const sc1 = seg(t, 5.9, 6.2); tr.agiz(lerp(.35, 1, sc1)); tr.ibre(lerp(-10, 55, ease(sc1))); tr.rotation.z = Math.sin(t * 9) * .06 * sc1 * (1 - seg(t, 6.8, 7.0));
    E.etiket('sic', 'SICACIK', R.tur, v.set(-3.75, 4.95, ZD + .3), zipla(seg(t, 6.0, 6.3)) * (1 - seg(t, 6.75, 6.95)), 30);
    // parkeler
    const kal = u => { const a = ease(seg(t, 7.72 + u * .75, 8.5 + u * .75)), g = ease(seg(t, 15.0 + (1 - u) * .7, 15.75 + (1 - u) * .7)); return a * (1 - g); };
    yer.forEach((q, i) => { const k = q.ada ? 0 : kal(q.g); O.position.set(q.x + (q.x > 0 ? 1 : -1) * k * k * 3.2, -.08 + k * (7.5 + q.r * 4) + (q.ada ? 0 : 0), q.z + k * k * (q.r - .35) * 3); O.rotation.set(k * (q.r - .5) * 2.4, k * (q.r - .5) * 1.4, k * (q.x > 0 ? -1 : 1) * .9); O.scale.setScalar(Math.max(.001, 1 - ease(clamp((k - .45) / .55, 0, 1)))); O.updateMatrix(); pk.setMatrixAt(i, O.matrix); }); pk.instanceMatrix.needsUpdate = true;
    sap.visible = t < 7.8 || t > 16.35; const acik = seg(t, 7.75, 8.6) * (1 - seg(t, 15.5, 16.3)), isin = ease(seg(t, 15.4, 16.5)); pMat.emissiveIntensity = .17 * isin + .05 * seg(t, 7.2, 7.7) * (1 - isin);
    // su: spiral dolar
    const u = seg(t, 9.3, 13.0) * .999; dolG.setDrawRange(0, Math.floor(u * BS) * 14 * 6); dolB.visible = u > .001 && acik > .01; bosB.visible = yl.visible = dg.visible = acik > .001; isi.forEach((l, i) => l.intensity = 15 * acik * clamp(u * 3 - i * .7 + .35 * seg(t, 7.8, 8.4), 0, 1));
    // Damla dolumun önünde
    const dv1 = seg(t, 9.2, 9.4) * (1 - seg(t, 12.95, 13.15)), son = zipla(seg(t, 20.75, 21.1)); dm.visible = dv1 > .01 || son > .01;
    if (son > .01) { dm.position.set(.42, 2.0 + Math.sin(t * 2.3) * .035, -.25); dm.scale.setScalar(Math.max(.001, son * .86)); dm.rotation.set(-.12, .05, -.1 + Math.sin(t * 2.3) * .04); dm.agiz(.9); }
    else if (dv1 > .01) { yol.getPointAt(Math.min(.998, u + .002), v); dm.position.set(v.x, .32 + Math.sin(t * 16) * .06, v.z); dm.scale.setScalar(Math.max(.001, dv1 * 1.05)); dm.rotation.set(-.55, .02, Math.sin(t * 12) * .12); dm.agiz(1); }
    // ısı dalgaları
    dalg.forEach((d, i) => { d.faz(t * 1.1 + i * .37, isin * .9 * (1 - seg(t, 17.2, 17.6)) + .8 * seg(t, 20.8, 21.3) * (d.position.z < 0 && d.position.x > -1 && d.position.x < 1 ? 1 : 0)); });
    // termometreler
    const tg = zipla(seg(t, 13.7, 14.05)) * (1 - seg(t, 15.35, 15.6)); K.goster(t1, tg * 1.15); K.goster(t2, tg * 1.15); t1.doldur(ease(seg(t, 13.9, 14.7)) * .98, '#E30613'); t2.doldur(ease(seg(t, 13.9, 14.5)) * .45, '#F97316');
    E.etiket('e1', 'PETEK SUYU', '#C5200D', v.set(-1.85, 6.62, -1.1), tg, 30); E.etiket('e2', 'ZEMİN SUYU', R.tur, v.set(2.05, 6.62, -1.1), tg, 30);
    // aç/kapa
    const dgk = zipla(seg(t, 18.65, 18.95)) * (1 - seg(t, 20.45, 20.65)); K.goster(db, dgk); db.ac(Math.sin(Math.max(0, t - 18.9) * 13) > 0 && t < 19.85 ? 1 : 0); K.goster(dc, zipla(seg(t, 19.8, 20.05)) * (1 - seg(t, 20.45, 20.65)) * 1.15);
  };
}
