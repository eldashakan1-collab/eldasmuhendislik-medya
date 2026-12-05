"""GitHub raw URL'lerinin 200 döndüğünü doğrular (Metricool bu adresleri kullanır).

Kullanım: python3 araclar/raw_kontrol.py gorseller/a.png reels/b.mp4 ...
Push'tan sonra çalıştır; 200 olmayan varsa birkaç saniye bekleyip yeniden dene.
"""
import subprocess
import sys
import time

DEPO = "https://raw.githubusercontent.com/eldashakan1-collab/eldasmuhendislik-medya/main/"


def kod(url: str) -> str:
    r = subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "-w", "%{http_code}", "-m", "20", url],
                       capture_output=True, text=True)
    return r.stdout.strip() or "000"


def main(yollar: list[str]) -> int:
    hatali = 0
    for yol in yollar:
        url = DEPO + yol
        c = kod(url)
        for _ in range(5):
            if c == "200":
                break
            time.sleep(6)
            c = kod(url)
        print(c, url)
        hatali += c != "200"
    return hatali


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
