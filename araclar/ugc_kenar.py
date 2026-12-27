"""Eski kombiyi B1 karesine (yeni kombi asılı) B0 karesindeki yerine koyar, sonra iki kareye logoyu bindirir."""
import cv2,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ugc_logo import koy
D='/home/claude/dbw/';R='/home/claude/eldasmuhendislik-medya/'
O=np.array([230,1120])
b1n=cv2.imread(D+'B1n.png');b1=cv2.imread(D+'B1ham.png');b0=cv2.imread(D+'B0n.png')
# koridorun kacis noktasina dogru hafif geri tasima (perspektif dogru kalir)
k=.975;vp=np.array([2074,-5.]);A=np.array([[k,0,0],[0,k,0.]]);A[:,2]=vp*(1-k)
A[:,2]+=O-A[:,:2]@O
# maske
x0,y0,x1,y1=510,1340,930,2440;r=b1n[y0:y1,x0:x1]
gc=np.full(r.shape[:2],cv2.GC_BGD,np.uint8)
gov=np.array([[300,448],[420,400],[657,400],[664,1100],[440,1290],[340,1252],[314,1238]])+O-[x0,y0]
flu=np.array([[340,300],[352,236],[400,238],[480,265],[528,345],[532,420],[425,432],[430,350],[380,360]])+O-[x0,y0]
cv2.fillPoly(gc,[gov],cv2.GC_PR_FGD);cv2.fillPoly(gc,[flu],cv2.GC_PR_FGD)
gc2=np.zeros_like(gc);cv2.fillPoly(gc2,[gov],1);cv2.fillPoly(gc2,[flu],1)
gc[cv2.erode(gc2,np.ones((25,25)))>0]=cv2.GC_FGD
gc[(cv2.dilate(gc2,np.ones((13,13)))>0)&(gc==cv2.GC_BGD)]=cv2.GC_PR_BGD
cv2.grabCut(r,gc,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
m=((gc==1)|(gc==3)).astype(np.uint8)*255
m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((9,9)))
n,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype(np.uint8)*255
M=np.zeros(b1n.shape[:2],np.uint8);M[y0:y1,x0:x1]=cv2.erode(m,np.ones((3,3)))
h,w=b1.shape[:2]
W=cv2.warpAffine(b1n,A,(w,h),flags=cv2.INTER_CUBIC);a=cv2.GaussianBlur(cv2.warpAffine(M,A,(w,h)),(0,0),1.1).astype(np.float32)[...,None]/255
g=cv2.GaussianBlur(np.roll(cv2.warpAffine(M,A,(w,h)),(6,-26),(0,1)),(0,0),16).astype(np.float32)/255*.30   # duvara golge
t=np.zeros((h,w),np.uint8);tb=cv2.transform((np.float32([[318,1238],[440,1280],[664,1105],[560,1080]])+O)[None],A)[0].astype(np.int32)
cv2.fillPoly(t,[tb],255);g=np.maximum(g,cv2.GaussianBlur(np.roll(t,10,0),(0,0),9).astype(np.float32)/255*.65)
kisi=((b1.max(2)<105)|((b1[...,0].astype(int)-b1[...,2]>25))).astype(np.uint8)*255
kisi=cv2.GaussianBlur(cv2.morphologyEx(kisi,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13))),(0,0),1).astype(np.float32)/255
yeni=np.zeros((h,w),np.float32);cv2.fillPoly(yeni,[np.array([[220,280],[700,400],[702,1246],[370,1268],[226,1262]])],1.)
g=g*(1-kisi)*(1-yeni)
a=a*(1-kisi[...,None])*(1-yeni[...,None]);o=b1*(1-g[...,None]);o=(o*(1-a)+W*a).astype(np.uint8)
# yeni kombinin altindaki kucuk rakorlar
mm=np.zeros((h,w),np.uint8);cv2.fillPoly(mm,[np.array([[188,1027],[335,1020],[523,1007],[523,1022],[335,1036],[188,1042]])+[180,240]],255)
al=cv2.GaussianBlur(mm,(0,0),1.2)[...,None]/255.;o=(o*(1-al)+cv2.blur(np.roll(o,-20,axis=0),(9,3))*.93*al).astype(np.uint8)
o=koy(o,np.array([[175,47],[515,180],[520,1004],[187,1024]])+[180,240])
q0=np.array([[165,455],[474,390],[480,1185],[190,1392]])+O   # B0n on panel
b0=koy(b0,q0,v=.47)
cv2.imwrite(D+'B1y.png',o);cv2.imwrite(D+'B0y.png',b0)
for n,im in(('B0y',b0),('B1y',o)):
    cv2.imwrite(R+f'reels/ugc/ham/{n}.jpg',im,[1,95])
cv2.imwrite('/tmp/c.png',cv2.resize(np.hstack([b0,o]),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
