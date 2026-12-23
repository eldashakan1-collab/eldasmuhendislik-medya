// Teknik · Bölüm 2 (3D): Kombinin içindeki gizli balon (genleşme tankı) — 2D zaman çizelgesiyle aynı.
export function kur3(K, S) {
  const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene;
  const zemin = (x, c = '#E9EEF3') => { const z = K.silindir(18, 18, .2, c, { seg: 96 }); z.position.set(x, -.1, 0); sc.add(z); };
  // --- S1: kombi ve kapak ---
  zemin(0);
  const duv = kutu(18, 30, .3, '#DCE6EF', { r: .02 }); duv.position.set(0, 8, -1.4); sc.add(duv);
  const g1 = new THREE.Group(); g1.position.set(0, 2.4, 0); sc.add(g1);
  const govde = kutu(2.4, 3.6, 1.1, '#E2E8F0', { r: .14 }); govde.position.z = -.55; g1.add(govde);
  const ic = kutu(2.1, 3.3, .1, '#334155', { r: .08 }); ic.position.z = .02; g1.add(ic);
  const es = kutu(1.6, .7, .3, '#B8733E', { r: .08 }); es.position.set(0, 1.1, .2); g1.add(es);
  for (let i = 0; i < 4; i++) { const b = K.silindir(.04, .04, 1.5, '#E2A06A'); b.rotation.z = Math.PI / 2; b.position.set(0, .88 + i * .15, .37); g1.add(b); }
  const al = new THREE.Mesh(new THREE.ConeGeometry(.16, .45, 20), M(R.tur, { emissive: R.tur, emissiveIntensity: .9 })); al.position.set(0, .45, .2); g1.add(al);
  const pm = K.silindir(.28, .28, .3, '#64748B'); pm.rotation.x = Math.PI / 2; pm.position.set(-.6, -1.2, .2); g1.add(pm);
  const tank = K.silindir(.62, .62, .28, '#E30613', { o: { emissive: '#F97316', emissiveIntensity: 0, roughness: .35 } }); tank.rotation.x = Math.PI / 2; tank.position.set(.25, -.4, .25); g1.add(tank);
  const tankH = new THREE.Mesh(new THREE.TorusGeometry(.5, .04, 10, 40), M('#B3000F')); tankH.position.set(.25, -.4, .4); g1.add(tankH);
  const mente = new THREE.Group(); mente.position.set(-1.2, 0, .5); g1.add(mente);
  const kap = kutu(2.4, 3.6, .12, '#FBFAF7', { r: .12, o: { roughness: .35 } }); kap.position.x = 1.2; mente.add(kap);
  const ek = kutu(1.7, .4, .05, '#253445', { r: .06 }); ek.position.set(1.2, 1.3, .08); mente.add(ek);
  const led = K.kure(.06, '#3FD07A', { o: { emissive: '#3FD07A', emissiveIntensity: 1.3 } }); led.position.set(.55, 1.3, .12); mente.add(led);
  // --- S2: kapalı tesisat döngüsü ---
  const X2 = 40; zemin(X2);
  const yol = new THREE.CatmullRomCurve3([[-2.6, .4, 1.4], [-2.6, .4, -1.4], [2.6, .4, -1.4], [2.6, .4, 1.4]].map(p => new THREE.Vector3(X2 + p[0], p[1], p[2])), true, 'catmullrom', .15);
  const dongu = new THREE.Mesh(new THREE.TubeGeometry(yol, 200, .22, 20, true), M(R.mavi, { roughness: .35 })); dongu.castShadow = true; sc.add(dongu);
  const kb2 = K.kombi(); kb2.scale.setScalar(.75); kb2.position.set(X2 - 3.4, 1.2, 0); kb2.rotation.y = Math.PI / 2; sc.add(kb2);
  const pt2 = K.petek(6, { yuk: 1, ar: .2 }); pt2.position.set(X2 + 3.3, .95, 0); pt2.rotation.y = -Math.PI / 2; pt2.sicak(1); sc.add(pt2);
  const d2 = K.damla(R.mavi, .9); d2.position.set(X2, 0, 0); sc.add(d2);
  const oklar = new THREE.Group(); sc.add(oklar);
  for (const [x, z, ry] of [[0, -1.85, 0], [0, 1.85, Math.PI], [-3.05, -.2, Math.PI / 2]]) { const o = new THREE.Mesh(new THREE.ConeGeometry(.18, .4, 16), M('#E30613')); o.rotation.x = ry === 0 ? -Math.PI / 2 : ry === Math.PI ? Math.PI / 2 : 0; if (ry === Math.PI / 2) o.rotation.z = Math.PI / 2; o.position.set(X2 + x, .4, z); oklar.add(o); }
  // --- S3: tank kesiti ---
  const X3 = 80; zemin(X3);
  const g3 = new THREE.Group(); g3.position.set(X3, 1.6, 0); sc.add(g3);
  const kabuk = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 4, 48, 1, true), M('#E30613', { side: THREE.BackSide, roughness: .4 }));
  kabuk.rotation.z = Math.PI / 2; kabuk.receiveShadow = true; g3.add(kabuk);
  for (const sx of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 16, 0, Math.PI, 0, Math.PI), M('#E30613', { side: THREE.BackSide, roughness: .4 })); k.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; k.rotation.z = 0; k.position.x = sx * 2; k.scale.set(1, 1, .35); g3.add(k); }
  const suMat = M(R.mavi, { roughness: .2, transparent: true, opacity: .92 });
  const su = new THREE.Mesh(new THREE.CylinderGeometry(.98, .98, 1, 48), suMat); su.rotation.z = Math.PI / 2; g3.add(su);
  const zar = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, .1, 48), M(R.koyu, { roughness: .6 })); zar.rotation.z = Math.PI / 2; g3.add(zar);
  const havaN = new THREE.Group(); g3.add(havaN);
  for (let i = 0; i < 26; i++) { const n = K.kure(.06 + (i % 3) * .025, '#94A3B8'); havaN.add(n); }
  const giris = K.boru([[-4.2, -.6, -.3], [-2.9, -.6, -.3], [-2.5, -.3, -.3]], R.mavi, .16); g3.add(giris);
  const ok3 = new THREE.Group(); g3.add(ok3);
  for (let i = 0; i < 3; i++) { const o = new THREE.Mesh(new THREE.ConeGeometry(.12, .3, 14), M(R.tur, { emissive: R.tur, emissiveIntensity: .4 })); o.rotation.z = -Math.PI / 2; o.position.set(0, .6 - i * .6, .2); ok3.add(o); }
  const mano = new THREE.Group(); mano.position.set(X3, .55, 1.6); sc.add(mano);
  const md = K.silindir(.55, .55, .12, '#FFFFFF'); md.rotation.x = Math.PI / 2; mano.add(md);
  const yay = (a0, a1, c) => { const m = new THREE.Mesh(new THREE.TorusGeometry(.42, .06, 8, 30, a1 - a0), M(c)); m.rotation.z = a0; m.position.z = .07; mano.add(m); };
  yay(-.4, .55, '#E30613'); yay(.65, 2.5, R.yes); yay(2.6, 3.55, '#E30613');
  const ibre = new THREE.Group(); const ib = kutu(.05, .4, .04, R.koyu, { r: .02 }); ib.position.y = .18; ibre.add(ib); ibre.position.z = .1; mano.add(ibre);
  // --- kapanış ---
  const X4 = 120; zemin(X4, '#FFFFFF');
  const d4 = K.damla(R.mavi, 1.9); d4.position.set(X4, 1.4, 0); sc.add(d4);
  const v = new THREE.Vector3(), MAVI = R.mavi, TUR = '#EE6E28';
  return (t, E) => {
    if (t < 4.35) {
      const z = ease(seg(t, 2.8, 4.2)); S.cam.position.set(lerp(0, .3, z), lerp(2.6, 2.1, z), lerp(10.5, 7.6, z)); S.cam.lookAt(lerp(0, .2, z), lerp(2.4, 2.0, z), 0); S.cam.updateMatrixWorld();
      const sar = t < 2.1 ? Math.sin(t * 40) * .02 * seg(t, 1.4, 2.0) : 0; g1.position.x = sar;
      mente.rotation.y = -ease(seg(t, 2.1, 2.8)) * 1.9;
      tank.material.emissiveIntensity = seg(t, 2.8, 3.1) * (.5 + .35 * Math.sin(t * 8));
      al.scale.y = 1 + .1 * Math.sin(t * 12);
      E.etiket('soru1', '?', R.sari, v.set(1.5, 4.6, .3), zipla(seg(t, .3, .7)) * (1 - seg(t, 2.0, 2.3)), 60);
      E.etiket('tankE', 'GENLEŞME TANKI', R.lac, v.set(1.5, 1.2, .5), zipla(seg(t, 2.9, 3.3)), 26);
      E.etiket('esE', 'EŞANJÖR', '#475569', v.set(-.9, 4.0, .5), seg(t, 3.0, 3.3) * .9, 18);
      E.etiket('pmE', 'POMPA', '#475569', v.set(-1.1, 1.1, .5), seg(t, 3.1, 3.4) * .9, 18);
    } else if (t < 9.05) {
      S.cam.position.set(X2, 10.4, 12.2); S.cam.lookAt(X2, 0, .3); S.cam.updateMatrixWorld();
      const isin = ease(seg(t, 5.0, 7.0));
      const u = ((t - 4.3) * .14) % 1, p = yol.getPointAt(u);
      d2.position.set(p.x, p.y + .55 + lerp(0, .25, isin), p.z); d2.scale.setScalar(.9 * lerp(1, 1.55, isin)); d2.renk(renkKar(MAVI, TUR, isin));
      d2.rotation.y = Math.atan2(yol.getTangentAt(u).x, yol.getTangentAt(u).z);
      dongu.material.color.copy(renkKar(MAVI, TUR, isin));
      const it = seg(t, 6.6, 6.9); oklar.visible = it > 0; oklar.children.forEach(o => o.scale.setScalar(it * (1 + .25 * Math.sin(t * 14))));
      dongu.scale.set(1, 1 + it * .03 * Math.sin(t * 20), 1);
      kb2.alev(1, t);
      E.etiket('kapali', 'KAPALI TESİSAT', R.lac, { x: 496, y: 90 }, 1, 24);
      E.etiket('soru2', 'Fazla su nereye?', '#D97706', { x: 496, y: 880 }, zipla(seg(t, 7.3, 7.7)), 34);
    } else if (t < 23.3) {
      S.cam.position.set(X3 + .3, 3.4, 11.2); S.cam.lookAt(X3, 1.2, 0); S.cam.updateMatrixWorld();
      const isinma = ease(seg(t, 13.2, 15.2)) * (1 - ease(seg(t, 17.0, 18.6)));
      const ariza = seg(t, 19.4, 19.8) * (1 - seg(t, 23.0, 23.3));
      const xm = lerp(-.6, 1.0, isinma) + ariza * Math.sin(t * 9) * .9;
      zar.position.x = xm; zar.scale.set(1, 1 + .06 * Math.sin(t * 3), 1);
      const L = xm + 2.0; su.scale.y = L; su.position.x = -2.0 + L / 2;
      suMat.color.copy(renkKar(MAVI, TUR, isinma));
      havaN.children.forEach((n, i) => { const fx = clamp01((i % 5 + .5) / 5 + .06 * Math.sin(i * 7.3)), fy = (Math.floor(i / 5) + .5) / 5.2;
        n.position.set(lerp(xm + .15, 2.3, fx), lerp(-.85, .85, fy) + Math.sin(t * 2 + i) * .03, -.3 + (i % 3) * .3); });
      const yon = t < 16.9 ? 1 : -1, ao = seg(t, 13.0, 13.3) * (1 - seg(t, 18.4, 18.8));
      ok3.visible = ao > .01; ok3.position.x = xm + (yon > 0 ? -.55 : .55); ok3.children.forEach(o => { o.rotation.z = yon > 0 ? -Math.PI / 2 : Math.PI / 2; o.material.color.set(yon > 0 ? R.tur : R.mavi); o.material.emissive.set(yon > 0 ? R.tur : R.mavi); o.scale.setScalar(ao); });
      ibre.rotation.z = -(ariza > 0 ? Math.sin(t * 6) * 95 * ariza : Math.sin(t * 2) * 6) * Math.PI / 180;
      E.etiket('su', 'SU', R.lac, v.set(X3 + (-2.0 + xm) / 2, 1.6, .4), seg(t, 9.6, 9.9), 24);
      E.etiket('hava', 'HAVA', '#64748B', v.set(X3 + (xm + 2.0) / 2, 1.6, .4), seg(t, 10.4, 10.7), 24);
      E.etiket('zar', 'ZAR', R.koyu, v.set(X3 + xm, 2.95, 0), zipla(seg(t, 9.3, 9.7)) * (1 - seg(t, 12.8, 13.1)), 24);
      E.etiket('denge', 'DENGE', R.yes, v.set(X3 + 1.4, .55, 1.6), zipla(seg(t, 15.0, 15.4)) * (1 - seg(t, 19.0, 19.3)), 26);
      E.etiket('ariza', '!', '#E30613', v.set(X3 - 1.4, .55, 1.6), zipla(seg(t, 19.5, 19.9)) * (1 - seg(t, 23.0, 23.3)), 44);
      E.etiket('servis', 'SERVİS', R.lac, v.set(X3 + 1.5, .55, 1.6), zipla(seg(t, 21.2, 21.6)) * (1 - seg(t, 23.0, 23.3)), 26);
    } else {
      S.cam.position.set(X4, 2.1, 7.4); S.cam.lookAt(X4, 1.5, 0); S.cam.updateMatrixWorld();
      d4.position.y = 1.12 + Math.sin(t * 5) * .08; d4.rotation.z = Math.sin(t * 6) * .07; d4.bak(Math.sin(t * 2.2));
    }
  };
  function clamp01(x) { return Math.max(.04, Math.min(.96, x)); }
}
