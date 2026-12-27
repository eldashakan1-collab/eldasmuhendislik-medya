// Reklam Arası (3D) ortak sahnesi — kurumsal: açık renk stüdyo, lacivert fon diski, beyaz kaide, gerçeğe yakın dış ünite; sonra ünite → boru → ev kesiti.
// cfg: { KN, bant: [metin1, metin2], ozellik: bool, rozet, AS: [u0,u1] }  Zaman: t = W(u) tasarım zamanı.
export function reklamSahnesi(cfg) {
  return function kur3(K, S) {
    const { THREE, R, M, kutu, seg, ease, zipla, lerp } = K, sc = S.scene;
    const W = u => { const KN = cfg.KN; for (let i = 1; i < KN.length; i++) { const [a, x] = KN[i - 1], [b, y] = KN[i]; if (u <= b) return x + (y - x) * Math.max(0, u - a) / (b - a); } return KN[KN.length - 1][1]; };
    const zem = kutu(60, .3, 40, '#DDE4EC', { r: .02 }); zem.position.set(0, -.15, 10); sc.add(zem);
    const arka = kutu(60, 60, .3, '#E6ECF3', { r: .02 }); arka.position.set(0, 10, -4); sc.add(arka);
    const disk = K.silindir(2.65, 2.65, .12, '#123E82', { seg: 128 }); disk.rotation.x = Math.PI / 2; disk.position.set(0, 2.5, -3.7); sc.add(disk);
    const hal = new THREE.Mesh(new THREE.TorusGeometry(2.83, .035, 12, 160), M(R.tur)); hal.position.set(0, 2.5, -3.7); sc.add(hal);
    const kaide = K.silindir(1.9, 1.95, .5, '#FCFDFE', { seg: 128 }); kaide.position.set(0, .25, 0); sc.add(kaide);
    const kh = K.silindir(1.96, 1.96, .05, R.tur, { seg: 128 }); kh.position.set(0, .06, 0); sc.add(kh);
    const unite = K.disUnite(), uG = new THREE.Group(); uG.add(unite); sc.add(uG);
    const evG = new THREE.Group(); evG.add(K.ev()); evG.position.set(1.75, 0, .2); sc.add(evG);
    const boru = K.boru([[-.55, .62, .45], [.1, .62, .7], [.75, .62, .7], [1.15, .62, .62]], R.tur, .075); sc.add(boru);
    const donus = K.boru([[-.55, .38, .45], [.1, .38, .7], [.75, .38, .7], [1.15, .38, .62]], R.mavi, .075); sc.add(donus);
    const hv = [0, 1, 2].map(i => { const d = K.dalga('#5AA9EC', 1, 0, .9); d.rotation.z = -Math.PI / 2; d.position.set(-3, 1.0 + i * .38, .5); sc.add(d); return d; });
    const BEYAZ = { yazi: R.lac, font: 'o9', kose: 22, css: { letterSpacing: '-1px', boxShadow: '0 10px 26px rgba(10,47,107,.18)' } };
    return (u, E) => {
      const t = W(u);
      const ev = ease(seg(t, 4.2, 4.9)) * (1 - ease(seg(t, 7.3, 7.8)));           // ünite → ev anlatımı
      const kampanya = ease(seg(t, 12.45, 12.9)), kart = cfg.ozellik ? ease(seg(t, 7.5, 7.9)) * (1 - ease(seg(t, 12.2, 12.45))) : 0;
      S.cam.position.set(lerp(.45 * Math.sin(u * .5), 0, ev), 2.75, lerp(9.6 - .5 * seg(u, 0, 2.6), 10.6, ev)); S.cam.lookAt(0, lerp(1.55, 1.35, ev) - .3 * kampanya, 0); S.cam.updateMatrixWorld();
      kaide.scale.setScalar(Math.max(.001, 1 - ev)); kh.scale.setScalar(Math.max(.001, 1 - ev)); kaide.visible = kh.visible = ev < .98;
      const kuc = lerp(lerp(1.35, 1.0, ev), 1.15, kart);
      uG.scale.setScalar(kuc); uG.position.set(lerp(0, -1.35, ev), lerp(.5, 0, ev) + .72 * kuc, lerp(0, .2, ev)); uG.rotation.y = lerp(-.32 + .2 * Math.sin(u * .8), .12, ev);
      unite.pervane(t);
      const g = zipla(seg(t, 4.6, 5.1)) * (1 - seg(t, 7.2, 7.5)); K.goster(evG, g * 1.05);
      boru.visible = donus.visible = seg(t, 5.0, 5.1) * (1 - seg(t, 7.2, 7.3)) > .5;
      hv.forEach((d, i) => { d.faz(t + i * .3, seg(t, 4.7, 5.0) * (1 - seg(t, 7.1, 7.4))); d.position.x = -3.15 + ((t * 1.2 + i * .3) % 1) * .55; });
      E.etiket('urun', 'Isı pompası', 'transparent', { x: 496, y: 190 }, seg(t, 2.5, 2.9), 96, { font: 'o9', yazi: '#FFFFFF', css: { letterSpacing: '-3px', boxShadow: 'none', padding: '0' } });
      if (cfg.ozellik) ['Kışın ısıtır', 'Birçok modeli yazın soğutur', 'Yerden ısıtmayla iyi anlaşır'].forEach((m, i) => {
        const a = 7.8 + i * 1.2, k = ease(seg(t, a, a + .4)), o = k * (1 - seg(t, 12.15, 12.4)) * (1 - seg(u, cfg.AS[0] - .3, cfg.AS[0]));
        E.etiket('oz' + i, m, '#FFFFFF', { x: 496, y: 640 + i * 104 + (1 - k) * 40 }, o, 44, { ...BEYAZ, dolgu: '18px 34px 22px', css: { ...BEYAZ.css, borderLeft: `12px solid ${[R.tur, R.mavi, R.lac][i]}` } });
      });
      // kampanya kartı: metinler panel kampanyalarından
      const bg = seg(t, 12.6, 12.9) * (1 - seg(t, 16.75, 16.8));
      const ort = { boxShadow: '0 12px 30px rgba(10,47,107,.22)', width: '820px', textAlign: 'center', boxSizing: 'border-box' };
      E.etiket('kz', '\u00a0', '#FFFFFF', { x: 496, y: 808 }, bg, 60, { font: 'o9', kose: 28, css: { ...ort, height: '200px', padding: '0' } });
      E.etiket('kb', 'Kampanya', R.tur, { x: 496, y: 712 }, bg, 34, { font: 'o9', kose: 14, dolgu: '8px 26px 11px', css: { letterSpacing: '0px', boxShadow: 'none' } });
      const px = m => Math.min(76, Math.floor(740 / (m.length * .53)));
      cfg.bant.forEach((m, i) => { const o = i ? seg(t, 14.75, 15.0) : 1 - seg(t, 14.6, 14.75); E.etiket('band' + i, m, 'transparent', { x: 496, y: 820 }, bg * o, px(m), { yazi: R.lac, font: 'o9', css: { letterSpacing: '-1px', boxShadow: 'none', padding: '0' } }); });
      const ak = ease(seg(u, cfg.AS[0], cfg.AS[0] + .35)), ao = 1 - seg(u, cfg.AS[1] - .15, cfg.AS[1]);
      E.etiket('asil', cfg.rozet, '#FFFFFF', { x: 496, y: 760 }, ak * ao, 76, { ...BEYAZ, dolgu: '24px 56px 32px' });
    };
  };
}
