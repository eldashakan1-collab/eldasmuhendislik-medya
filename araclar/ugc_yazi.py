"""B klibinde yapay zekânın bozduğu logo yazısını gerçek logo yazısıyla değiştirir (işaret izlenir, el önde kalır)."""
import cv2,numpy as np,sys,glob,os
sys.path.insert(0,os.path.dirname(__file__))
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
L=cv2.imread(R+'marka/logo-siyah-r2.png',cv2.IMREAD_UNCHANGED)[:,:,3]
K=.25; l=cv2.resize(L,None,fx=K,fy=K,interpolation=cv2.INTER_AREA); hs=int(1205*K)
sem=l.copy(); sem[hs:]=0; yaz=l.copy(); yaz[:hs]=0
S=1080/1536
im0=cv2.imread(sorted(glob.glob(sys.argv[1]+'/*.png'))[0]);YK=round(1080*im0.shape[0]/im0.shape[1]);KY=(2720-YK/S)/2;print('kare',im0.shape,YK)
def geo(q,o,v=.41):  # logo pikseli -> 1080x1890 kare
    q=(np.array(q)+o-[0,KY])*S; W,H=600,1000
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[W,0],[W,H],[0,H]]),np.float32(q))
    w=.48*W; h=w*L.shape[0]/L.shape[1]
    return M@np.array([[w/l.shape[1],0,.27*W],[0,h/l.shape[0],v*H-h/2],[0,0,1]])
# baslangic karesi: B2 (varsayilan) ya da ilk cekim B ("B" parametresi)
G0=geo([[165,262],[472,200],[478,990],[182,1193]],[230,1320]) if len(sys.argv)>3 and sys.argv[3]=='B' else geo([[165,455],[474,390],[480,1185],[190,1392]],[230,1120],.47); G1=geo([[175,47],[515,180],[520,1004],[187,1024]],[180,240])
kose=np.float32([[[0,0]],[[l.shape[1],0]],[[l.shape[1],l.shape[0]]],[[0,l.shape[0]]]])
mrk=np.float32([[[l.shape[1]*.5,hs*.5]]])
def nok(G): 
    c=cv2.perspectiveTransform(mrk,G)[0,0]; return c,cv2.perspectiveTransform(kose,G)[:,0]-c
c0,k0=nok(G0); c1,k1=nok(G1)
def mat(c):
    t=np.clip((c[1]-c0[1])/(c1[1]-c0[1]),0,1); return cv2.getPerspectiveTransform(kose[:,0],np.float32(k0*(1-t)+k1*t+c))
def ciz(a,M,sh):
    b=cv2.warpPerspective(a,np.diag([3,3,1.])@M,(sh[1]*3,sh[0]*3),flags=cv2.INTER_AREA); return cv2.resize(b,(sh[1],sh[0]),interpolation=cv2.INTER_AREA)
def bul(g,c,r):
    M=mat(c); x0,y0=int(c[0])-45,int(c[1])-45; T=np.array([[1,0,-x0],[0,1,-y0],[0,0,1.]])
    t=ciz(sem,T@M,(90,90)); t=(255-t).astype(np.uint8)
    X,Y=max(0,x0-r),max(0,y0-r); a=g[Y:y0+90+r,X:x0+90+r]
    m=cv2.matchTemplate(a,t,cv2.TM_CCOEFF_NORMED); _,v,_,p=cv2.minMaxLoc(m)
    d=np.zeros(2)
    for i,(px,py) in enumerate(((1,0),(0,1))):
        x,y=p
        if 0<x<m.shape[1]-1 and 0<y<m.shape[0]-1:
            A,B,C=m[y-py,x-px],m[y,x],m[y+py,x+px]; d[i]=.5*(A-C)/(A-2*B+C+1e-9)
    return np.array([X+p[0]+d[0]-x0+c[0],Y+p[1]+d[1]-y0+c[1]]),v
def isle(kareler,cikti):
    I=[cv2.resize(cv2.imread(f),(1080,YK),interpolation=cv2.INTER_LANCZOS4) for f in kareler]; N=len(I)
    G=[cv2.cvtColor(im,cv2.COLOR_BGR2GRAY) for im in I]
    def tara(sira,c):
        P={};v=np.zeros(2)
        for j,i in enumerate(sira):
            n,s=bul(G[i],c+v,9); n,s=bul(G[i],n,4)
            if s<.72:
                n2,s2=bul(G[i],c+v,45); n2,s2=bul(G[i],n2,4)
                if s2>s+.08: n,s=n2,s2
            v=(n-c)*.9 if j else v; c=n; P[i]=(c,s)
        return P
    A=tara(range(N),c0);B=tara(range(N-1,-1,-1),c1)
    for i in range(0,N,6): print(i+1,A[i][0].round(1),round(float(A[i][1]),2),B[i][0].round(1),round(float(B[i][1]),2))
    P=[max(A[i],B[i],key=lambda z:z[1]) for i in range(N)]
    iy=[i for i in range(N) if P[i][1]>=.6]
    for i in range(N):
        if P[i][1]<.6: P[i]=(np.array([np.interp(i,iy,[P[j][0][e] for j in iy]) for e in(0,1)]),P[i][1])
    print('zayif',[i+1 for i in range(N) if P[i][1]<.6]);print('en dusuk skor',min((round(float(s),2),i+1) for i,(c,s) in enumerate(P)))
    for i,(im,(c,s)) in enumerate(zip(I,P)):
        M=mat(c); x0,y0=int(c[0])-130,int(c[1])-110; r=im[y0:y0+260,x0:x0+260]; T=np.array([[1,0,-x0],[0,1,-y0],[0,0,1.]])
        g=cv2.cvtColor(r,cv2.COLOR_BGR2GRAY); h=cv2.cvtColor(r,cv2.COLOR_BGR2HSV)
        en=((g<120)|((h[...,1]>70)&(g<225))).astype(np.uint8)*255
        e=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k))
        on=cv2.dilate(cv2.morphologyEx(en,cv2.MORPH_OPEN,e(17)),e(5))
        ku=np.zeros((260,260),np.uint8); q=np.float32([[-9,hs-13],[l.shape[1]+9,hs-13],[l.shape[1]+9,l.shape[0]+14],[-9,l.shape[0]+14]])[:,None]
        cv2.fillConvexPoly(ku,cv2.perspectiveTransform(q,T@M)[:,0].astype(np.int32),255)
        ku=cv2.bitwise_and(ku,255-cv2.dilate(ciz(sem,T@M,(260,260)),e(3)))
        sil=cv2.bitwise_and(ku,255-on)
        zemin=cv2.morphologyEx(r,cv2.MORPH_CLOSE,e(19)); 
        im2=r.copy(); im2[on>0]=np.median(r[(sil>0)&(g>150)],axis=0) if ((sil>0)&(g>150)).any() else 200
        zemin=cv2.GaussianBlur(cv2.morphologyEx(im2,cv2.MORPH_CLOSE,e(19)),(0,0),3)
        a=cv2.GaussianBlur(sil,(0,0),1.0)[...,None]/255.; o=r*(1-a)+zemin*a
        y=ciz(yaz,T@M,(260,260)); y=np.where(on>0,0,y).astype(np.float32); y=cv2.GaussianBlur(y,(0,0),.5)[...,None]/255*.88
        im[y0:y0+260,x0:x0+260]=np.clip(o*(1-y)+np.array([40,36,36])*y,0,255).astype(np.uint8)
        cv2.imwrite(f'{cikti}/{i+1:03d}.png',im)
    return P
if __name__=='__main__':
    os.makedirs(sys.argv[2],exist_ok=True); P=isle(sorted(glob.glob(sys.argv[1]+'/*.png')),sys.argv[2])
    np.save(os.path.join(sys.argv[2],'..','logoiz.npy'),np.array([c for c,_ in P]))
    W=np.zeros((1000,1800,3),np.uint8)
    for i,n in enumerate((1,14,30,36,44,50,56,64,74,min(len(P),107))):
        c=P[n-1][0].astype(int); a=cv2.imread(f'{sys.argv[2]}/{n:03d}.png')[c[1]-90:c[1]+110,c[0]-72:c[0]+72]
        W[(i//5)*500:(i//5)*500+500,(i%5)*360:(i%5)*360+360]=cv2.resize(a,(360,500),interpolation=cv2.INTER_CUBIC)
    cv2.imwrite(os.path.join(sys.argv[2],'..','logo_kontrol.png'),W)
