// Duvarın Arkası · Bölüm 2 (3D): Kombi aynı, ama bu oda hep soğuk! (balans ayarı) — 2D zaman çizelgesiyle aynı.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene;
  const W = 3.0, D = 3.8, H = 3.2, X = [-3.0, 0, 3.0];
  const z0 = kutu(9.6, .3, D, R.parke, { r: .02 }); z0.position.set(0, -.15, 0); sc.add(z0);
  const alt = kutu(9.6, 1.2, D + 3, '#E4D5B8', { r: .02 }); alt.position.set(0, -.9, 1.5); sc.add(alt);
  const cati = new THREE.Mesh(new THREE.CylinderGeometry(.01, 6.2, 1.3, 4, 1, false, Math.PI / 4), M('#D9604A')); cati.scale.set(1.15, 1, .42); cati.position.set(0, H + 1.05, -.2); cati.castShadow = true; sc.add(cati);
  const tav = kutu(9.4, .3, D, '#B9AE9A', { r: .02 }); tav.position.set(0, H + .15, 0); sc.add(tav);
  const odalar = X.map((x, i) => {
    const mat = M(R.krem), a = kutu(W - .2, H, .25, null, { r: .02, mat }); a.position.set(x, H / 2, -D / 2); sc.add(a);
    const ar = kutu(.2, H, D * .6, '#E8DCC6', { r: .02 }); ar.position.set(x - W / 2, H / 2, -D * .2); sc.add(ar);
    const pc = K.pencere(1.0, 1.25); pc.position.set(x + .15, 2.1, -D / 2 + .15); sc.add(pc);
    const pt = K.petek(6, { yuk: .8, ar: .17 }); pt.position.set(x + .15, .78, -D / 2 + .32); sc.add(pt);
    const dl = K.dalga(R.tur, 3, .3, .7); dl.position.set(x + .15, 1.25, -D / 2 + .32); sc.add(dl);
    const vn = new THREE.Group(); const vd = K.silindir(.13, .13, .1, '#FFFFFF'); vd.rotation.x = Math.PI / 2; vn.add(vd);
    const kol = K.kutu(.06, .22, .05, '#E30613', { r: .02 }); kol.position.set(0, .12, .07); const kg = new THREE.Group(); kg.add(kol); vn.add(kg);
    vn.position.set(x - .55, .45, -D / 2 + .5); sc.add(vn);
    const ris = K.boru([[x - .55, .25, -D / 2 + .35], [x - .55, .62, -D / 2 + .35]], R.tur, .05); sc.add(ris);
    sc.add(K.boru([[x + .78, .62, -D / 2 + .25], [x + .78, .12, -D / 2 + .25]], R.mavi, .05));
    return { mat, pt, dl, vn, kg, ris, x };
  });
  const sag = kutu(.2, H, D * .6, '#E8DCC6', { r: .02 }); sag.position.set(X[2] + W / 2, H / 2, -D * .2); sc.add(sag);
  // ana hatlar
  const gid = K.boru([[-4.25, 1.75, -D / 2 + .35], [-4.25, .25, -D / 2 + .35], [4.4, .25, -D / 2 + .35]], R.tur, .07); sc.add(gid);
  sc.add(K.boru([[4.4, .12, -D / 2 + .25], [-4.0, .12, -D / 2 + .25], [-4.0, 1.75, -D / 2 + .25]], R.mavi, .07));
  const kb = K.kombi(); kb.scale.setScalar(.6); kb.position.set(-4.1, 2.3, -D / 2 + .32); sc.add(kb);
  const tikK = K.rozet(R.yes, .3); tikK.position.set(-3.55, 2.95, -D / 2 + .6); sc.add(tikK);
  const tr = K.termo(); tr.scale.setScalar(.55); tr.position.set(X[2] + .95, 2.3, -D / 2 + .2); sc.add(tr);
  const kr = K.kar(R.mavi, .16); kr.position.set(X[2] + 1.3, 2.65, -D / 2 + .3); sc.add(kr);
  // akış noktaları: ana hat ve kollar
  const ana = K.akis(gid.userData.egri, '#FFF3E8', 22, .045); sc.add(ana);
  const kollar = odalar.map(o => { const g = K.akis(o.ris.userData.egri, '#FFF3E8', 6, .04); sc.add(g); return g; });
  // anahtar
  const an = new THREE.Group(); const sap = kutu(.09, .7, .05, R.koyu, { r: .03 }); sap.position.y = .35; an.add(sap);
  const ag = new THREE.Mesh(new THREE.TorusGeometry(.12, .045, 10, 24, Math.PI * 1.5), M(R.koyu)); ag.position.y = .75; an.add(ag); sc.add(an);
  const paylar = t => { const k = ease(seg(t, 18.4, 20.2)); return [lerp(.62, .34, k), lerp(.30, .33, k), lerp(.08, .33, k)]; };
  const isilar = t => { const a = seg(t, 5.0, 7.0), once = [seg(t, 6.6, 8.0), .55 * seg(t, 8.0, 9.6), .08 * seg(t, 9.0, 10.0)], s = ease(seg(t, 19.6, 21.6)); return once.map(h => a * lerp(h, .9, s)); };
  const KAM = [[0, [3.1, 2.2, 6.6], [3.1, 1.6, -1]], [2.6, [3.1, 2.2, 6.6], [3.1, 1.6, -1]], [3.8, [1.2, 3.6, 15.2], [0, 2.25, 0]], [9.6, [1.2, 3.6, 15.2], [0, 2.25, 0]],
    [10.6, [3.15, 1.4, 4.6], [3.15, .9, -1.4]], [11.5, [3.15, 1.4, 4.6], [3.15, .9, -1.4]], [12.3, [1.2, 3.6, 15.2], [0, 2.25, 0]], [19.4, [1.2, 3.6, 15.2], [0, 2.25, 0]],
    [20.4, [3.1, 2.2, 6.6], [3.1, 1.6, -1]], [29, [3.1, 2.2, 6.6], [3.1, 1.6, -1]]];
  const ADLAR = ['SALON', 'YATAK ODASI', 'ÇOCUK ODASI'], v = new THREE.Vector3();
  return (t, E) => {
    K.kameraYolu(S.cam, KAM, t);
    const h = isilar(t), pay = paylar(t);
    odalar.forEach((o, i) => {
      o.pt.sicak(h[i]); o.dl.faz(t, h[i] > .25 ? (h[i] - .25) / .75 : 0);
      o.mat.color.copy(renkKar('#D9E7F5', '#FBE3CF', h[i]));
      o.ris.scale.set(1, 1, 1); o.ris.material.color.copy(renkKar('#F9B98A', R.tur, pay[i] * seg(t, 5, 6) * 2));
      const pop = ease(seg(t, 14.9 + i * .18, 15.3 + i * .18)); K.goster(o.vn, pop);
      o.kg.rotation.z = [-50, -25, 0][i] * ease(seg(t, 16.8 + i * .75, 17.4 + i * .75)) * Math.PI / 180;
      kollar[i].visible = t > 5.2 + .1 * i && seg(t, 4.6, 5.4) > 0; kollar[i].faz(t, .8);
      kollar[i].children.forEach((m, k) => m.visible = k < Math.round(pay[i] * 10));
      E.etiket('oda' + i, ADLAR[i], R.lac, v.set(o.x, 3.0, -1.6), t > 22.6 && t < 24.5 ? 0 : 1, 20);
    });
    ana.visible = seg(t, 4.6, 5.4) > 0; ana.faz(t, .18); ana.malzeme.opacity = seg(t, 4.6, 5.4);
    kb.alev(ease(seg(t, 4.0, 4.4)), t);
    K.goster(tikK, ease(seg(t, 11.6, 12.0)) * (1 - seg(t, 14.4, 14.8)));
    const dm = seg(t, 12.2, 12.4) * (1 - seg(t, 14.3, 14.6));
    E.etiket('damga', 'SUÇLU KOMBİ DEĞİL', '#E30613', { x: 496, y: 430 }, dm, 46);
    E.etiket('damga2', 'suyun dengesiz dağılması', R.koyu, { x: 496, y: 520 }, dm, 30);
    const ana2 = seg(t, 16.6, 17.0) * (1 - seg(t, 19.0, 19.4));
    const ax = t < 17.45 ? 0 : t < 18.2 ? 1 : 2;
    an.visible = ana2 > .01; an.position.set(odalar[ax].x - .4, .25, -D / 2 + .75); an.rotation.z = (-15 + 25 * Math.sin(t * 7)) * Math.PI / 180;
    const mutlu = seg(t, 20.6, 21.0), tit = t < 20.6 ? Math.sin(t * 60) * .03 * (t < 3.8 || (t > 9.4 && t < 11.6) ? 1 : .3) : 0;
    tr.position.x = X[2] + .95 + tit; tr.agiz(lerp(-.7, .95, mutlu)); tr.ibre(lerp(-30, 10, mutlu));
    kr.visible = mutlu < .99; kr.scale.setScalar(Math.max(.001, 1 - mutlu)); kr.rotation.z = t * .7;
  };
}
