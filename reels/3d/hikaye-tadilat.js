// Hikâye · Bölüm 3 (3D): Boya bitti, şimdi duvar kırılıyor! — iki katlı kesit, 2D zaman çizelgesiyle birebir.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp } = K, sc = S.scene;
  const W = 8.2, D = 4.0, H = 2.6, UST = 3.0;
  const cimen = kutu(30, .2, 14, '#BFD8A8', { r: .02 }); cimen.position.set(0, -.25, 0); sc.add(cimen);
  const cati = kutu(W + .7, .28, D + .1, '#E07A5F', { r: .04 }); cati.position.set(0, UST + H + .14, 0); sc.add(cati);
  // boru çizimi: TubeGeometry'yi uzunluk boyunca açar
  const borular = (pts, c) => { const b = K.boru(pts, c, .075); b.geometry.setDrawRange(0, 0); sc.add(b); return k => b.geometry.setDrawRange(0, Math.floor(b.geometry.index.count * k / 6) * 6); };
  function kat(y0) {
    const o = {};
    const zem = kutu(W + .4, .3, D, '#B9B2A7', { r: .03 }); zem.position.set(0, y0 - .15, 0); sc.add(zem);
    const arka = kutu(W, H, .25, '#D6D0C6', { r: .02 }); arka.position.set(0, y0 + H / 2, -D / 2 + .12); sc.add(arka);
    for (const sx of [-1, 1]) { const y = kutu(.25, H, D * .45, '#CFC8BD', { r: .02 }); y.position.set(sx * (W / 2 + .07), y0 + H / 2, -D / 2 + D * .225); sc.add(y); }
    // boya (soldan sağa) ve parke
    o.boya = kutu(W - .1, H - .1, .04, '#F6C7A6', { r: .01 }); o.boya.position.set(0, y0 + H / 2, -D / 2 + .27); sc.add(o.boya);
    o.boyaK = k => { o.boya.visible = k > .002; o.boya.scale.x = Math.max(.001, k); o.boya.position.x = -W / 2 + .05 + (W - .1) * k / 2; };
    o.parke = kutu(W - .1, .06, D - .3, R.parke, { r: .01 }); o.parke.position.set(0, y0 + .03, .05); sc.add(o.parke);
    o.parkeK = k => { o.parke.visible = k > .002; o.parke.scale.x = Math.max(.001, k); o.parke.position.x = -W / 2 + .05 + (W - .1) * k / 2; };
    for (let i = 1; i < 12; i++) { const c = kutu(.02, .005, D - .3, '#A8754A', { r: 0 }); c.position.set(-W / 2 + i * W / 12, .035, 0); o.parke.add(c); c.position.y = .03; }
    const isik = new THREE.PointLight('#FFF3E2', 6, 9, 1.6); isik.position.set(0, y0 + 2.2, 1.2); sc.add(isik);
    o.termo = K.termo(); o.termo.scale.setScalar(.55); o.termo.position.set(.4, y0 + 1.55, -D / 2 + .36); sc.add(o.termo);
    o.kombi = K.kombi(); o.kombi.scale.setScalar(.62); o.kombi.position.set(-2.95, y0 + 1.75, -D / 2 + .5); sc.add(o.kombi);
    o.petek = K.petek(7, { yuk: .9, ar: .2 }); o.petek.position.set(2.65, y0 + .7, -D / 2 + .42); o.petek.sicak(.8); sc.add(o.petek);
    // tesisat: duvardan inen ve zeminde ilerleyen borular
    o.b1 = borular([[-3.1, y0 + 1.2, -D / 2 + .55], [-3.1, y0 + .12, -D / 2 + .55], [-2.5, y0 + .1, -D / 2 + .75], [2.3, y0 + .1, -D / 2 + .75], [2.65, y0 + .3, -D / 2 + .55]], R.kir);
    o.b2 = borular([[-2.8, y0 + 1.2, -D / 2 + .5], [-2.8, y0 + .12, -D / 2 + .5], [-2.3, y0 + .1, -D / 2 + .95], [2.2, y0 + .1, -D / 2 + .95], [2.95, y0 + .3, -D / 2 + .55]], R.mavi);
    return o;
  }
  const U = kat(UST), A = kat(0);
  // üst kat: kırık (duvarda dikey, zeminde yatay kanal), moloz, toz, yama lekeleri
  const kD = kutu(.28, H - .25, .05, '#6B6257', { r: .02 }); kD.position.set(-2.95, UST + (H - .25) / 2 + .02, -D / 2 + .31); sc.add(kD);
  const kY = kutu(6.6, .04, .3, '#6B6257', { r: .01 }); kY.position.set(0, UST + .07, -D / 2 + .85); sc.add(kY);
  const moloz = []; for (let i = 0; i < 12; i++) { const m = kutu(.09 + (i % 3) * .04, .07, .08, ['#A39B8F', '#8E867B', '#C9C1B5'][i % 3], { r: .02 }); sc.add(m); moloz.push(m); }
  const tozMat = M('#C9C1B5', { transparent: true, opacity: .4, roughness: 1, depthWrite: false });
  const toz = []; for (let i = 0; i < 9; i++) { const z = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 12), tozMat.clone()); sc.add(z); toz.push(z); }
  const lekeMat = M('#9C9488', { transparent: true, opacity: 0, roughness: .9 });
  const lekeler = [[-2.95, UST + 1.2, -D / 2 + .32, .5, 2.3, .03], [0, UST + .08, -D / 2 + .85, 6.7, .03, .42], [1.6, UST + 1.7, -D / 2 + .32, .7, .5, .03]].map(([x, y, z, w, h, d]) => { const l = kutu(w, h, d, null, { r: .01, mat: lekeMat }); l.position.set(x, y, z); sc.add(l); return l; });
  // kapanış: büyük Termo
  const XS = 60;
  const sz = K.silindir(5, 5, .2, '#FFFFFF'); sz.position.set(XS, -.1, 0); sc.add(sz);
  const sd = kutu(14, 10, .3, '#F8FAFC', { r: .02 }); sd.position.set(XS, 3, -2.2); sc.add(sd);
  const st = K.termo(); st.scale.setScalar(2.3); st.position.set(XS, 1.5, 0); st.ibre(10); st.agiz(.9); sc.add(st);
  const KAM = [[0, 0, 2.95, 17.2], [6.9, 0, 2.95, 17.2], [7.6, -.15, 4.3, 11.6], [13.4, -.15, 4.3, 11.6], [14.1, -.15, 1.3, 11.6], [21.0, -.15, 1.3, 11.6], [21.6, 0, 2.95, 17.2], [30, 0, 2.95, 17.2]];
  const v = new THREE.Vector3();
  const cip = (k, ad, x, y, op) => E_.etiket(k, '✓ ' + ad, R.yes, v.set(x, y, -D / 2 + .5), op, 22);
  let E_;
  return (t, E) => {
    E_ = E;
    if (t >= 24.6) {
      S.cam.position.set(XS, 2.0, 8.6); S.cam.lookAt(XS, 1.65, 0); S.cam.updateMatrixWorld();
      st.position.y = 1.55 + Math.sin(t * 5) * .09; st.rotation.z = Math.sin(t * 6) * .06; return;
    }
    for (let i = 1; i < KAM.length; i++) if (t <= KAM[i][0]) {
      const a = KAM[i - 1], b = KAM[i], k = ease(seg(t, a[0], b[0]));
      const x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), d = lerp(a[3], b[3], k);
      S.cam.position.set(x, y + d * .07, d); S.cam.lookAt(x, y, 0); break;
    }
    S.cam.updateMatrixWorld();
    // üst kat: boya, parke
    U.boyaK(ease(seg(t, 3.2, 4.4))); U.parkeK(ease(seg(t, 4.6, 5.8)));
    const cu0 = zipla(seg(t, 4.4, 4.75)) * (1 - seg(t, 7.2, 7.5)), cu1 = zipla(seg(t, 5.8, 6.15)) * (1 - seg(t, 7.2, 7.5));
    cip('cu0', 'BOYA', .9, UST + 2.25, cu0); cip('cu1', 'PARKE', 2.6, UST + 2.25, cu1);
    // kırılma
    const kd = seg(t, 7.4, 8.2), ky = seg(t, 8.2, 9.4);
    kD.visible = kd > 0; kD.scale.y = Math.max(.001, kd); kD.position.y = UST + H - .12 - (H - .25) * kd / 2;
    kY.visible = ky > 0; kY.scale.x = Math.max(.001, ky); kY.position.x = -3.3 + 6.6 * ky / 2;
    const uc = ky > 0 ? [-3.3 + 6.6 * ky, UST + .1] : [-2.95, UST + H - .12 - (H - .25) * kd];
    moloz.forEach((m, i) => { const f = (t * 1.6 + i * .137) % 1, ak = t > 7.4 && t < 9.6;
      const vx = (i % 2 ? 1 : -1) * (.3 + (i * 23 % 90) / 120), vy = 1.0 + (i * 37 % 140) / 110;
      m.visible = ak && f < .95; m.position.set(uc[0] + vx * f, uc[1] + vy * f - 2.2 * f * f, -D / 2 + .7 + (i % 4) * .15); m.rotation.set(f * 6 + i, f * 4, i); });
    const tz = seg(t, 7.6, 8.0) * (1 - seg(t, 13.0, 13.6));
    toz.forEach((z, i) => { const f = (t * .35 + i * .1) % 1; z.visible = tz > .01; z.position.set(-3.4 + (i * .89) % 6.8 + .3 * Math.sin(t + i), UST + .3 + f * 2.0, -D / 2 + 1 + (i % 3) * .5);
      z.scale.setScalar(.4 + f * .9); z.material.opacity = tz * (1 - f) * .45; });
    // borular, kombi, petek
    U.b1(ease(seg(t, 9.4, 10.4))); U.b2(ease(seg(t, 9.5, 10.5)));
    K.goster(U.kombi, zipla(seg(t, 9.8, 10.2)) * .62); K.goster(U.petek, zipla(seg(t, 10.2, 10.6)));
    lekeMat.opacity = seg(t, 10.9, 12.0) * .95; lekeler.forEach(l => l.visible = t > 10.9);
    // üst Termo: mutlu → şaşkın → üzgün
    const sok = seg(t, 7.5, 7.8), uz = seg(t, 10.9, 11.3);
    U.termo.agiz(sok > .5 && uz < .5 ? -1 : lerp(.6, -.7, uz)); U.termo.position.x = .4 + (t > 7.5 && t < 9.5 ? Math.sin(t * 50) * .03 : 0);
    E.etiket('sok', '!', '#E30613', v.set(.4, UST + 2.25, -D / 2 + .4), zipla(seg(t, 7.5, 7.8)) * (1 - seg(t, 9.4, 9.7)), 40);
    // alt kat: önce tesisat, sonra boya ve parke
    A.b1(ease(seg(t, 14.0, 15.2))); A.b2(ease(seg(t, 14.1, 15.3)));
    K.goster(A.kombi, zipla(seg(t, 15.3, 15.7)) * .62); K.goster(A.petek, zipla(seg(t, 15.9, 16.3)));
    A.boyaK(ease(seg(t, 17.9, 19.0))); A.parkeK(ease(seg(t, 19.1, 20.1)));
    cip('ca0', 'BOYA', .9, 2.25, zipla(seg(t, 19.0, 19.35))); cip('ca1', 'PARKE', 2.6, 2.25, zipla(seg(t, 20.1, 20.45)));
    A.termo.agiz(lerp(.4, 1, seg(t, 20.2, 20.6)));
    // sıra kartı
    const sk = seg(t, 21.5, 21.8) * (1 - seg(t, 24.4, 24.7));
    E.etiket('siraZ', '', 'rgba(15, 23, 42, .45)', { x: 0, y: 500 }, sk, 10, { sol: true, css: { width: '992px', height: '1000px', padding: '0', borderRadius: '0', boxShadow: 'none' } });
    ['1 · Tesisat', '2 · Sıva, boya', '3 · Parke'].forEach((m, i) => { const k = zipla(seg(t, 21.8 + i * .55, 22.2 + i * .55));
      E.etiket('sira' + i, m, '#FFFFFF', { x: 496, y: 342 + i * 150 }, k > 0 ? sk : 0, 50, { yazi: [R.yes, R.tur, R.lac][i], font: 'n9', kose: 30, dolgu: '24px 48px', olcek: Math.max(.001, k) }); });
  };
}
