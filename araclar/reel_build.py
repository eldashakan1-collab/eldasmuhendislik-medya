"""Eldaş Mühendislik — Reels animasyonunu kareleyip videoya çevirir.

HTML sayfası global bir setT(t) fonksiyonu sağlar (t saniye); sahne o ana göre çizilir.
Sayfada <meta name="sure" content="30"> ile süre (saniye) verilir.

Önizleme:  python3 araclar/reel_build.py reels/<ad>.html onizleme 1,5,10,15,20,25,29
           → /tmp/pv_<t>.png karelerini Read ile kontrol et.
Video:     python3 araclar/reel_build.py reels/<ad>.html video /tmp/<ad>-sessiz.mp4
           → 1080x1920, 30 fps, H.264 (sessiz). Ses miksi ayrı yapılır (OTOMASYON.md).
"""
import os
import pathlib
import re
import shutil
import subprocess
import sys

from playwright.sync_api import sync_playwright

FPS = 30


def main() -> None:
    html = pathlib.Path(sys.argv[1]).resolve()
    mod = sys.argv[2]
    m = re.search(r'name="sure"\s+content="([\d.]+)"', html.read_text(encoding="utf-8"))
    sure = float(m.group(1)) if m else 30.0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome",
                              args=["--no-sandbox", "--allow-file-access-from-files", "--use-gl=angle",
                                    "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.on("pageerror", lambda e: print("SAYFA HATASI:", e))
        pg.goto(html.as_uri())
        pg.evaluate("document.fonts.ready")
        # 3D kabuk (reel3d.py) modül olarak yüklenir: setT ve HAZIR bekle
        pg.wait_for_function("typeof window.setT === 'function' && window.HAZIR !== false", timeout=120000)
        pg.wait_for_timeout(500)
        if mod == "onizleme":
            for t in [float(x) for x in sys.argv[3].split(",")]:
                pg.evaluate(f"setT({t})")
                yol = f"/tmp/pv_{t:05.1f}.png"
                pg.screenshot(path=yol)
                print(yol)
        else:
            cikti = sys.argv[3]
            kare = "/tmp/reel_kareler"
            shutil.rmtree(kare, ignore_errors=True)
            os.makedirs(kare)
            n = int(round(sure * FPS))
            for f in range(n):
                pg.evaluate(f"setT({f / FPS})")
                pg.screenshot(path=f"{kare}/{f:05d}.jpg", type="jpeg", quality=92)
            b.close()
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS),
                            "-i", f"{kare}/%05d.jpg", "-c:v", "libx264", "-preset", "veryfast",
                            "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", cikti],
                           check=True)
            print(cikti, f"{n} kare")
            return
        b.close()


if __name__ == "__main__":
    main()
