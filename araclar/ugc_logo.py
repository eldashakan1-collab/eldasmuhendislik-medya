import cv2,numpy as np
R='/home/claude/eldasmuhendislik-medya/'
L=cv2.imread(R+'marka/logo-siyah-r2.png',cv2.IMREAD_UNCHANGED)
def koy(img,q,u=(.27,.75),v=.41,oran=.60):
    H,W=1000,int(1000*oran); M=cv2.getPerspectiveTransform(np.float32([[0,0],[W,0],[W,H],[0,H]]),np.float32(q))
    w=(u[1]-u[0])*W; h=w*L.shape[0]/L.shape[1]; x0=u[0]*W; y0=v*H-h/2
    S=np.array([[w/L.shape[1],0,x0],[0,h/L.shape[0],y0],[0,0,1]])
    # onceden kucult (aliasing)
    k=.25; l=cv2.resize(L[:,:,3],None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    S2=S@np.diag([1/k,1/k,1])
    ss=3; a=cv2.warpPerspective(l,np.diag([ss,ss,1.])@M@S2,(img.shape[1]*ss,img.shape[0]*ss),flags=cv2.INTER_AREA)
    a=cv2.resize(a,(img.shape[1],img.shape[0]),interpolation=cv2.INTER_AREA)
    a=cv2.GaussianBlur(a,(0,0),.7).astype(np.float32)[...,None]/255*.9
    return (img*(1-a)+np.array([34,30,30],np.float32)*a).astype(np.uint8)
if __name__=='__main__':
    b0=cv2.imread('/tmp/B0ham.png')[:,:,:3]; o=np.array([230,1320])
    m=np.zeros(b0.shape[:2],np.uint8); cv2.rectangle(m,(230+84,1320+26),(230+152,1320+178),255,-1)
    # alttaki boru flansini koru
    b0=cv2.inpaint(b0,m,9,cv2.INPAINT_TELEA)
    b0=koy(b0,np.array([[165,262],[472,200],[478,990],[182,1193]])+o)
    b1=cv2.imread('/tmp/B1ham.png')[:,:,:3]; o=np.array([180,240])
    m=np.zeros(b1.shape[:2],np.uint8); cv2.fillPoly(m,[np.array([[188,1027],[335,1020],[523,1007],[523,1022],[335,1036],[188,1042]])+o],255); al=cv2.GaussianBlur(m,(0,0),1.2)[...,None]/255.; b1=(b1*(1-al)+cv2.blur(np.roll(b1,-20,axis=0),(9,3))*.93*al).astype(np.uint8)
    b1=koy(b1,np.array([[175,47],[515,180],[520,1004],[187,1024]])+o)
    for n,b in(('B0',b0),('B1',b1)):
        cv2.imwrite('/tmp/'+n+'.png',b)
        h=b.shape[1]*7//4; y=(b.shape[0]-h)//2; c=cv2.resize(b[y:y+h],(1080,1890),interpolation=cv2.INTER_AREA)
        cv2.imwrite(R+'reels/ugc/ham/%s.jpg'%n,c,[1,95])
    cv2.imwrite('/tmp/c.png',np.hstack([b0[1300:2540,200:800],b1[230:1470,170:770]]))
