// Teknik · Bölüm 3 (3D): Bu vana odayı nasıl hissediyor? (termostatik vana) — 2D zaman çizelgesiyle birebir.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene;
  const odaKur = (x0, duvarRenk = R.krem) => {
    const d = kutu(18, 30, .3, duvarRenk, { r: .02 }); d.position.set(x0, 12, -1.4); sc.add(d);
    const z = kutu(18, .2, 18, R.parke, { r: .02 }); z.position.set(x0, -.1, 7.4); sc.add(z);
    const s = kutu(12, .22, .1, '#E2D6C2', { r: .02 }); s.position.set(x0, .11, -1.2); sc.add(s); return d;
  };
  const petekVana = (x0) => {
    const p = K.petek(9, { yuk: 1.5, ar: .24 }); p.position.set(x0 + .6, 1.05, -.9); p.sicak(.85); sc.add(p);
    const b = K.boru([[x0 - 1.6, .25, -.95], [x0 - 1.0, .25, -.8], [x0 - 1.0, 1.55, -.8], [x0 - .5, 1.6, -.9]], R.kir, .07); sc.add(b);
    const v = K.vanaBas(); v.scale.setScalar(.42); v.position.set(x0 - 1.0, 1.95, -.72); sc.add(v);
    return { p, v };
  };
  // --- S1: oda, petek, vana başlığı, algılama halkaları ---
  odaKur(0);
  const A = petekVana(0);
  const pen = K.pencere(1.4, 1.6); pen.position.set(2.6, 3.4, -1.22); sc.add(pen);
  const halkaMat = M(R.mavi, { emissive: R.mavi, emissiveIntensity: .4, transparent: true, opacity: .6, side: THREE.DoubleSide });
  const halkalar = [0, 1, 2].map(() => { const h = new THREE.Mesh(new THREE.TorusGeometry(1, .025, 8, 64), halkaMat.clone()); h.position.copy(A.v.position); sc.add(h); return h; });
  // --- S2: vananın kesiti ---
  const X2 = 40;
  { const z = K.silindir(18, 18, .2, '#E9EEF3', { seg: 96 }); z.position.set(X2, -.1, 0); sc.add(z); }
  const cam = M('#E8F1F8', { transparent: true, opacity: .25, roughness: .1, depthWrite: false });
  const govde = K.silindir(.95, .95, 2.4, null, { mat: cam }); govde.position.set(X2 - 1.6, 3.0, 0); govde.castShadow = false; sc.add(govde);
  const kapak = K.silindir(.98, .98, .12, '#F8FAFC'); kapak.position.set(X2 - 1.6, 4.25, 0); sc.add(kapak);
  const dolgu = K.kure(.62, R.sari, { o: { roughness: .35 } }); dolgu.position.set(X2 - 1.6, 3.55, 0); sc.add(dolgu);
  const mil = K.silindir(.07, .07, 1, '#64748B', { o: { metalness: .5, roughness: .3 } }); mil.position.set(X2 - 1.6, 2, 0); sc.add(mil);
  const tikac = K.silindir(.34, .34, .16, R.koyu); tikac.position.set(X2 - 1.6, 1.55, 0); sc.add(tikac);
  const govdeAlt = K.silindir(.5, .5, 1.3, null, { mat: cam }); govdeAlt.position.set(X2 - 1.6, 1.2, 0); govdeAlt.castShadow = false; sc.add(govdeAlt);
  const yuva = new THREE.Mesh(new THREE.TorusGeometry(.34, .06, 10, 32), M('#94A3B8', { metalness: .4 })); yuva.rotation.x = Math.PI / 2; yuva.position.set(X2 - 1.6, 1.05, 0); sc.add(yuva);
  const boruMat = M(R.kir, { transparent: true, opacity: .45, roughness: .3, depthWrite: false });
  const ana = new THREE.CatmullRomCurve3([[-4.2, .6], [-2.0, .6], [-1.6, .95], [-1.2, .6], [1.4, .6], [1.75, .9]].map(([x, y]) => new THREE.Vector3(X2 + x, y, 0)));
  const anaB = new THREE.Mesh(new THREE.TubeGeometry(ana, 80, .2, 16), boruMat); sc.add(anaB);
  const akis = K.akis(ana, '#FFE2D2', 9, .07); sc.add(akis);
  const p2 = K.petek(7, { yuk: 1.6, ar: .26 }); p2.position.set(X2 + 2.45, 1.3, -.3); sc.add(p2);
  const oteki = new THREE.CatmullRomCurve3([[-4.2, .6], [-3.4, .6], [-3.0, 1.4], [-3.0, 4.6], [-2.6, 5.2]].map(([x, y]) => new THREE.Vector3(X2 + x, y, -.6)));
  const otB = new THREE.Mesh(new THREE.TubeGeometry(oteki, 60, .14, 12), M(R.kir, { transparent: true, opacity: .5, depthWrite: false })); sc.add(otB);
  const otA = K.akis(oteki, '#FFFFFF', 7, .06); sc.add(otA); akis.faz(0); otA.faz(0);
  const gunes = K.kure(.45, R.sari, { o: { emissive: R.sari, emissiveIntensity: .9 } }); gunes.position.set(X2 + 2.7, 4.9, -.8); sc.add(gunes);
  const kar2 = K.kar(R.mavi, .35); kar2.position.set(X2 + 1.7, 4.8, -.6); sc.add(kar2);
  const itme = [0, 1].map(i => { const o = new THREE.Mesh(new THREE.ConeGeometry(.14, .32, 14), M('#E30613')); o.rotation.z = Math.PI; o.position.set(X2 - 1.6 + (i ? .38 : -.38), 2.35, .2); sc.add(o); return o; });
  // --- S3: perde başlığın önüne iner ---
  const X3 = 80;
  odaKur(X3);
  const C = petekVana(X3);
  const perde = K.perde(2.6, 3.2, '#9B4D5A'); perde.position.set(X3 - .4, 3.55, -.35); sc.add(perde);
  const ray = kutu(3.2, .08, .08, '#5A4630', { r: .02 }); ray.position.set(X3 - .4, 3.6, -.4); sc.add(ray);
  const hapis = K.dalga(R.tur, 3, .3, .8); hapis.position.set(X3 - 1.0, 2.2, -.6); sc.add(hapis);
  // --- kapanış ---
  const X4 = 120;
  { const z = K.silindir(18, 18, .2, '#FFFFFF'); z.position.set(X4, -.1, 0); sc.add(z); }
  const sd = kutu(34, 40, .3, '#E3EDF6', { r: .02 }); sd.position.set(X4, 3, -2.2); sc.add(sd);
  const sb = K.vanaBas(); sb.scale.setScalar(1.45); sb.position.set(X4, 1.7, 0); sc.add(sb);
  const v = new THREE.Vector3();
  return (t, E) => {
    sc.background.set('#EEF2F6');
    if (t < 4.6) {
      const z = ease(seg(t, 0, 4.6));
      S.cam.position.set(lerp(-.2, -.6, z), 2.6, lerp(7.2, 6.2, z)); S.cam.lookAt(-.4, 1.8, -.7); S.cam.updateMatrixWorld();
      A.v.rotation.z = Math.sin(t * 3) * .05; A.v.scale.setScalar(.42 * (1 + .04 * Math.sin(t * 6)));
      halkalar.forEach((h, i) => { const f = (t * .8 + i / 3) % 1; h.scale.setScalar(.3 + f * 2.0); h.material.opacity = (1 - f) * .7 * seg(t, .2, .5); h.lookAt(S.cam.position); });
      const ve = zipla(seg(t, 3.1, 3.5));
      E.etiket('ve', 'TERMOSTATİK VANA', R.lac, v.set(-1.0, 2.75, -.7), ve, 30, { olcek: Math.max(.001, ve) });
    } else if (t < 18.0) {
      S.cam.position.set(X2 - .3, 3.1, 13.2); S.cam.lookAt(X2 - .3, 2.65, 0); S.cam.updateMatrixWorld();
      const sicak = ease(seg(t, 7.6, 9.0)) * (1 - ease(seg(t, 15.1, 16.4)));
      const p = ease(seg(t, 8.4, 10.6)) * (1 - ease(seg(t, 15.6, 17.4)));
      sc.background.copy(renkKar('#DCEBFA', '#FDE2C8', sicak));
      K.goster(gunes, .6 + .4 * sicak); gunes.visible = sicak > .02; gunes.rotation.z = t;
      kar2.visible = sicak < .98; kar2.rotation.z = t * .7; kar2.scale.setScalar(Math.max(.001, 1 - sicak));
      const sy = 1 + .29 * p + .03 * Math.sin(t * 3) * seg(t, 4.7, 5);
      dolgu.scale.set(1 + .19 * p, sy, 1 + .19 * p); dolgu.material.color.copy(renkKar(R.sari, R.tur, p));
      const ust = 3.55 - .62 * sy, tY = 1.55 - .45 * p;
      tikac.position.set(X2 - 1.6, tY, 0); mil.scale.y = Math.max(.05, ust - tY); mil.position.set(X2 - 1.6, (ust + tY) / 2, 0);
      akis.faz(t, .35 * (1 - .8 * p) + .05); akis.malzeme.opacity = 1 - .85 * p; p2.sicak(1 - p * .75);
      itme.forEach(o => { const k = seg(t, 8.2, 8.5) * (1 - seg(t, 10.6, 10.9)); o.visible = k > .01; o.scale.setScalar(Math.max(.001, k)); o.position.y = 2.25 - .12 * ((t * 2) % 1); });
      const ot = seg(t, 11.6, 12.0) * (1 - seg(t, 14.8, 15.2));
      otB.material.opacity = .15 + .4 * ot; otA.visible = ot > .02; otA.faz(t, .35); otA.malzeme.opacity = ot;
      const ed = zipla(seg(t, 4.9, 5.3)) * (1 - seg(t, 17.6, 17.9)), em = zipla(seg(t, 8.8, 9.2)) * (1 - seg(t, 17.6, 17.9));
      E.etiket('dolgu', 'DOLGU', '#B45309', v.set(X2 - 2.75, 3.6, .4), ed, 26, { olcek: Math.max(.001, ed) });
      E.etiket('mil', 'MİL', '#475569', v.set(X2 - 2.55, 1.95, .4), em, 26, { olcek: Math.max(.001, em) });
      const ek = zipla(seg(t, 10.2, 10.6)) * (1 - seg(t, 15.4, 15.7)), ea = zipla(seg(t, 16.8, 17.2)) * (1 - seg(t, 17.7, 17.95));
      E.etiket('kis', 'KISILIR', '#E30613', v.set(X2 + .4, 1.25, .4), ek, 30, { olcek: Math.max(.001, ek) });
      E.etiket('ac', 'AÇILIR', R.yes, v.set(X2 + .4, 1.25, .4), ea, 30, { olcek: Math.max(.001, ea) });
      E.etiket('ot', 'ÖTEKİ ODALAR', R.tur, v.set(X2 - 2.4, 5.4, -.6), ot, 26);
    } else if (t < 21.6) {
      S.cam.position.set(X3 - .5, 2.5, 6.8); S.cam.lookAt(X3 - .4, 2.0, -.7); S.cam.updateMatrixWorld();
      const pd = ease(seg(t, 18.2, 19.0)); perde.boy(Math.max(.001, pd * 3.0));
      const hk = seg(t, 19.1, 19.5) * (.6 + .4 * Math.sin(t * 6)); hapis.faz(t, hk);
      const yz = zipla(seg(t, 19.8, 20.2));
      E.etiket('yanlis', 'YANLIŞ ÖLÇER', '#E30613', v.set(X3 + .9, 2.6, 0), yz > 0 ? 1 : 0, 44, { font: 'lg', kose: 10, dolgu: '12px 30px 6px', olcek: Math.max(.001, 1.6 - .6 * yz), don: -6 });
    } else {
      S.cam.position.set(X4, 2.1, 8.4); S.cam.lookAt(X4, 1.75, 0); S.cam.updateMatrixWorld();
      sb.position.y = 1.75 + Math.sin(t * 5) * .09; sb.rotation.z = Math.sin(t * 6) * .06; sb.rotation.y = Math.sin(t * 1.5) * .15;
    }
  };
}
