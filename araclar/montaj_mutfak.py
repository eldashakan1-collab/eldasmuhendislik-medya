"""MT-2 son sahnesi (31.12, 4. revize: salon değil mutfak): Seedream 5.5 mutfak karesini yayına hazırlar.
Kaynak: reels/montaj-2b/ham/4-ham.jpg (referans 2-tesisat.jpg, 9:16, 2K, 106 kredi; akış am6Ak2pQjAOL2vxLH70R).
Yapay zekânın kombiye ve fırına yazdığı sahte marka yazılarını siler, kombi ekranını yakar → ham/4-on.jpg."""
import cv2,numpy as np,pathlib
H=pathlib.Path(__file__).resolve().parent.parent/'reels/montaj-2b/ham'
f=cv2.imread(str(H/'4-ham.jpg'))[:2720]; o=cv2.imread(str(H/'3-on.jpg'))[:2720]; X=3; rng=np.random.default_rng(1)
def sil(x0,y0,x1,y1,es):                 # düz yüzeydeki yazı: yerel zeminden sapan pikseller doldurulur
    r=f[y0-20:y1+20,x0-20:x1+20].copy(); z=cv2.medianBlur(r,31); d=np.abs(r.astype(int)-z).max(2); m=np.zeros(d.shape,np.uint8); m[20:-20,20:-20]=(d[20:-20,20:-20]>es)*255
    m=cv2.dilate(m,np.ones((5,5))); q=cv2.inpaint(r,m,5,cv2.INPAINT_TELEA); f[y0-20:y1+20,x0-20:x1+20]=np.clip(q+rng.normal(0,1.3,q.shape[:2])[...,None]*(m>0)[...,None],0,255).astype(np.uint8)
sil(X+456,738,X+514,770,6)               # kombi ön yüzü
sil(X+1233,1840,X+1260,1869,4)           # fırın camı
x0,x1,y0,y1=X+619,X+634,1022,1068        # kombinin ince yan yüzü: sütun sütun, üst ve alttan
u=f[y0-8:y0,x0:x1].astype(np.float32).mean(0); a=f[y1:y1+8,x0:x1].astype(np.float32).mean(0); t=np.linspace(0,1,y1-y0)[:,None,None]
f[y0:y1,x0:x1]=np.clip(u*(1-t)+a*t+rng.normal(0,1.3,(y1-y0,x1-x0))[...,None],0,255).astype(np.uint8)
y0,y1,x0,x1=1024,1053,X+465,X+515        # ekran: önceki sahnedeki yanan ekran
m=np.zeros(f.shape[:2],np.float32); m[y0+2:y1-2,x0+2:x1-2]=1; m=cv2.GaussianBlur(m,(0,0),1.0)[...,None]
g=np.zeros(f.shape[:2],np.float32); cv2.ellipse(g,(X+491,1038),(17,9),0,0,360,1.,-1); g=cv2.GaussianBlur(g,(0,0),9)[...,None]
f=np.clip(f*(1-m)+o*m+g*np.float32([34,14,4]),0,255).astype(np.uint8)
cv2.imwrite(str(H/'4-on.jpg'),f,[1,96]); print('ham/4-on.jpg',f.shape)
