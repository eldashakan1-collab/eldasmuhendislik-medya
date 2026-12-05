"""Eldaş Mühendislik — HTML tasarımlarını PNG'ye çevirir (Playwright + Chrome).

Kullanım:
    python3 araclar/render.py tasarim/2026-12-08-duvarin-arkasi/*.html

Her HTML dosyası:
  - <meta name="boyut" content="1080x1350"> (gönderi) ya da "1080x1920" (Story/Reels kapağı) taşır,
  - fontları ../../fontlar/fontlar.css, ortak stili ../../sablon/temel.css ile göreli yükler.

Çıktı: gorseller/<klasör adı>-<dosya adı>.png  (ör. gorseller/2026-12-08-duvarin-arkasi-1.png)
Her dosya için font kontrolü ve taşma uyarısı yazdırılır. Uyarı varsa düzelt, PNG'yi mutlaka Read ile aç.
"""
import pathlib
import re
import sys

from playwright.sync_api import sync_playwright

KOK = pathlib.Path(__file__).resolve().parent.parent
CIKTI = KOK / "gorseller"

TASMA_JS = """
() => {
  const W = innerWidth, H = innerHeight, out = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('[data-tasabilir]')) continue;
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!hasText) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0) continue;
    if (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1)
      out.push('sayfa dışı: ' + el.textContent.trim().slice(0, 40));
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflow !== 'visible')
      out.push('yatay taşma: ' + el.textContent.trim().slice(0, 40));
  }
  return out;
}
"""

FONT_JS = """
() => {
  const yuklu = [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '') + ' ' + f.weight))];
  const hatali = [...document.fonts].filter(f => f.status === 'error').map(f => 'HATA ' + f.family + ' ' + f.weight);
  return yuklu.concat(hatali);
}
"""


def boyut(html: str) -> tuple[int, int]:
    m = re.search(r'name="boyut"\s+content="(\d+)x(\d+)"', html)
    return (int(m.group(1)), int(m.group(2))) if m else (1080, 1350)


def main(yollar: list[str]) -> None:
    CIKTI.mkdir(exist_ok=True)
    with sync_playwright() as p:
        tarayici = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                                     args=["--no-sandbox", "--allow-file-access-from-files"])
        for yol in yollar:
            dosya = pathlib.Path(yol).resolve()
            w, h = boyut(dosya.read_text(encoding="utf-8"))
            sayfa = tarayici.new_page(viewport={"width": w, "height": h})
            sayfa.goto(dosya.as_uri())
            sayfa.evaluate("document.fonts.ready")
            sayfa.wait_for_timeout(400)
            ad = f"{dosya.parent.name}-{dosya.stem}.png"
            hedef = CIKTI / ad
            sayfa.screenshot(path=str(hedef))
            uyarilar = sayfa.evaluate(TASMA_JS)
            fontlar = sayfa.evaluate(FONT_JS)
            print(f"{hedef.relative_to(KOK)}  {w}x{h}")
            print("   fontlar:", ", ".join(fontlar))
            for u in uyarilar:
                print("   UYARI:", u)
            sayfa.close()
        tarayici.close()


if __name__ == "__main__":
    main(sys.argv[1:])
