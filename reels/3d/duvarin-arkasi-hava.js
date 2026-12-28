// Duvarın Arkası · Bölüm 3 (3D): Peteğin altı sıcak, üstü neden soğuk? — 2D zaman çizelgesiyle birebir.
// Petek "röntgen": camsı dilimler, içinde su seviyesi; üstte hava cebi ve Hava karakteri.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar, clamp } = K, sc = S.scene;
  // oda (kurumsal, 27.12): açık gri-mavi çıtalı duvar, beyaz süpürgelik, açık meşe zemin
  S.hemi.groundColor.set('#E4E9EF'); S.gunes.color.set('#FFFFFF');
  const duvar = kutu(30, 30, .3, '#E6ECF3', { r: .02, o: { roughness: .9 } }); duvar.position.set(-1, 12, -1.1); sc.add(duvar);
  for (let i = 0; i < 9; i++) { const c = kutu(.05, 30, .05, '#F6F9FC', { r: .01 }); c.position.set(-13 + i * 3, 12, -.94); sc.add(c); }
  const sup = kutu(30, .42, .12, '#FFFFFF', { r: .02 }); sup.position.set(-1, .2, -.9); sc.add(sup);
  const zemin = kutu(30, .2, 18, '#D9C6A8', { r: .02, o: { roughness: .7 } }); zemin.position.set(-1, -.1, 7.6); sc.add(zemin);
  for (let i = 0; i < 9; i++) { const c = kutu(30, .006, .025, '#C4AE8C', { r: .001 }); c.position.set(-1, .004, .4 + i * 1.1); sc.add(c); }
  // petek (8 dilim, x -2.8…2.8, y .6…4.6)
  const Y0 = .6, H = 4, N = 8, AR = .7, X = i => (i - (N - 1) / 2) * AR;
  const cam = M('#EAF2F8', { transparent: true, opacity: .28, roughness: .1, depthWrite: false });
  const suMat = M('#F08A4B', { roughness: .28, emissive: '#F97316', emissiveIntensity: .1 });
  const havaMat = M('#BFDCF5', { transparent: true, opacity: .6, roughness: .15 });
  const dilimler = [];
  for (let i = 0; i < N; i++) {
    const kab = kutu(.64, H, .5, null, { r: .03, mat: cam }); kab.position.set(X(i), Y0 + H / 2, 0); kab.castShadow = false; sc.add(kab);
    const su = kutu(.62, 1, .36, null, { r: .035, mat: suMat }); sc.add(su);
    const hv = kutu(.62, 1, .36, null, { r: .035, mat: havaMat }); hv.castShadow = false; sc.add(hv);
    dilimler.push({ su, hv, x: X(i) });
  }
  const kolMat = M('#FAFBFC', { roughness: .32 }), gri = M('#AEB8C2', { roughness: .6 }), GW = N * AR + .3;
  // kurumsal görünüm: beyaz panel petek gövdesi, üstte ızgara, önü kesit camı
  const arka = kutu(GW, H + .5, .08, null, { r: .03, mat: M('#EEF2F5', { roughness: .5 }) }); arka.position.set(0, Y0 + H / 2, -.34); sc.add(arka);
  for (const s of [-1, 1]) { const y = kutu(.12, H + .56, .72, null, { r: .04, mat: kolMat }); y.position.set(s * GW / 2, Y0 + H / 2, 0); sc.add(y); }
  const ust = kutu(GW + .1, .12, .78, null, { r: .04, mat: kolMat }); ust.position.set(0, Y0 + H + .3, 0); sc.add(ust);
  for (let i = 0; i < 46; i++) { const c = kutu(.05, .02, .5, null, { r: .006, mat: gri }); c.position.set(-GW / 2 + .2 + (GW - .4) * i / 45, Y0 + H + .365, 0); sc.add(c); }
  for (const y of [Y0, Y0 + H]) { const k = kutu(GW, .3, .6, null, { r: .06, mat: kolMat }); k.position.set(0, y, 0); sc.add(k); }
  // kabarcıklar (hava cebinde)
  const kab = new THREE.Group(); sc.add(kab);
  for (let i = 0; i < 14; i++) kab.add(K.kure(.05 + (i % 4) * .025, '#FFFFFF', { o: { transparent: true, opacity: .9 } }));
  // akış çizgileri (yükselen sıcak su)
  const akislar = dilimler.map(d => { const e = new THREE.LineCurve3(new THREE.Vector3(d.x, Y0 + .1, .3), new THREE.Vector3(d.x, Y0 + H - .1, .3)); const a = K.akis(e, '#FFE2D2', 4, .03); sc.add(a); return a; });
  // hava alma vanası + anahtar (sağ üst uç)
  const vana = new THREE.Group(); vana.position.set(N * AR / 2 + .25, Y0 + H, 0); sc.add(vana);
  const vg = K.silindir(.13, .13, .35, '#B8C2CC', { o: { metalness: .5, roughness: .3 } }); vg.rotation.z = Math.PI / 2; vg.position.x = .1; vana.add(vg);
  const vk = new THREE.Group(); vk.position.x = .3; vana.add(vk);
  const vkol = kutu(.06, .3, .08, '#475569', { r: .02 }); vk.add(vkol);
  const anahtar = new THREE.Group(); anahtar.position.set(.55, 0, .05); vana.add(anahtar);
  const ak1 = kutu(.12, .12, .12, '#94A3B8', { r: .03, o: { metalness: .6, roughness: .3 } }); anahtar.add(ak1);
  const ak2 = kutu(.08, .55, .06, '#94A3B8', { r: .03, o: { metalness: .6, roughness: .3 } }); ak2.position.y = -.3; anahtar.add(ak2);
  const damlacik = K.damla(R.mavi, .18); damlacik.children.slice(1).forEach(o => o.visible = false); sc.add(damlacik);
  // kombi + boru + manometre (sol)
  const kb = K.kombiKurumsal({ baca: false }); kb.scale.setScalar(1.5); kb.position.set(-3.75, 6.75, -.45); sc.add(kb);
  const bor1 = K.boru([[-4.4, 5.2, -.6], [-4.4, Y0, -.6], [-3.0, Y0, -.3], [-2.9, Y0, 0]], '#D08A58', .075); sc.add(bor1);
  const bor2 = K.boru([[-3.7, 5.2, -.6], [-3.7, Y0 + H, -.6], [-3.0, Y0 + H, -.3], [-2.9, Y0 + H, 0]], '#D08A58', .075); sc.add(bor2);
  const mano = new THREE.Group(); mano.position.set(-4.15, 3.0, .15); sc.add(mano);
  const cr = K.silindir(.56, .56, .09, '#C6CFD7', { o: { metalness: .35, roughness: .25 } }); cr.rotation.x = Math.PI / 2; cr.position.z = -.01; mano.add(cr);
  const md = K.silindir(.5, .5, .1, '#FFFFFF'); md.rotation.x = Math.PI / 2; mano.add(md);
  const yay = (a0, a1, c) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.4, .03, 8, 40, a1 - a0), M(c)); m.rotation.z = a0; m.position.z = .06; mano.add(m); };
  yay(Math.PI * .55, Math.PI * 1.0, '#E30613'); yay(-.1, Math.PI * .55, R.yes);
  const ibre = new THREE.Group(); const ib = kutu(.05, .36, .04, R.koyu, { r: .02 }); ib.position.y = .16; ibre.add(ib); ibre.position.z = .09; mano.add(ibre);
  // karakterler
  const hava = K.hava(); hava.scale.setScalar(.55); hava.children.slice(2).forEach(o => o.visible = false); hava.children[0].material.color.set('#A9D0F2'); hava.children[0].material.opacity = .82; sc.add(hava);
  for (const [x, y, z, q] of [[-.85, .25, .1, .24], [.86, -.1, .1, .2], [.6, .62, 0, .15], [-.55, -.62, .1, .16]]) { const m = K.kure(q, '#C4E0F7', { o: { transparent: true, opacity: .85, roughness: .12 } }); m.position.set(x, y, z); hava.add(m); }
  const dm = K.damla(R.kir, .6); const yuzsuz = g => { g.children.slice(1).forEach(o => o.visible = false); const p = K.kure(.07, '#FFFFFF', { o: { transparent: true, opacity: .75, roughness: .1 } }); p.scale.set(.6, 1.5, .4); p.position.set(-.26, .02, .5); g.add(p); return g; };
  yuzsuz(dm); dm.renk('#F97316'); sc.add(dm);
  const karT = K.kar(R.mavi, .3); karT.position.set(3.8, 3.8, .3); sc.add(karT);
  const dlg = K.dalga(R.tur, 3, .35, .8); dlg.position.set(0, Y0 + H + .35, .2); sc.add(dlg);
  // kapanış: lacivert sahne, büyük turuncu Damla
  const XS = 60;
  const sonDuvar = kutu(30, 40, .3, R.lac, { r: .02, o: { roughness: .8 } }); sonDuvar.position.set(XS, 3, -2); sc.add(sonDuvar);
  const sonZ = kutu(30, .2, 18, '#0D3A80', { r: .02 }); sonZ.position.set(XS, -.1, 6.5); sc.add(sonZ);
  const sonD = K.petek(12, { yuk: 2.0, ar: .3 }); sonD.position.set(XS + .5, 1.62, 0); sonD.rotation.y = -.16; sonD.sicak(.35); sc.add(sonD);
  const sonDal = K.dalga(R.tur, 4, .5, .7); sonDal.visible = false;
  // 2D dünya px → 3D
  const px = x => (x - 545) / 690 * N * AR, py = y => Y0 + (1260 - y) / 570 * H;
  const SABIT = [[0, -.7, 2.7, 16.2], [4.8, -.7, 2.7, 16.2], [5.4, .1, 3.3, 11.2], [9.9, .1, 3.3, 11.2], [10.6, -1.7, 4.4, 14.6],
    [12.6, -1.7, 4.4, 14.6], [13.3, 2.0, 3.8, 9.8], [17.4, 2.0, 3.8, 9.8], [18.0, -2.4, 4.5, 14.2], [20.9, -2.4, 4.5, 14.2], [21.5, -.7, 2.7, 16.2], [26, -.7, 2.7, 16.2]];
  const v = new THREE.Vector3(), OE = { css: { fontFamily: "'Outfit', sans-serif", fontWeight: 800, letterSpacing: '0', borderRadius: '16px', padding: '8px 22px 11px' } };
  return (t, E) => {
    if (t >= 21.9) {
      sc.background.set(R.lac);
      S.cam.position.set(XS, 2.9, 10.4); S.cam.lookAt(XS, 2.75, 0); S.cam.updateMatrixWorld();
      sonDal.faz(t, 1); sonD.rotation.y = -.16 + Math.sin(t * 1.2) * .03;
      E.etiket('son1', 'Emin değilseniz', 'transparent', { x: 496, y: 205 }, 1, 76, { font: 'o9', css: { padding: '0', boxShadow: 'none' } });
      E.etiket('son2', 'servise bırakın.', 'transparent', { x: 496, y: 288 }, 1, 76, { font: 'o9', yazi: R.tur, css: { padding: '0', boxShadow: 'none' } });
      return;
    }
    sc.background.set('#E6ECF3');
    // kamera
    for (let i = 1; i < SABIT.length; i++) if (t <= SABIT[i][0]) {
      const a = SABIT[i - 1], b = SABIT[i], k = ease(seg(t, a[0], b[0]));
      const x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k), d = lerp(a[3], b[3], k);
      S.cam.position.set(x, y + .4, d); S.cam.lookAt(x, y, 0); break;
    }
    S.cam.updateMatrixWorld();
    // su seviyesi ve soğuma
    const dol = ease(seg(t, 15.5, 16.9)), sinir = lerp(860, 690, dol), sv = py(sinir);
    const sogu = seg(t, 11.0, 12.6) * (1 - seg(t, 19.6, 20.8));
    suMat.color.copy(renkKar('#FF8533', '#DCE5EE', sogu * .9)); suMat.emissiveIntensity = .3 * (1 - sogu);
    for (const d of dilimler) {
      const hs = sv - Y0 - .08; d.su.scale.y = Math.max(.01, hs); d.su.position.set(d.x, Y0 + .04 + hs / 2, 0);
      const hh = Y0 + H - .08 - sv; d.hv.visible = hh > .05; d.hv.scale.y = Math.max(.01, hh); d.hv.position.set(d.x, sv + hh / 2, 0);
    }
    kab.children.forEach((b, i) => { const x = X(i % N) + ((i * 37) % 10 - 5) * .03, y = py(720 + ((i * 37) % 120)) + .05 * Math.sin(t * 2 + i);
      b.position.set(x, Math.min(y, Y0 + H - .1), .1 + (i % 3) * .06); b.visible = y > sv + .1; });
    akislar.forEach(a => { a.faz(t, .6); a.malzeme.opacity = (1 - sogu) * .9; a.children.forEach(m => m.visible = m.position.y < sv - .05); });
    // kanca (0–2.7)
    const kk = 1 - seg(t, 2.6, 3.0);
    E.etiket('ust', 'Üstü soğuk', '#0A2F6B', v.set(0, Y0 + H - .45, .5), ease(seg(t, .2, .55)) * kk, 40, OE);
    E.etiket('alt', 'Altı sıcak', R.tur, v.set(0, Y0 + .7, .5), ease(seg(t, .7, 1.05)) * kk, 40, OE);
    dlg.faz(t, 1 - sogu); karT.visible = false; karT.rotation.z = t * .7; karT.scale.setScalar(Math.max(.001, 1 - dol));
    // Damla
    let dx = px(230), dy = py(1300), dv = 0;
    if (t >= 2.8 && t < 10.4) {
      dv = seg(t, 2.8, 3.1) * (1 - seg(t, 10.0, 10.4));
      const a = ease(seg(t, 3.0, 4.3)), b = ease(seg(t, 4.3, 5.5));
      let y = lerp(1300, 1218, Math.min(1, a * 2)); y = lerp(y, 900, b);
      const sek = seg(t, 5.5, 6.4); y += sek * 60 - Math.abs(Math.sin(sek * Math.PI * 2)) * 30; y += Math.sin(t * 6) * 4 * seg(t, 6.4, 7);
      dx = px(lerp(230, 560, a)); dy = py(y);
    } else if (t >= 16.2 && t < 21.4) {
      dv = seg(t, 16.2, 16.6) * (1 - seg(t, 21.0, 21.4));
      const a = ease(seg(t, 16.3, 17.4)); dx = px(lerp(400, 640, a)); dy = py(lerp(1100, 760, a) + Math.sin(t * 5) * 6);
    }
    dm.visible = dv > .01; dm.position.set(dx, dy, .45); dm.scale.setScalar(Math.max(.001, dv * .6));
    const uzgun = seg(t, 5.6, 6.0) * (1 - seg(t, 16.3, 16.5)); dm.agiz(lerp(.8, -.6, uzgun));
    // Hava
    const hg = zipla(seg(t, 4.9, 5.35)), cik = ease(seg(t, 15.4, 16.4));
    hava.visible = hg > .001 && t < 16.45;
    hava.position.set(px(lerp(560, 930, cik)), py(lerp(780, 724, cik)) + Math.sin(t * 3) * .05 * (1 - cik), .45);
    hava.scale.setScalar(Math.max(.001, hg * lerp(.55, .14, cik))); hava.rotation.z = Math.sin(t * 1.5) * .06;
    const sasir = seg(t, 14.0, 14.4); hava.kas(sasir); hava.agiz(sasir > .5 ? -.9 : -.5);
    E.etiket('cep', 'Hava cebi', '#3C8BD9', v.set(px(300), Y0 + H - .35, .5), seg(t, 7.3, 7.6) * (1 - seg(t, 10.0, 10.3)), 34, OE);
    // kombi
    const kap = seg(t, 10.6, 11.0) * (1 - seg(t, 19.3, 19.6)); kb.alev(1 - kap, t); kb.led(kap < .5);
    E.etiket('kapali', 'Kapalı', '#0A2F6B', v.set(-1.35, 6.75, 0), kap * (1 - seg(t, 12.6, 13.0)), 44, OE);
    // vana + anahtar
    const ag = seg(t, 13.1, 13.4) * (1 - seg(t, 17.5, 17.8)), don = ease(seg(t, 13.6, 14.2)) * (1 - ease(seg(t, 16.9, 17.3)));
    anahtar.visible = ag > .01; anahtar.scale.setScalar(Math.max(.001, ag)); anahtar.rotation.x = don * Math.PI / 2; vk.rotation.x = don * Math.PI / 2;
    E.etiket('pis', 'Hava çıkıyor', '#3C8BD9', v.set(N * AR / 2 + .8, Y0 + H + .55, 0), seg(t, 14.4, 14.6) * (1 - seg(t, 16.3, 16.5)) , 34, OE);
    const dmk = seg(t, 16.5, 16.7) * (1 - seg(t, 17.3, 17.5));
    damlacik.visible = dmk > .01; damlacik.position.set(N * AR / 2 + .45, Y0 + H - .3 - seg(t, 16.6, 17.4) * .4, .1);
    // manometre
    const mg = zipla(seg(t, 17.9, 18.3)) * (1 - seg(t, 21.2, 21.5)); K.goster(mano, mg * 1.3);
    const ibD = lerp(-120, 0, ease(seg(t, 19.0, 20.0))) + Math.sin(t * 9) * 3 * (1 - seg(t, 19, 20)); ibre.rotation.z = -ibD * Math.PI / 180;
    E.etiket('tik', '✓', R.yes, v.set(-3.45, 3.55, .3), zipla(seg(t, 20.0, 20.35)) * (1 - seg(t, 21.2, 21.5)), 34);
  };
}
