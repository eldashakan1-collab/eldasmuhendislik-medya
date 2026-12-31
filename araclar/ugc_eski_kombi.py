"""Takma klibine (B.mp4, eski kombisiz ilk çekim) sökülen eski kombiyi kenara koyar; usta ve yeni kombi önde kalır.
Kullanım: python3 araclar/ugc_eski_kombi.py <calisma_klasoru>   → <calisma>/Bk/001.png …  (kredi harcamaz)
Yöntem: B2.mp4 son karelerindeki eski kombi (kendi gölgesiyle) − B.mp4 temiz zemin = katman; her karede usta (koyu
lacivert, ten) ve yeni kombi (elle seçilmiş köşeler + renk sınırından sağlam kenar uydurma) maskelenir, gölge oranı korunur.
Sonraki adımlar: ugc_yazi.py <calisma>/Bk <calisma>/bg B  (gerçek logo yazısı) → ara_kare.py (zaman eğrisi) → ugc_kur.py.
Zaman eğrisi (sn → kaynak kare), hafif kaldır, bir an ağırlığa yenil, yüklen:
0:11 .30:19.5 .52:25.3 .88:31.8 1.08:32.5 1.28:30.7 1.42:30.4 1.90:37.6 2.32:44.8 2.62:48.4 2.86:50.3 3.32:58.2 3.70:66.6 4.02:76.5 4.36:89 4.6:98"""
import cv2,numpy as np,os,sys,subprocess,pathlib
H=pathlib.Path(__file__).resolve().parent.parent/'reels/ugc/ham'; S=os.path.join(sys.argv[1],''); os.makedirs(S,exist_ok=True)
for ad,k in (('B','Bf'),('B2','B2f')):
    os.makedirs(S+k,exist_ok=True); subprocess.run(['ffmpeg','-y','-v','error','-i',str(H/f'{ad}.mp4'),'-vsync','0',S+k+'/%03d.png'],check=True)
P0=np.median(np.stack([cv2.imread(S+f'Bf/{i:03d}.png') for i in range(94,108)]),0).astype(np.float32)
P1=np.median(np.stack([cv2.imread(S+f'B2f/{i:03d}.png') for i in range(108,125)]),0).astype(np.float32)
X0,X1,Y0,Y1=236,486,630,1216; YY,XX=np.mgrid[Y0:Y1,X0:X1].astype(np.float32)
F=[cv2.imread(S+f'Bf/{i:03d}.png').astype(np.float32) for i in range(1,108)]
p0=P0[Y0:Y1,X0:X1];p1=P1[Y0:Y1,X0:X1].copy()
# temiz zemin: adamin durdugu yerde duvarin gorundugu en parlak kareler
R=np.stack([f[Y0:Y1,X0:X1] for f in F]); lum=R.mean(3); ten=(R[...,2]-R[...,0]>48)|((R[...,0]-R[...,2])>4); lum[ten]=0
o=np.argsort(-lum,0)[2:9]; k=np.median(np.take_along_axis(R,o[...,None],0),0)
adam=((p0.mean(2)<100)|((p0[...,0]-p0[...,2])>5)).astype(np.uint8); adam[:, :(430-X0)]=0; adam[1105-Y0:]=0
adam=cv2.dilate(adam,np.ones((7,7)))
kk=(k.mean(2)<92)|((k[...,0]-k[...,2])>-12)
for y in range(k.shape[0]):
    for x in range(436-X0,k.shape[1]):
        if kk[y,x]: k[y,x]=k[y,x-1]
aa=cv2.GaussianBlur(adam.astype(np.float32),(0,0),1.2)[...,None]
Pc=p0*(1-aa)+cv2.GaussianBlur(k,(0,0),1.)*aa
# hedef: eski kombi sag kenari tamam
sag=457+(YY-750)*(464-457)/(1082-750)          # sag kenar cizgisi
ic=(XX<=sag)&(YY>752)&(YY<1088)&(adam>0)
T=p1.copy()
for y in range(752-Y0,1088-Y0):
    xs=np.where(ic[y])[0]
    if len(xs)==0: continue
    a=xs[0]-1; src=p1[y,a-9:a-1].mean(0)
    for x in xs:
        T[y,x]=p1[y,max(a-1-(x-a),a-9)]*.4+src*.6
dis=(XX>sag)&(adam>0); T[dis]=Pc[dis]
yum=cv2.GaussianBlur(T,(0,0),.8); T=np.where((adam>0)[...,None],yum,T)
d=T-Pc
ek=np.zeros(p0.shape[:2],np.uint8); pol=np.array([[262,690],[282,655],[345,650],[390,690],[400,735],[466,742],[474,1100],[420,1160],[370,1200],[290,1185],[258,1150]])-[X0,Y0]; cv2.fillPoly(ek,[pol],255)
ek=cv2.GaussianBlur(ek,(0,0),5).astype(np.float32)/255
ayk=((adam>0)&(YY>1105)).astype(np.float32)
D=d*ek[...,None]
# ceket etegi hizasi: eski kombinin ust kenarinin ustunde fark kalmasin
D*=(1-np.clip((746.5+(XX-436)*.12-YY)/1.5,0,1)*np.clip((XX-432)/6,0,1))[...,None]
# ayakkabi/bacak bolgesinde fark kalmasin
bl=(p1[...,0]-p1[...,2]>6)&(XX>395)&(YY>1090); bl=cv2.GaussianBlur(cv2.dilate(bl.astype(np.uint8),np.ones((3,3))).astype(np.float32),(0,0),1); D*=(1-bl)[...,None]
# yeni kombinin koseleri (TR, BR, BM) elle secildi
K={1:((351,751),(355,1146),(224,1250)),12:((352,752),(354.5,1146),(222,1250)),22:((353,753),(354,1146),(220,1250)),26:((365,748),(354,1142),(222,1247)),28:((367,737),(359,1131),(227,1236)),29:((367,728),(362,1125),(232,1227)),30:((368,717),(366,1118),(237,1217)),31:((369,705),(370,1107),(240,1204)),32:((370,691),(374,1095),(244,1190)),33:((371,676),(377,1082),(247,1176)),34:((372,661),(380,1067),(250,1160)),36:((376,628),(386,1034),(257,1122)),38:((378,596),(389.5,1002),(262,1082)),39:((380,574),(391,985),(265,1060)),42:((384,510),(395,916),(271,990)),45:((389,432),(397,860),(272,914)),48:((391,370),(391,794),(275,844)),51:((392,320),(389,749),(270,783)),54:((391,282),(385,695),(260,730)),57:((391,240),(383,664),(255,692)),60:((390,215),(383,632),(250,664)),66:((386,170),(378,610),(230,640))}
OF=([1,22,26,28,29,30,31,32,33,34,40],[-6,-5.5,-9,-10,-8.7,-7.3,-5.7,-4,4,4,2])
kf=sorted(K); KA=np.array([K[f] for f in kf],np.float32)
def kose(i): return np.array([[np.interp(i,kf,KA[:,p,e]) for e in(0,1)] for p in range(3)])
def poli(i,g=0.):
    TR,BR,BM=kose(i); q=np.array([[200,TR[1]-6+(-3 if i<34 else -30)],[TR[0]-60,TR[1]-4],TR,BR,BM,[200,BM[1]-10]],np.float32)
    m=np.zeros(p0.shape[:2],np.uint8); cv2.fillPoly(m,[np.round((q-[X0,Y0])*8).astype(np.int32)],255,shift=3)
    n=int(abs(g)); 
    return (cv2.dilate if g>0 else cv2.erode)(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1))) if n else m
def huber(A,b,it=12,k=1.2):
    w=np.ones(len(b)); 
    for _ in range(it):
        W=np.sqrt(w)[:,None]; c=np.linalg.lstsq(A*W,b*W[:,0],rcond=None)[0]; r=np.abs(A@c-b); w=np.where(r<k,1,k/np.maximum(r,1e-6))**2
    return c,r
KEN={}
def kenar(i,f):
    """yeni kombinin sag kenari (egri) ve alt kenari (dogru): renk sinirindan saglam uydurma"""
    if i in KEN: return KEN[i]
    TR,BR,BM=kose(i); r=f/np.maximum(Pc,1); C=cv2.GaussianBlur(r[...,0]-r[...,2],(0,0),1.); L=cv2.GaussianBlur(r.mean(2),(0,0),.8)
    m=(np.clip((C-.01)/.05,0,1)>.5)&(L>.6)
    ys=[];xs=[]
    for y in range(int(max(TR[1]+6,Y0+2)),int(min(BR[1]-4,Y1-2))):
        xe=TR[0]+(BR[0]-TR[0])*(y-TR[1])/(BR[1]-TR[1]); a,b=int(xe-9),int(xe+9); row=m[y-Y0,a-X0:b-X0]; dk=(L[y-Y0,a-X0:b-X0]<.6)
        if dk.any() or not row[:3].all() or row[-2:].any(): continue
        ys.append(y); xs.append(a+np.argmin(row)-.5)
    ys=np.array(ys,float);xs=np.array(xs,float); u=lambda y:np.stack([np.ones_like(y),(y-900)/200,((y-900)/200)**2],1)
    if len(ys)>25 and np.ptp(ys)>60:
        y0=np.array([TR[1],(TR[1]+BR[1])/2,BR[1]]); x0=np.array([TR[0],(TR[0]+BR[0])/2+1,BR[0]])   # zayif on bilgi
        c,_=huber(np.vstack([u(ys),u(y0)*3]),np.r_[xs,x0*3])
    else: c=None
    sx=(lambda y:u(np.atleast_1d(np.asarray(y,float)))@c) if c is not None else (lambda y:TR[0]+(BR[0]-TR[0])*(np.atleast_1d(np.asarray(y,float))-TR[1])/(BR[1]-TR[1]))
    xb=[];yb=[]
    for x in range(int(max(BM[0]+8,X0+2)),int(BR[0]-5)):
        ye=BM[1]+(BR[1]-BM[1])*(x-BM[0])/(BR[0]-BM[0]); a,b=int(ye-12),int(ye+12)
        if a-Y0<0 or b-Y0>=m.shape[0]: continue
        col=m[a-Y0:b-Y0,x-X0]
        if not col[:4].all() or col[-3:].any(): continue
        xb.append(x); yb.append(a+np.argmin(col)-.5)
    if len(xb)>20: d,_=huber(np.stack([np.ones(len(xb)+2),np.r_[xb,BM[0],BR[0]]],1)*np.r_[np.ones(len(xb)),3,3][:,None],np.r_[yb,BM[1],BR[1]]*np.r_[np.ones(len(xb)),3,3])
    else: k_=(BR[1]-BM[1])/(BR[0]-BM[0]); d=np.array([BM[1]-k_*BM[0],k_])
    KEN[i]=(sx,d,len(ys),len(xb)); return KEN[i]
def poli2(i,f):
    TR,BR,BM=kose(i); sx,d,_,_=kenar(i,f); yb=lambda x:d[0]+d[1]*x
    # sag ve alt kenarin kesisimi
    y=BR[1]
    for _ in range(20): y=yb(sx(y)[0])
    yy=np.linspace(TR[1],y,24); r=np.stack([sx(yy),yy],1)
    o_=np.interp(i,*OF); ust=[[200,TR[1]+o_+4 if i<33 else TR[1]+o_+6],[300,TR[1]+o_]]
    q=np.array(ust+r.tolist()+[[BM[0],yb(BM[0])],[200,BM[1]-10]],np.float32)
    m=np.zeros((p0.shape[0]*4,p0.shape[1]*4),np.uint8); cv2.fillPoly(m,[np.round((q-[X0,Y0]+.5)*4*16).astype(np.int32)],255,shift=4)
    return cv2.GaussianBlur(cv2.resize(m,(p0.shape[1],p0.shape[0]),interpolation=cv2.INTER_AREA).astype(np.float32)/255,(0,0),1.0 if i<34 or i>54 else 1.5)
def alfa(i,f):
    r=f/np.maximum(Pc,1); L=r.mean(2); Lb=cv2.GaussianBlur(L,(0,0),.7); C=cv2.GaussianBlur(r[...,0]-r[...,2],(0,0),1.0)
    koyu=np.clip((.60-Lb)/.18,0,1)*(1-((XX<395)&(YY>1010)))
    if i<=66:
        beyaz=np.clip((C-.01)/.05,0,1)*(XX<298)*(YY<kose(i)[0][1]+12)*(i<=44); pb=poli2(i,f)
    else: pb=None; beyaz=np.where(YY<668,np.clip((C-.01)/.05,0,1),0.)
    mavi=np.clip((C-.08)/.08,0,1)*(XX>395)*(YY>1080)
    yuz=np.clip((-C-.13)/.06,0,1)*(YY<748)*(XX>335)*(i<42)
    lac=np.clip((cv2.GaussianBlur(f[...,0]-f[...,2],(0,0),.8)+13)/10,0,1)*(XX>392)*(YY<1112)
    a=np.maximum.reduce([koyu,beyaz,mavi,yuz,lac])
    h=(a>.5).astype(np.uint8); h=cv2.morphologyEx(h,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    for v,mn in((1,200),(0,60)):
        n,l,st,_=cv2.connectedComponentsWithStats((h==v).astype(np.uint8))
        for j in range(1,n):
            if st[j,4]<mn: h[l==j]=1-v
    g=cv2.ximgproc.guidedFilter(f.astype(np.uint8),h.astype(np.float32),3,40.); g=np.clip((g-.12)/.76,0,1)
    e=lambda n:np.ones((n,n))
    o=np.where(cv2.erode(h,e(7))>0,1.,np.where(cv2.dilate(h,e(7))==0,0.,g)).astype(np.float32)
    if pb is not None: o=np.maximum(o,pb)
    return o,L
def golge(L,a):
    w=(a<.03).astype(np.float32); s=8; W=cv2.GaussianBlur(w,(0,0),s)
    return np.clip(np.where(W>.01,cv2.GaussianBlur(np.clip(L,.4,1.15)*w,(0,0),s)/np.maximum(W,1e-3),.9),.70,1.04)
gv=np.array([[288,771],[325,755],[331,752],[384,743],[457,750],[464,1082],[443,1101],[400,1140],[357,1171],[340,1168],[309,1158],[297,1150]],np.float32)-[X0,Y0]
sil=np.zeros((p0.shape[0]*4,p0.shape[1]*4),np.uint8); cv2.fillPoly(sil,[np.round(gv*4).astype(np.int32)],255); sil=cv2.resize(sil,(p0.shape[1],p0.shape[0]),interpolation=cv2.INTER_AREA)
sil=cv2.GaussianBlur(cv2.erode(sil,np.ones((3,3))),(0,0),1.2).astype(np.float32)/255
def yap(i):
    im=F[i-1].copy(); f=im[Y0:Y1,X0:X1]; a,L=alfa(i,f); s=golge(L,a)
    ek1=f+(1-a[...,None])*s[...,None]*D
    g0=np.clip(1-a*12,0,1)*sil*(ek>.98)
    im[Y0:Y1,X0:X1]=ek1*(1-g0[...,None])+(s[...,None]*T)*g0[...,None]
    return im.clip(0,255).astype(np.uint8),a,s
if __name__=='__main__':
    os.makedirs(S+'Bk',exist_ok=True)
    for i in range(1,108): cv2.imwrite(S+f'Bk/{i:03d}.png',yap(i)[0])
