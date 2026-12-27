import cv2,pathlib
from urllib.parse import quote
def y(src,s,dx,dy,o):
    im=cv2.imread(src); a=cv2.warpAffine(im,__import__('numpy').float32([[s,0,dx],[0,s,dy]]),(1080,1920),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE)
    b=cv2.GaussianBlur(a,(0,0),30); a[:int(dy)]=b[:int(dy)]; cv2.imwrite(o,a,[1,94])
y('/home/claude/dbw/S1.png',.625,-205,510,'reels/montaj-ugc1/0.jpg'); y('/tmp/B1.png',.92,400,560,'reels/montaj-ugc1/6.jpg')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"]);g=b.new_page(viewport={"width":1080,"height":1920})
    g.goto(pathlib.Path('reels/kapak/montaj.html').resolve().as_uri()+f"?n=ugc1&a={quote('KOMBİNİZ')}&b={quote('ÜŞÜTÜYOR MU?')}&c={quote('1 günde iş teslimi')}");g.wait_for_function("window.HAZIR===true");g.screenshot(path='reels/kapak/ugc-1-kapak2.jpg',type='jpeg',quality=93)
