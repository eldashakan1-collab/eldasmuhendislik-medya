"""Saydam yazı katmanını (setT(t) sağlayan HTML) PNG dizisine çevirip arka plan videosunun üstüne koyar.

Kullanım: python3 araclar/katman_build.py reels/<ad>.html /tmp/<ad>-bg.mp4 /tmp/<ad>-sessiz.mp4
Değişmeyen kareler tekrar çekilmez (aynı DOM durumu → önceki PNG kopyalanır).
"""
import os, pathlib, re, shutil, subprocess, sys
from playwright.sync_api import sync_playwright

FPS = 30
html = pathlib.Path(sys.argv[1]).resolve()
bg, cikti = sys.argv[2], sys.argv[3]
sure = float(re.search(r'name="sure"\s+content="([\d.]+)"', html.read_text(encoding="utf-8")).group(1))
kare = "/tmp/katman_kareler"
shutil.rmtree(kare, ignore_errors=True)
os.makedirs(kare)
n = int(round(sure * FPS))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto(html.as_uri())
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(500)
    onceki, onceki_yol = None, None
    for f in range(n):
        pg.evaluate(f"setT({f / FPS})")
        durum = pg.evaluate("document.body.innerHTML.length + '|' + [...document.querySelectorAll('[style]')].map(e=>e.getAttribute('style')).join('|') + document.body.innerText")
        yol = f"{kare}/{f:05d}.png"
        if durum == onceki:
            shutil.copyfile(onceki_yol, yol)
        else:
            pg.screenshot(path=yol, omit_background=True)
            onceki, onceki_yol = durum, yol
    b.close()
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", bg, "-framerate", str(FPS), "-i", f"{kare}/%05d.png",
                "-filter_complex", "[0:v][1:v]overlay=0:0:format=auto,format=yuv420p", "-c:v", "libx264",
                "-preset", "veryfast", "-crf", "19", "-movflags", "+faststart", cikti], check=True)
print(cikti, n, "kare")
