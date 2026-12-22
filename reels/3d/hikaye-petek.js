// Hikâye · Bölüm 2 (3D): Petek yanıyor, oda ısınmıyor! — 2D sürümle (reels/hikaye-petek.html) aynı zaman çizelgesi; ses aynen kullanılır.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene;
  const H = 3.2, D = 4.6, W = 8.2, UST = 3.75;
  // zemin, toprak, çatı
  const top = kutu(14, 1, 9, '#D2BE98', { r: .05 }); top.position.set(0, -.9, 0); sc.add(top);
  const cim = kutu(14, .08, 9, '#9CC48A', { r: .02 }); cim.position.set(0, -.36, 0); sc.add(cim);
  const cati = new THREE.Mesh(new THREE.CylinderGeometry(.01, 5.4, 1.7, 4, 1, false, Math.PI / 4), M('#D9604A'));
  cati.scale.set(1.12, 1, .62); cati.position.set(0, UST + H + .55 + .85, -.1); cati.castShadow = true; sc.add(cati);
  const kat = (y0, ust) => {
    const g = new THREE.Group(); g.position.y = y0; sc.add(g);
    const zm = kutu(W, .3, D, R.parke, { r: .02 }); zm.position.set(0, -.15, 0); g.add(zm);
    for (let i = 1; i < 9; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(W, .004, .02), M('#B67E48')); l.position.set(0, .002, -D / 2 + i * .5); g.add(l); }
    const duvarMat = M(R.krem); const a = kutu(W, H, .25, null, { r: .02, mat: duvarMat }); a.position.set(0, H / 2, -D / 2); g.add(a);
    for (const sx of [-1, 1]) { const s = kutu(.25, H, D, '#E8DCC6', { r: .02 }); s.position.set(sx * W / 2, H / 2, 0); g.add(s); }
    const tav = kutu(W + .25, .5, D, '#B9AE9A', { r: .02 }); tav.position.set(0, H + .25, 0); g.add(tav);
    const sp = kutu(W, .18, .06, '#E9DCC6', { r: .02 }); sp.position.set(0, .09, -D / 2 + .15); g.add(sp);
    const kb = K.kombi(); kb.scale.setScalar(.62); kb.position.set(-3.1, 2.05, -D / 2 + .32); g.add(kb);
    g.add(K.boru([[-3.25, 1.45, -2.05], [-3.25, .3, -2.05], [1.9, .3, -2.05], [1.95, .35, -2.05], [1.95, .55, -2.05]], R.tur, .05));
    g.add(K.boru([[-2.95, 1.45, -2.15], [-2.95, .2, -2.15], [3.25, .2, -2.15], [3.3, .25, -2.15], [3.3, .55, -2.15]], R.mavi, .05));
    const pc = K.pencere(1.4, 1.6); pc.position.set(2.6, 2.15, -D / 2 + .15); g.add(pc);
    const pt = K.petek(7, { yuk: .9, ar: .2 }); pt.position.set(2.6, .82, -D / 2 + .3); g.add(pt);
    const dl = K.dalga(R.tur, 3, .35, .8); dl.position.set(2.6, 1.3, -D / 2 + .3); g.add(dl);
    const kn = K.kanepe(); kn.scale.setScalar(.8); kn.position.set(-.2, 0, -.9); g.add(kn);
    const bat = kutu(.9, .5, .7, '#E8A87C', { r: .12 }); bat.position.set(.5, .6, -.75); kn.add(bat); bat.position.set(.6, .72, .1);
    const pr = K.perde(1.75, 1, ust ? '#9B4D5A' : '#E6DDF0'); pr.position.set(2.6, 3.0, -D / 2 + .42); g.add(pr);
    const sx = kutu(.4, .5, .4, '#C47B4E', { r: .06 }); sx.position.set(1.0, .25, -1.5); g.add(sx);
    const yp = K.kure(.32, '#79B071'); yp.scale.set(1, 1.5, 1); yp.position.set(1.0, .85, -1.5); g.add(yp);
    const tr = K.termo(); tr.scale.setScalar(.5); tr.position.set(-.9, 2.15, -D / 2 + .2); g.add(tr);
    const tb = kutu(1, .75, .06, '#E4D5B8', { r: .03 }); tb.position.set(.6, 2.3, -D / 2 + .16); g.add(tb);
    const tbi = kutu(.85, .6, .02, '#8CC084', { r: .02 }); tbi.position.set(.6, 2.3, -D / 2 + .2); g.add(tbi);
    // taşınma kolileri
    const koli = new THREE.Group(); g.add(koli);
    for (const [x, z, s] of [[-1.6, .6, .8], [-.6, 1.1, .6]]) { const k = kutu(s, s * .7, s, '#C9A27E', { r: .03 }); k.position.set(x, s * .35, z); const bnt = kutu(s * .18, s * .72, s + .01, '#E4C9A0', { r: .01 }); k.add(bnt); koli.add(k); }
    // kar taneleri
    const kar = new THREE.Group(); g.add(kar);
    for (let i = 0; i < 9; i++) { const f = K.kar(R.mavi, .13); kar.add(f); }
    // rozetler
    const rk = K.rozet(R.yes, .22); rk.position.set(-2.55, 2.75, -D / 2 + .45); g.add(rk);
    const rp = K.rozet(R.yes, .22); rp.position.set(3.45, 1.45, -D / 2 + .45); g.add(rp);
    const tk = K.rozet(R.yes, .2); tk.position.set(-.55, 2.5, -D / 2 + .3); g.add(tk);
    // döngü (alt kat): petekten tavana, sola, aşağı, zeminden geri
    let dong = null;
    if (!ust) { const eg = new THREE.CatmullRomCurve3([[2.6, 1.5, -1.6], [2.6, 2.8, -1.2], [.5, 2.9, -.4], [-1.8, 2.6, .2], [-2.2, 1.2, .4], [-1.2, .35, .2], [1.2, .35, -.6], [2.4, .9, -1.4]].map(p => new THREE.Vector3(...p)), true);
      dong = K.akis(eg, R.tur, 18, .06); g.add(dong); }
    return { g, duvarMat, kb, pt, dl, kn, pr, koli, kar, rk, rp, tk, tr, dong, pc };
  };
  const A = kat(0, false), U = kat(UST, true);
  U.kn.userData.x0 = U.kn.position.x;
  // ısı kaçışı (üst kat): perdenin arkasında yükselen, camda maviye dönen dalgalar
  const kac = []; for (let i = 0; i < 4; i++) { const d = K.dalga(R.tur, 1, 0, .7); d.position.set(2.15 + i * .3, UST + 1.0, -D / 2 + .62); sc.add(d); kac.push(d); }
  // kapanış: büyük Termo
  const sonG = new THREE.Group(); sonG.position.set(40, 0, 0); sc.add(sonG);
  const zem = K.silindir(2.2, 2.2, .2, '#FFFFFF'); zem.position.y = -.1; sonG.add(zem);
  const bt = K.termo(); bt.scale.setScalar(1.6); bt.position.set(0, 1.3, 0); sonG.add(bt); bt.agiz(.9);
  const KAM = [[0, [0, 4.6, 17.5], [0, 3.5, 0]], [6.0, [0, 4.6, 17.5], [0, 3.5, 0]], [6.8, [1.1, 6.2, 7.4], [1.1, 5.05, -1.4]], [14.4, [1.1, 6.2, 7.4], [1.1, 5.05, -1.4]],
    [15.2, [.6, 2.5, 7.9], [.5, 1.35, -1]], [20.6, [.6, 2.5, 7.9], [.5, 1.35, -1]], [21.4, [0, 4.6, 17.5], [0, 3.5, 0]], [24, [0, 4.6, 17.5], [0, 3.5, 0]]];
  const tmp = new THREE.Vector3();
  return (t, E) => {
    if (t >= 24.0) { S.cam.position.set(40, 1.9, 7.2); S.cam.lookAt(40, 1.5, 0); }
    else K.kameraYolu(S.cam, KAM, t);
    bt.position.y = 1.3 + Math.sin(t * 5) * .08; bt.rotation.z = Math.sin(t * 6) * .07;
    [A, U].forEach((F, i) => {
      const k = zipla(seg(t, .4 + i * .18, 1.0 + i * .18));
      F.koli.position.y = (1 - k) * 4; F.koli.visible = t > .4 + i * .18 && t < 3.8;
      F.koli.children.forEach(c => c.scale.setScalar(Math.max(.001, 1 - seg(t, 3.3, 3.8))));
      K.goster(F.rk, zipla(seg(t, 1.9 + i * .1, 2.3 + i * .1)) * (1 - seg(t, 5.6, 6.0)));
      K.goster(F.rp, zipla(seg(t, 2.5 + i * .1, 2.9 + i * .1)) * (1 - seg(t, 5.6, 6.0)));
      F.kb.alev(1, t);
      const sp = seg(t, 2.4, 3.0); F.pt.sicak(sp);
      E.etiket('kat' + i, i ? 'ÜST KAT' : 'ALT KAT', R.lac, tmp.set(-1.9, F.g.position.y + 2.95, -2.0), seg(t, 1.3 + i * .2, 1.6 + i * .2) * (1 - seg(t, 6.0, 6.4)) + seg(t, 21.4, 21.8) * (1 - seg(t, 23.8, 24.0)), 20);
    });
    const sp = seg(t, 2.4, 3.0);
    A.dl.faz(t, sp);
    // üst kat: perde iner, kanepe kayar; düzeltmede geri
    const inis = ease(seg(t, 6.9, 7.9)) * (1 - ease(seg(t, 21.7, 22.5)));
    U.pr.boy(lerp(1.75, 2.95, inis)); A.pr.boy(1.75);
    const kay = ease(seg(t, 8.0, 9.0)) * (1 - ease(seg(t, 21.0, 21.8)));
    U.kn.position.x = lerp(-.2, 2.6, kay); U.kn.position.z = lerp(-.9, -1.25, kay);
    U.dl.faz(t, sp * (1 - seg(t, 6.9, 7.4) * (1 - seg(t, 22.0, 22.6))));
    const sog = seg(t, 3.4, 4.0) * (1 - seg(t, 22.0, 23.2));
    U.duvarMat.color.copy(renkKar(R.krem, '#D6E6F5', sog)).lerp(new THREE.Color('#FBE3CF'), seg(t, 22.2, 23.4));
    A.duvarMat.color.copy(renkKar(R.krem, '#FBE7D6', Math.max(seg(t, 3.4, 4.0) * .5, seg(t, 18.2, 19.4))));
    U.kar.visible = sog > .01;
    U.kar.children.forEach((f, i) => { f.position.set(-2.4 + (i * 0.61) % 4.6 + .15 * Math.sin(t * 1.3 + i), 2.8 - ((t * .45 + i * .29) % 2.5), -.6 + (i % 3) * .5); f.rotation.z = t * .8 + i; f.scale.setScalar(sog); });
    // ısı kaçışı ve etiket
    const kc = seg(t, 10.2, 10.6) * (1 - seg(t, 14.0, 14.4));
    kac.forEach((d, i) => { const f = ((t * .55 + i * .25) % 1); d.position.y = UST + 1.25 + f * 1.3; d.malzeme.color.copy(renkKar(R.tur, R.mavi, seg(f, .4, .9))); d.malzeme.emissive.copy(d.malzeme.color); d.faz(t, kc * Math.sin(f * Math.PI)); });
    E.etiket('hapis', 'ISI PERDENİN ARKASINDA', '#E30613', tmp.set(2.6, UST + 3.15, -1.6), zipla(seg(t, 11.0, 11.4)) * (1 - seg(t, 14.0, 14.4)), 22);
    // alt kat döngüsü
    const dg = seg(t, 18.2, 18.6) * (1 - seg(t, 20.8, 21.2));
    A.dong.visible = dg > .01; A.dong.faz(t, .22); A.dong.malzeme.opacity = dg;
    E.etiket('dongu', 'SICAK HAVA DOLAŞIYOR', R.yes, tmp.set(.2, 3.05, -.6), dg, 22);
    // Termo'lar
    const uMutlu = seg(t, 22.6, 23.2), tit = sog > .5 && Math.floor(t * 2) % 3 === 0 ? Math.sin(t * 70) * .03 : 0;
    U.tr.agiz(lerp(-.7, .9, uMutlu)); U.tr.ibre(lerp(-40, 10, uMutlu)); U.tr.position.x = -.9 + tit;
    const aMutlu = seg(t, 19.0, 19.5); A.tr.agiz(lerp(.3, .95, aMutlu)); A.tr.ibre(lerp(-10, 14, aMutlu));
    K.goster(A.tk, zipla(seg(t, 19.4, 19.8)) * (1 - seg(t, 23.6, 24.0))); K.goster(U.tk, 0);
  };
}
