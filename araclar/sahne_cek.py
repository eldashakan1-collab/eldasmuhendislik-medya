"""3D durağan sahneyi saydam PNG olarak çeker (gönderi, karusel ve Story görselleri için).

Kullanım: python3 araclar/sahne_cek.py <sahne.html> <sahne adı>=<cikti.png> [<sahne adı>=<cikti.png> ...]
Sayfa: canvas#c (alpha), window.HAZIR ve window.ciz(ad) sağlar; ciz sahneyi çizer. Nesneler: reels/3d/kit.js, reels/3d/esya.js.
"""
import base64
import pathlib
import sys

from playwright.sync_api import sync_playwright


def main() -> None:
    sayfa = pathlib.Path(sys.argv[1]).resolve()
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                              args=["--no-sandbox", "--allow-file-access-from-files", "--use-gl=angle",
                                    "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = b.new_page(viewport={"width": 1080, "height": 1350})
        pg.on("pageerror", lambda e: print("HATA", e))
        pg.on("console", lambda m: m.type == "error" and print("KONSOL", m.text))
        pg.goto(sayfa.as_uri())
        pg.wait_for_function("window.HAZIR===true", timeout=120000)
        for a in sys.argv[2:]:
            ad, cikti = a.split("=", 1)
            u = pg.evaluate("a=>{ciz(a);return document.getElementById('c').toDataURL('image/png')}", ad)
            pathlib.Path(cikti).write_bytes(base64.b64decode(u.split(",")[1]))
            print(cikti)
        b.close()


main()
