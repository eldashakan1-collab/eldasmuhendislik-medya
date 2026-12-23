// Reklam Arası (3D) ortak sahnesi: stüdyo, Termo spiker, dış ünite, ev, Damla. Zaman: 2D sürümün tasarım zamanı (t = W(u)).
// cfg: { KN, acilis: 'reklam'|'sondakika', bant: [[metin1, ust?], metin2], ozellik: bool, rozet: 'ASIL HABER'|'AYRINTI', AS: [u0,u1] }
export function reklamSahnesi(cfg) {
  return function kur3(K, S) {
    const { THREE, R, M, kutu, seg, ease, zipla, lerp, renkKar } = K, sc = S.scene;
    const W = u => { const KN = cfg.KN; for (let i = 1; i < KN.length; i++) { const [a, x] = KN[i - 1], [b, y] = KN[i]; if (u <= b) return x + (y - x) * Math.max(0, u - a) / (b - a); } return KN[KN.length - 1][1]; };
    // S1: açılış panosu (renk çubukları ya da SON DAKİKA)
    const A = new THREE.Group(); A.position.set(-60, 0, 0); sc.add(A);
    const renkler = ['#E2E8F0', '#F7B32B', '#38BDF8', '#3E9B57', '#C026D3', '#E30613', '#1F4FA3'];
    if (cfg.acilis === 'reklam') renkler.forEach((c, i) => { const b = kutu(1.1, 3.2, .4, c, { r: .05 }); b.position.set(-3.3 + i * 1.1, 4.0, 0); A.add(b); });
    else { const b = kutu(7.6, 3.2, .4, '#E30613', { r: .1 }); b.position.set(0, 4.0, 0); A.add(b); }
    const zem1 = kutu(20, .3, 24, '#0B0F19', { r: .05 }); zem1.position.set(0, -.15, 0); A.add(zem1);
    const arka1 = kutu(20, 40, .2, '#0B0F19', { r: .02 }); arka1.position.set(0, 3.6, -.4); A.add(arka1);
    // stüdyo
    const st = new THREE.Group(); sc.add(st);
    const zem = K.silindir(24, 24, .3, '#0D3A80', { seg: 96 }); zem.position.y = -.15; st.add(zem);
    const arka = kutu(50, 50, .3, '#0A2F6B', { r: .02 }); arka.position.set(0, 4.3, -4); st.add(arka);
    for (let i = 0; i < 5; i++) { const l = kutu(16, .04, .05, '#BFE3FF', { r: .01, o: { emissive: '#BFE3FF', emissiveIntensity: .3, transparent: true, opacity: .25 } }); l.position.set(0, .5 + i * .35, -3.8); st.add(l); }
    const sp1 = new THREE.SpotLight('#FFE7C2', 30, 30, .5, .6); sp1.position.set(0, 9, 6); sp1.target.position.set(0, 1, 0); st.add(sp1, sp1.target);
    const unite = K.disUnite(); const uG = new THREE.Group(); uG.add(unite); uG.position.set(0, 1.1, 0); st.add(uG);
    const hv = []; for (let i = 0; i < 3; i++) { const d = K.dalga('#93C5FD', 1, 0, 1.1); d.rotation.z = -Math.PI / 2; d.position.set(-1.9, 1.0 + (i - 1) * .4, 0); st.add(d); hv.push(d); }
    const evG = new THREE.Group(); evG.add(K.ev()); evG.position.set(2.05, .05, -.3); st.add(evG);
    const dm = K.damla(R.mavi, .6); st.add(dm);
    const tr = K.termo(); const trG = new THREE.Group(); trG.add(tr); st.add(trG);
    const mik = new THREE.Group(); const sap = K.silindir(.06, .06, .7, R.koyu); sap.position.y = -.35; mik.add(sap);
    const bas = K.kure(.17, '#475569'); mik.add(bas); const etk = kutu(.32, .17, .2, '#E30613', { r: .04 }); etk.position.y = -.18; mik.add(etk);
    mik.position.set(.62, -.25, .35); mik.rotation.z = -.4; trG.add(mik);
    // kapanış: siyah zemin, büyük Damla (kart altında kalır)
    const v = new THREE.Vector3();
    return (u, E) => {
      const t = W(u);
      if (t < 2.35) {
        S.cam.position.set(-60, 3.6, 11.5); S.cam.lookAt(-60, 3.4, 0); S.cam.updateMatrixWorld();
        E.etiket('acilis', cfg.acilis === 'reklam' ? 'REKLAM ARASI' : 'SON DAKİKA', cfg.acilis === 'reklam' ? '#0B0F19' : '#B3000F', { x: 496, y: 560 }, 1, 150, { font: 'lg', kose: 18, dolgu: '10px 40px 0' });
        E.etiket('canli', (Math.floor(t * 3) % 2 ? '○' : '●') + ' YAYINDA', '#0B0F19', { x: 300, y: 720 }, 1, 26, { yazi: '#E30613', kose: 8 });
        if (cfg.acilis !== 'reklam') E.etiket('kayan', 'HABER · ISI POMPASI CEPHESİNDE GELİŞME · AYRINTILAR BİRAZDAN', '#FFFFFF', { x: 496 - (u * 120) % 300 + 150, y: 860 }, 1, 34, { yazi: R.lac, font: 'lg', kose: 0 });
        return;
      }
      S.cam.position.set(0, 2.6, 10.5); S.cam.lookAt(0, 1.6, 0); S.cam.updateMatrixWorld();
      // ürün adı
      const z = zipla(seg(t, 2.5, 3.0)), yuk = ease(seg(t, 4.1, 4.5));
      const ad = Math.max(0, (1 - seg(t, 7.5, 7.7)) + seg(t, 12.6, 12.9));
      E.etiket('urun', 'ISI POMPASI', 'transparent', { x: lerp(560, 496, yuk), y: lerp(330, 120, yuk) }, Math.min(1, ad) * (z > 0 ? 1 : 0), lerp(170, 105, yuk), { font: 'lg', olcek: Math.max(.001, z), kose: 0 });
      // ünite, hava dalgaları, ev, Damla
      const ug = Math.max(zipla(seg(t, 4.3, 4.75)) * (1 - seg(t, 7.5, 7.75)), zipla(seg(t, 12.7, 13.1)) * .85);
      K.goster(uG, ug); uG.position.set(t > 12 ? .7 : 0, t > 12 ? 1.6 : 1.1, 0); unite.pervane(t);
      hv.forEach((d, i) => { d.faz(t + i * .3, seg(t, 4.6, 4.9) * (t < 12 ? 1 : 0)); d.position.x = -2.0 + ((t * 1.4 + i * .3) % 1) * .6; });
      K.goster(evG, zipla(seg(t, 5.0, 5.4)) * (1 - seg(t, 7.4, 7.7)) * .9);
      const dk = ease(seg(t, 5.2, 7.0)), dv = seg(t, 4.8, 5.0) * (1 - seg(t, 7.3, 7.6));
      dm.visible = dv > .01; dm.position.set(lerp(1.0, 1.85, dk), lerp(1.3, .85, dk) + Math.sin(dk * Math.PI) * .9, .6); dm.scale.setScalar(Math.max(.001, dv * .75)); dm.renk(renkKar(R.mavi, R.tur, ease(seg(t, 5.4, 6.9))));
      // özellik kartları
      if (cfg.ozellik) ['Kışın ısıtır', 'Birçok modeli yazın soğutur', 'Yerden ısıtmayla iyi anlaşır'].forEach((m, i) => {
        const a = 7.8 + i * 1.5, k = zipla(seg(t, a, a + .35)), o = (1 - seg(t, 12.4, 12.6)) * (u > 9.0 ? 1 - seg(u, 9.0, 9.3) : 1);
        E.etiket('oz' + i, m, '#FFFFFF', { x: 496 + (1 - Math.min(1, k)) * 300, y: 300 + i * 150 }, k > 0 ? o : 0, 46, { yazi: [R.tur, R.mavi, R.lac][i], font: 'n9', kose: 30, dolgu: '28px 44px' });
      });
      // Termo spiker
      const tk = ease(seg(t, 4.1, 4.5)), gor = !(t > 7.7 && t < 12.6) && t < 16.8;
      trG.visible = gor; trG.position.set(lerp(-1.0, -2.05, tk), lerp(1.7, .85, tk), 1.2); trG.scale.setScalar(lerp(1.45, .8, tk));
      const kon = (t > 2.6 && t < 4.3) || (t > 12.9 && t < 14.1); tr.agiz(kon && Math.floor(t * 8) % 2 ? .9 : .2);
      // kampanya bandı
      const bg = seg(t, 12.6, 12.8) * (1 - seg(t, 16.75, 16.8));
      const by = 870, kay1 = (1 - ease(seg(t, 12.7, 13.1))) * 700, kay2 = (1 - ease(seg(t, 14.75, 15.15))) * 700;
      const sifir = { padding: '0', borderRadius: '0', lineHeight: '150px', height: '150px', boxShadow: 'none' };
      E.etiket('bandZ', '', 'linear-gradient(90deg,#E30613 250px,#FFFFFF 250px)', { x: 0, y: by }, bg, 10, { sol: true, css: { ...sifir, width: '992px' } });
      E.etiket('bandK', 'KAMPANYA', 'transparent', { x: 0, y: by }, bg, 62, { font: 'lg', sol: true, css: { ...sifir, width: '250px', textAlign: 'center' } });
      const bpx = m => Math.min(100, Math.floor(680 / (m.length * .43)));
      E.etiket('band1', cfg.bant[0], 'transparent', { x: 285 + kay1, y: by + 4 }, bg * (1 - seg(t, 14.7, 14.8)), bpx(cfg.bant[0]), { yazi: R.lac, font: 'lg', sol: true, css: { padding: '0', boxShadow: 'none', clipPath: 'inset(0 0 0 0)' } });
      E.etiket('band2', cfg.bant[1], 'transparent', { x: 285 + kay2, y: by + 4 }, bg * seg(t, 14.75, 14.85), bpx(cfg.bant[1]), { yazi: R.lac, font: 'lg', sol: true, css: { padding: '0', boxShadow: 'none' } });
      // merak rozeti
      const ak = zipla(seg(u, cfg.AS[0], cfg.AS[0] + .35)), ao = 1 - seg(u, cfg.AS[1] - .15, cfg.AS[1]);
      E.etiket('asil', cfg.rozet + '  ↓', '#FFFFFF', { x: 496, y: 480 }, ak > 0 ? ao : 0, 110, { yazi: '#E30613', font: 'lg', kose: 34, dolgu: '30px 60px 20px', olcek: Math.max(.001, ak) });
    };
  };
}
