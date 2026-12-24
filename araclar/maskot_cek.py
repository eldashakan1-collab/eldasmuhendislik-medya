"""Yeni maskot pozları: python3 araclar/maskot_cek.py <cikti_klasoru> [ad ...]  → saydam PNG (1000x1250)"""
import sys,json,base64,pathlib
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parent.parent
LISTE={"aci-on":dict(),"aci-sol-capraz":dict(aci=-38),"aci-sag-capraz":dict(aci=38),"aci-yan":dict(aci=88),"aci-arka":dict(aci=180),"aci-yakin":dict(yakin=1),
"selam":dict(poz="selam",aci=-10),"onay":dict(poz="onay",aci=-12),"anahtar":dict(poz="anahtar",aci=-14),"isaret":dict(poz="isaret",aci=-10),"sunum":dict(poz="sunum"),"dusun":dict(poz="dusun",aci=-8),"pano":dict(poz="pano",aci=18),"kutla":dict(poz="kutla"),"saskin":dict(poz="saskin"),"usuyor":dict(poz="usuyor",aci=12),"yuru":dict(poz="yuru",t=.26,aci=48)}
def main():
    c=pathlib.Path(sys.argv[1]);c.mkdir(parents=True,exist_ok=True);adlar=sys.argv[2:] or list(LISTE)
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
        pg=b.new_page(viewport={"width":1000,"height":1250});pg.on("pageerror",lambda e:print("HATA",e));pg.on("console",lambda m:m.type=="error" and print(m.text))
        pg.goto((KOK/"marka/maskot-yeni/cek.html").as_uri());pg.wait_for_function("window.HAZIR===true",timeout=90000)
        for a in adlar:
            u=pg.evaluate("o=>{cek(o);return document.getElementById('c').toDataURL('image/png')}",LISTE[a]);(c/f"{a}.png").write_bytes(base64.b64decode(u.split(",")[1]))
        b.close()
main()
