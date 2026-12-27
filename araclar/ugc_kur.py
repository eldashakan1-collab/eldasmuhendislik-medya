"""UGC tarzı reklam Reels'i kurar (ugc-1): sahneler + gerçek logolu yakın plan + yazılar + ses."""
import subprocess,cv2,numpy as np,pathlib,sys
K=pathlib.Path(__file__).resolve().parent.parent; H=K/'reels/ugc/ham'; T=pathlib.Path('/tmp/ugck'); T.mkdir(exist_ok=True)
F="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1"
D='/home/claude/dbw/'
def ff(*a): subprocess.run(["ffmpeg","-y","-v","error",*map(str,a)],check=True)
# sahne: (girdi, bas, sure(kaynak), hiz)
S=[("s1",["-i",T/"S1.avi"],0,2.2,1.0),("A",["-i",H/"A2.mp4"],1.15,3.85,1.17),("B",["-framerate","24","-i","/tmp/bg/%03d.png"],.75,4.1,1.17),("C",None,0,2.55,1),("D",["-i",H/"D.mp4"],.3,3.5,1)]
def yakin(n,src,ad,w0,w1,m0,m1):
    im=cv2.imread(src); vw=cv2.VideoWriter(str(T/ad),cv2.VideoWriter_fourcc(*'MJPG'),30,(1080,1920)); vw.set(cv2.VIDEOWRITER_PROP_QUALITY,97)
    for i in range(n):
        t=i/(n-1); t=t*t*(3-2*t); w=w0*(1-t)+w1*t; cx=m0[0]*(1-t)+m1[0]*t; cy=m0[1]*(1-t)+m1[1]*t; s=1080/w
        vw.write(cv2.warpAffine(im,np.float32([[s,0,540-cx*s],[0,s,960-cy*s]]),(1080,1920),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE))
    vw.release()
SUR=[];t=0;BAS=[]
for ad,g,b,s,h in S:
    d=round(s/h*30)/30; BAS.append(t); t+=d; SUR.append(d)
SURE=t; print('bas',[round(x,2) for x in BAS],'sure',round(SURE,2))
VO=[.2,BAS[1]+.1,BAS[1]+3.95,0,0]; VO[3]=max(BAS[3]+.35,VO[2]+3.16+.15); VO[4]=max(BAS[4]+.7,VO[3]+2.23+.3); print('ses',VO)
Y=[("Kombiniz bu kış",VO[0]-.15,VO[0]+.76,0),("sizi üşütüyor mu?",VO[0]+.76,VO[0]+1.9,1),
("Eskisini söküyoruz",VO[1],VO[1]+1.24,0),("yenisini takıyoruz",VO[1]+1.24,VO[1]+2.42,0),("1 günde iş teslimi",VO[1]+2.42,VO[1]+3.75,1),
("Karta 12 taksit",VO[2]+.85,VO[2]+2.05,1),("Senetli satış",VO[2]+2.05,VO[2]+3.2,1),("+15 yıllık tecrübe",VO[3],VO[3]+2.2,1),("CTA",VO[4]-.1,SURE,2)]
def yazilar():
    from playwright.sync_api import sync_playwright
    css="html,body{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden}.y{position:absolute;left:0;right:0;top:1405px;text-align:center;font:800 88px Outfit;letter-spacing:-1.5px;color:#fff;white-space:nowrap;-webkit-text-stroke:14px rgba(7,20,48,.92);paint-order:stroke fill;text-shadow:0 8px 22px rgba(0,0,0,.45)}.v{color:#FFB31A;font-size:100px;top:1398px}.c{position:absolute;left:0;right:0;top:270px;text-align:center;font:900 104px/1.08 Outfit;letter-spacing:-2px;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.6)}.c b{color:#FFB31A}.t{display:inline-block;margin-top:34px;background:#E30613;border-radius:30px;padding:14px 44px 20px;font:800 78px Outfit;letter-spacing:0;color:#fff;white-space:nowrap}.l{position:absolute;left:0;right:0;top:1480px;display:flex;justify-content:center;filter:drop-shadow(0 6px 18px rgba(0,0,0,.6))}.l img{height:170px}"
    p0=K/'reels/ugc/yazi.html'
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"]); pg=b.new_page(viewport={"width":1080,"height":1920})
        for i,(m,_,_,k) in enumerate(Y):
            ic=f'<div class="y {"v" if k else ""}">{m}</div>' if k<2 else '<div class="c">Ücretsiz keşif<br>için <b>arayın</b><br><span class="t">0507 670 14 07</span></div><div class="l"><img src="../../marka/logo-beyaz-r2.png"></div>'
            p0.write_text(f'<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="../../fontlar/fontlar.css"><style>{css}</style>{ic}'); pg.goto(p0.as_uri()); pg.evaluate("Promise.all(['800 88px Outfit','900 100px Outfit'].map(f=>document.fonts.load(f,'şğİı0')))"); pg.wait_for_timeout(120)
            pg.screenshot(path=str(T/f'y{i}.png'),omit_background=True)
        b.close(); p0.unlink()
yazilar(); yakin(round(SUR[3]*30),D+'B1y.png','C0.avi',1500,1060,(768,1360),(620,1000)); yakin(75,D+'S1.png','S1.avi',1500,1300,(768,1360),(748,1250))
gir=[];fc=[];n=0
for i,(ad,g,b,s,h) in enumerate(S):
    gir+=[*(g or ["-i",T/'C0.avi'])]
    fc.append(f"[{i}:v]trim={b}:{b+s+.2},setpts=(PTS-STARTPTS)/{h},fps=30,{F if ad!='C' else 'setsar=1'},{'eq=brightness=.05:gamma=1.12:saturation=1.05,' if ad=='D' else ''}trim=0:{SUR[i]:.4f},setpts=PTS-STARTPTS,format=yuv420p[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(5))+"concat=n=5:v=1:a=0[z0]")
for i,(m,a,b,k) in enumerate(Y):
    gir+=["-loop","1","-framerate","30","-t",f"{SURE:.3f}","-i",T/f'y{i}.png']
    fc.append(f"[{5+i}:v]format=rgba,fade=in:st={a:.3f}:d=0.12:alpha=1[y{i}];[z{i}][y{i}]overlay=0:0:format=auto:enable='between(t,{a:.3f},{b:.3f})':shortest=0[z{i+1}]")
j=5+len(Y)
for q in range(1,6): gir+=["-i",f"/tmp/u{q}.wav"]
for q in range(5): fc.append(f"[{j+q}:a]aformat=channel_layouts=mono,aresample=48000,adelay={int(VO[q]*1000)}[s{q}]")
fc.append("[s0][s1][s2][s3][s4]amix=5:normalize=0,loudnorm=I=-16:TP=-2,aresample=48000,aformat=channel_layouts=stereo,"+f"apad=whole_dur={SURE:.3f}[ses]")
e=j+5
gir+=["-i",H/'s1.mp4',"-i",H/'A2.mp4',"-i",H/'B2.mp4',"-i",H/'D.mp4']
for q,i in enumerate((0,1,2,4)):
    ad,g,b,s,h=S[i]; fc.append(f"[{e+q}:a]atrim={b}:{b+s},asetpts=PTS-STARTPTS,atempo={h},aresample=48000,aformat=channel_layouts=stereo,afade=in:d=0.08,afade=out:st={SUR[i]-.12:.2f}:d=0.12,adelay={int(BAS[i]*1000)}:all=1[e{q}]")
fc.append(f"[e0][e1][e2][e3]amix=4:normalize=0,volume=0.45,apad=whole_dur={SURE:.3f}[ef];[ses][ef]amix=2:normalize=0,alimiter=limit=0.93,atrim=0:{SURE:.3f}[a]")
ff(*gir,"-filter_complex",";".join(fc),"-map",f"[z{len(Y)}]","-map","[a]","-t",f"{SURE:.3f}","-c:v","libx264","-crf","16","-preset","medium","-pix_fmt","yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","aac","-b:a","192k","/tmp/ugc-1-ham.mp4")
