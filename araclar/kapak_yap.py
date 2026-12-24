"""Reels kapağı: python3 araclar/kapak_yap.py <sahne> <cikti.jpg>  (sahneler: reels/kapak/kapak.html)
Videoya gömme: python3 araclar/kapak_yap.py gom <video.mp4> <kapak.jpg> <cikti.mp4>  → son 0,5 sn kapak; kapakMs yazılır."""
import sys,subprocess,pathlib
KOK=pathlib.Path(__file__).resolve().parent.parent
def ciz(isler):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
        pg=b.new_page(viewport={"width":1080,"height":1920});pg.on("pageerror",lambda e:print("HATA",e))
        for ad,c in isler:
            pg.goto((KOK/"reels/kapak/kapak.html").as_uri()+"?ad="+ad);pg.wait_for_function("window.HAZIR===true",timeout=90000)
            pg.screenshot(path=c,type="jpeg",quality=93)
        b.close()
def gom(v,k,c):
    d=float(subprocess.check_output(["ffprobe","-v","error","-select_streams","v","-show_entries","stream=duration","-of","csv=p=0",v]).split()[0])
    subprocess.run(["ffmpeg","-y","-v","error","-i",v,"-loop","1","-framerate","30","-t","0.5","-i",k,"-filter_complex",
      "[0:v]setsar=1,format=yuv420p[a];[1:v]scale=1080:1920:out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];[0:a]apad=pad_dur=0.5[s]",
      "-map","[v]","-map","[s]","-c:v","libx264","-profile:v","high","-crf","17","-preset","medium","-r","30","-force_key_frames",f"{d:.3f}","-c:a","aac","-b:a","192k","-ar","48000","-shortest","-movflags","+faststart",c],check=True)
    print(int((d+.25)*1000))
if __name__=="__main__":
    if sys.argv[1]=="gom":gom(*sys.argv[2:5])
    else:ciz(list(zip(sys.argv[1::2],sys.argv[2::2])))
