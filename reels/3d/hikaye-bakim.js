// Hikâye · Bölüm 3 (3D): En soğuk gecede bu kombi neden durdu? — iki komşu; alt kat bakımını yaptırır, üst kat erteler.
import { maskot } from '../../marka/maskot-yeni/maskot.js';
const cv = document.createElement('canvas'); cv.width = 415; cv.height = 392;
const im = new Image(); im.src = '../marka/isaret-beyaz.svg'; try { await im.decode(); cv.getContext('2d').drawImage(im, 0, 0, 415, 392); } catch (e) { console.error('logo', e); }
export function kur3(K, S) {
  const { THREE, R, M, kutu, silindir, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene, v = new THREE.Vector3();
  const logo = new THREE.CanvasTexture(cv); logo.colorSpace = THREE.SRGBColorSpace;
  const H = 3.3, D = 4.6, W = 8.2, UST = 3.85, BZ = -D / 2;
  const gok = K.gokyuzu(sc, { y: -.32, bulutY: 10.4 });
  const cati = new THREE.Mesh(new THREE.CylinderGeometry(.01, 5.4, 1.7, 4, 1, false, Math.PI / 4), M('#44546B', { roughness: .6 }));
  cati.scale.set(1.12, 1, .62); cati.position.set(0, UST + H + 1.4, -.1); cati.castShadow = true; sc.add(cati);
  const karOrt = kutu(160, .04, 90, '#F4F8FC', { r: .01 }); karOrt.position.set(0, -.3, -14); sc.add(karOrt);
  const dKar = new THREE.Group(); sc.add(dKar); const rs = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 90; i++) dKar.add(new THREE.Mesh(new THREE.SphereGeometry(.04 + rs(i, 3) * .05, 8, 6), K.MB('#FFFFFF')));
  const kat = y0 => {
    const g = new THREE.Group(); g.position.y = y0; sc.add(g);
    const zm = kutu(W, .3, D, R.parke, { r: .02 }); zm.position.set(0, -.15, 0); g.add(zm);
    for (let i = 1; i < 9; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(W, .004, .02), M('#BFA67C')); l.position.set(0, .002, BZ + i * .5); g.add(l); }
    const dMat = M(R.krem); const a = kutu(W, H, .25, null, { r: .02, mat: dMat }); a.position.set(0, H / 2, BZ); g.add(a);
    for (const s of [-1, 1]) { const d = kutu(.25, H, D, '#DDE4EC', { r: .02 }); d.position.set(s * W / 2, H / 2, 0); g.add(d); }
    const tav = kutu(W + .25, .5, D, '#CDD5DE', { r: .02 }); tav.position.set(0, H + .25, 0); g.add(tav);
    const sp = kutu(W, .18, .06, '#FFFFFF', { r: .02 }); sp.position.set(0, .09, BZ + .15); g.add(sp);
    const kb = K.kombiKurumsal({ baca: false }); kb.scale.setScalar(.86); kb.position.set(-2.55, 2.12, BZ + .42); g.add(kb);
    g.add(K.boru([[-2.75, 1.25, -2.05], [-2.75, .34, -2.05], [1.6, .34, -2.05], [1.7, .4, -2.05], [1.7, .6, -2.05]], R.tur, .06));
    g.add(K.boru([[-2.35, 1.25, -2.12], [-2.35, .22, -2.12], [3.3, .22, -2.12], [3.4, .28, -2.12], [3.4, .6, -2.12]], R.mavi, .06));
    const pc = K.pencere(1.5, 1.45); pc.position.set(2.55, 2.35, BZ + .15); g.add(pc);
    const pt = K.petek(8, { yuk: 1.05, ar: .22 }); pt.position.set(2.55, .9, BZ + .32); g.add(pt);
    const dl = K.dalga(R.tur, 4, .35, .8); dl.position.set(2.55, 1.5, BZ + .5); g.add(dl);
    const tr = K.termo(); tr.scale.setScalar(.5); tr.position.set(-.55, 2.3, BZ + .2); g.add(tr);
    const kn = K.kanepe(); kn.scale.setScalar(.8); kn.position.set(.35, 0, -1.2); g.add(kn);
    const kar = new THREE.Group(); g.add(kar); for (let i = 0; i < 9; i++) kar.add(K.kar(R.mavi, .13));
    const isik = new THREE.PointLight('#FFE2B8', 0, 9, 1.5); isik.position.set(0, 2.6, .8); g.add(isik);
    const rk = K.rozet(R.yes, .3); rk.position.set(-1.7, 2.65, BZ + .8); g.add(rk);
    return { g, dMat, kb, pt, dl, tr, kar, isik, rk, pc, kn };
  };
  const A = kat(0), U = kat(UST); A.kar.visible = false;
  const us = maskot(logo); us.kok.scale.setScalar(.46); us.kok.position.set(-1.2, 0, -.75); us.kok.rotation.y = -.75; sc.add(us.kok);
  // kombinin içi (X=60)
  const X = 60, ic = new THREE.Group(); ic.position.set(X, 1, 0); sc.add(ic);
  const dv = kutu(40, 40, .3, '#E6ECF3', { r: .02 }); dv.position.set(0, 6, -1.4); ic.add(dv);
  const zz = kutu(40, .3, 20, '#D9C6A8', { r: .02 }); zz.position.set(0, -1.35, 8); ic.add(zz);
  const kr = M('#C9D2DA', { metalness: .3, roughness: .28 }), bk = M('#C98A52', { metalness: .3, roughness: .35 });
  const ek = (o, x, y, z) => { o.position.set(x, y, z); ic.add(o); return o; };
  [[4.4, .16, 1.4, 0, 6.5, 0], [4.4, .16, 1.4, 0, -.1, 0], [.16, 6.75, 1.4, -2.2, 3.2, 0], [.16, 6.75, 1.4, 2.2, 3.2, 0], [4.4, 6.7, .12, 0, 3.2, -.65]].forEach(([w, h, d, x, y, z], i) => ek(kutu(w, h, d, i === 4 ? '#33445A' : '#FCFDFE', { r: .05 }), x, y, z));
  ek(kutu(3.2, 1.7, .75, '#A9B4C0', { r: .08, o: { metalness: .25, roughness: .4 } }), 0, 5.2, -.15);
  for (let i = 0; i < 17; i++) ek(kutu(.07, 1.4, .3, null, { r: .02, mat: bk }), -1.36 + i * .17, 5.2, .3);
  for (const y of [4.75, 5.2, 5.65]) { const b = silindir(.075, .075, 3.5, null, { mat: bk }); b.rotation.z = Math.PI / 2; ek(b, 0, y, .42); }
  const brul = ek(kutu(2.9, .22, .6, null, { r: .05, mat: kr }), 0, 3.9, .1);
  const alv = []; for (let i = 0; i < 9; i++) { const a = new THREE.Mesh(new THREE.ConeGeometry(.09, .4, 16), M('#3C8BD9', { emissive: '#3C8BD9', emissiveIntensity: 1.2, transparent: true, opacity: .9 })); ek(a, -1.2 + i * .3, 4.2, .3); alv.push(a); }
  for (const [x, c, y0, y1] of [[-1.5, R.tur, -.05, 4.4], [1.5, R.mavi, -.05, 4.4], [-.4, R.tur, -.05, 1.1], [.5, R.mavi, -.05, 1.1]]) ek(silindir(.1, .1, y1 - y0, c), x, (y0 + y1) / 2, -.1);
  const pm = silindir(.5, .5, .75, '#64748B', { seg: 64 }); pm.rotation.x = Math.PI / 2; ek(pm, .95, 1.35, .15);
  const mn = K.manometre(); mn.scale.setScalar(1.35); ek(mn, -.62, 2.35, .75);
  const toz = [], kirec = []; for (let i = 0; i < 200; i++) { const o = K.kure(.025 + rs(i) * .05, ['#8B94A0', '#A3ABB5', '#7A838F'][i % 3], { o: { roughness: 1 } }); ek(o, -1.4 + rs(i, 2) * 2.8, 4.5 + rs(i, 4) * 1.45, .46 + rs(i, 5) * .1); toz.push(o); }
  for (let i = 0; i < 46; i++) { const o = K.kure(.06 + rs(i, 7) * .07, ['#F3EAD6', '#E9DEC5'][i % 2], { o: { roughness: 1 } }); const s = i % 2 ? 1.5 : -1.5; ek(o, s + (rs(i, 8) - .5) * .26, .3 + rs(i, 9) * 3.2, .02 + rs(i, 6) * .05); kirec.push(o); }
  // kapanış (X=120): kaide üstünde kombi
  const son = new THREE.Group(); son.position.set(120, 0, 0); sc.add(son);
  const sd = kutu(40, 40, .3, '#E6ECF3', { r: .02 }); sd.position.set(0, 6, -2.4); son.add(sd); const sz = kutu(40, .3, 20, '#D9C6A8', { r: .02 }); sz.position.set(0, -.15, 7); son.add(sz);
  const kd = silindir(1.7, 1.75, .4, '#FCFDFE', { seg: 96 }); kd.position.set(.8, .2, 0); son.add(kd); const kh = silindir(1.77, 1.77, .06, R.tur, { seg: 96 }); kh.position.set(.8, .05, 0); son.add(kh);
  const skb = K.kombiKurumsal({ baca: false }); skb.scale.setScalar(1.45); skb.position.set(.8, 1.95, 0); son.add(skb);
  const GEN = [[0, 4.9, 18.2], [0, 3.6, 0]], UK = [[-1.6, 6.4, 7.6], [-1.35, 5.55, -1.6]], AK = [[-1.5, 2.6, 7.8], [-1.25, 1.75, -1.4]], AG = [[.3, 2.6, 9.6], [.1, 1.7, -1.2]], UG = [[.3, 6.8, 9.6], [.1, 5.55, -1.2]];
  const KN = [[-2.7, 6.9, 9.4], [-3.0, 5.6, -1.2]], KAM = [[0, ...GEN], [.4, ...GEN], [1.4, ...KN], [2.5, ...KN], [2.55, ...GEN], [4.6, ...GEN], [5.4, ...AK], [7.7, ...AK], [8.4, ...UK], [11.2, ...UK],
    [11.25, [X, 4.5, 13.6], [X, 4.1, 0]], [15.0, [X, 4.4, 12.6], [X, 4.1, 0]], [15.05, ...GEN], [15.5, ...GEN], [16.4, ...UG], [18.3, ...UG], [19.0, ...AG], [21.2, ...AG], [22.0, ...GEN], [24.6, ...GEN]];
  return (t, E) => {
    gok.faz(t);
    // mevsim ve ışık: kış gecesi (0–2.5, 15–21.5) · gündüz (diğer)
    const gece = t < 2.52 ? 1 : seg(t, 15.02, 15.04) * (1 - ease(seg(t, 21.3, 22.2))), kis = t < 2.52 || t > 15.02 ? 1 : 0;
    const icte = t > 11.22 && t < 15.02, kap = t >= 24.65;
    const g2 = icte || kap ? 0 : gece;
    sc.background.copy(new THREE.Color(icte || kap ? '#E6ECF3' : '#D3E3F2')).lerp(new THREE.Color('#1B2E55'), g2);
    S.hemi.intensity = lerp(1.35, .62, g2); S.gunes.intensity = lerp(2.25, .55, g2); S.gunes.color.copy(renkKar('#ffffff', '#A9C4F5', g2));
    S.gunes.position.set((icte ? X : kap ? 120 : 0) + 6, 11, 8); S.gunes.target.position.set(icte ? X : kap ? 120 : 0, 2, 0); S.gunes.target.updateMatrixWorld();
    gok.visible = !icte && !kap && g2 < .5; karOrt.visible = kis > 0; dKar.visible = kis > 0 && !kap && !icte;
    dKar.children.forEach((f, i) => { const u = (t * (.1 + rs(i, 4) * .08) + rs(i)) % 1; f.position.set((rs(i, 2) - .5) * 15 + Math.sin(t + i) * .15, 13 - u * 13.2, 2.6 + rs(i, 5) * 2.4); });
    if (kap) { S.cam.position.set(120, 2.7, 10.6); S.cam.lookAt(120, 2.35, 0); if (S.cam.fov !== 32) { S.cam.fov = 32; S.cam.updateProjectionMatrix(); } skb.rotation.y = -.22 + Math.sin(t * 1.3) * .08; return; }
    K.kameraYolu(S.cam, KAM, t); S.cam.updateMatrixWorld();
    // üst kat: kışın durur, düzelince (22+) çalışır
    const dur = t < 2.52 ? 1 : seg(t, 16.2, 16.6) * (1 - seg(t, 22.4, 22.8)), sog = t < 2.52 ? 1 : ease(seg(t, 16.4, 17.6)) * (1 - ease(seg(t, 22.6, 23.8)));
    U.kb.alev(1 - dur); U.kb.led(dur < .5); A.kb.alev(1); A.kb.led(true);
    U.pt.sicak(1 - sog); A.pt.sicak(1); U.dl.faz(t, (1 - sog)); A.dl.faz(t, 1);
    U.dMat.color.copy(renkKar(R.krem, '#BCD3EC', sog)); A.dMat.color.copy(renkKar(R.krem, '#FBE7D6', gece * .8));
    U.tr.agiz(lerp(.8, -.9, sog)); U.tr.ibre(lerp(15, -45, sog)); A.tr.agiz(.9); A.tr.ibre(15);
    U.isik.intensity = 5 * gece * (1 - sog * .85); A.isik.intensity = 16 * gece; U.isik.color.set(sog > .5 ? '#9DC2F2' : '#FFE2B8');
    [A, U].forEach(F => F.pc.cam.material.color.copy(renkKar('#BFDDF7', '#1B2F5C', gece))); [A, U].forEach(F => F.pc.cam.material.emissive.copy(renkKar('#BFDDF7', '#14264C', gece)));
    U.kar.visible = sog > .02; U.kar.children.forEach((f, i) => { f.position.set(-2.0 + (i * .61) % 4.8 + .15 * Math.sin(t * 1.3 + i), 3.0 - ((t * .45 + i * .29) % 2.5), -.4 + (i % 3) * .5); f.rotation.z = t * .8 + i; f.scale.setScalar(sog); });
    // usta: 4.4–7.8 alt katta, 22.2+ üst katta
    const uA = zipla(seg(t, 4.2, 4.7)) * (1 - seg(t, 7.75, 8.1)), uU = zipla(seg(t, 22.2, 22.7));
    us.kok.visible = uA + uU > .01; us.kok.scale.setScalar(Math.max(.001, .46 * Math.max(uA, uU))); us.kok.position.y = t > 12 ? UST : 0; us.poz(t > 6.6 && t < 12 ? 'onay' : 'anahtar', t);
    K.goster(A.rk, zipla(seg(t, 6.3, 6.7)) * (1 - seg(t, 8.0, 8.3)) + zipla(seg(t, 19.2, 19.6)) * (1 - seg(t, 24.4, 24.6))); K.goster(U.rk, zipla(seg(t, 23.0, 23.4)));
    // etiketler
    const kl = seg(t, 2.8, 3.1) * (1 - seg(t, 4.5, 4.7));
    E.etiket('k1', 'Üst kat', R.lac, v.set(-.6, UST + 1.7, -.6), kl, 34); E.etiket('k0', 'Alt kat', R.lac, v.set(-.6, 1.7, -.6), kl, 34);
    E.etiket('dur', 'Kombi durdu', '#E30613', v.set(-2.2, UST + 3.35, -1.4), (t < 2.5 ? zipla(seg(t, 1.0, 1.35)) * (1 - seg(t, 2.35, 2.5)) : zipla(seg(t, 16.4, 16.8)) * (1 - seg(t, 18.3, 18.6))), 32);
    E.etiket('bak', 'Bakım yapıldı', R.yes, v.set(-.55, 1.35, -.6), zipla(seg(t, 6.3, 6.7)) * (1 - seg(t, 7.7, 7.9)), 40);
    E.etiket('ert', 'Bakım ertelendi', R.tur, v.set(-.55, UST + 1.15, -.6), zipla(seg(t, 9.6, 10.0)) * (1 - seg(t, 11.1, 11.2)), 40);
    // içerisi
    const tz = seg(t, 11.5, 13.0), kc = seg(t, 12.1, 13.5), bs = ease(seg(t, 13.3, 14.7));
    ic.visible = icte; toz.forEach((o, i) => { const k = seg(tz * 200, i, i + 10); o.visible = k > 0; o.scale.setScalar(Math.max(.001, k)); }); kirec.forEach((o, i) => { const k = seg(kc * 46, i, i + 5); o.visible = k > 0; o.scale.setScalar(Math.max(.001, k)); });
    mn.ibre(lerp(8, -108, bs) + Math.sin(t * 9) * 1.5); alv.forEach((a, i) => { const k = (1 - .75 * bs) * (.85 + .15 * Math.sin(t * 18 + i * 2)); a.scale.set(1, k, 1); a.position.y = 4.02 + .2 * k; });
    const io = 1 - seg(t, 14.9, 15.0);
    E.etiket('i1', 'Toz', '#5B6B84', v.set(X + 1.2, 7.0, .7), zipla(seg(t, 11.9, 12.2)) * io, 42); E.etiket('i2', 'Kireç', '#A07B3B', v.set(X + 1.5, 3.6, .7), zipla(seg(t, 12.6, 12.9)) * io, 42);
    E.etiket('i3', 'Basınç düştü', '#E30613', v.set(X - .62, 2.1, .9), zipla(seg(t, 14.0, 14.35)) * io, 42);
  };
}
