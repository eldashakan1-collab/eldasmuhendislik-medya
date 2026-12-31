"""Ağır çekim / zaman eğrisi için ara kare üretir (RIFE, işlemcide ~2 sn/kare, kredi yok).
Kullanım: <torch ortamı>/python araclar/ara_kare.py <girdi_klasor> <plan.json> <cikti_klasor> <vsrife_klasoru>
plan: [11.0, 11.9, …] her çıktı karesi için kaynak kare (1 tabanlı, ondalıklı; geri sarma olur). Girdi: 001.png, 002.png …
Kurulum: uv venv v; uv pip install --index-url https://download.pytorch.org/whl/cpu torch; uv pip install numpy opencv-python-headless;
pypi vsrife 2.0.0 tekerleğini aç (ağırlık içinde: vsrife/flownet.pkl), klasörünü son parametre ver."""
import sys,types,importlib.util,json,os,time
import numpy as np,torch,cv2
P=os.path.abspath(sys.argv[4])
pk=types.ModuleType('vr'); pk.__path__=[P]; sys.modules['vr']=pk
def yuk(n):
    s=importlib.util.spec_from_file_location('vr.'+n,f'{P}/{n}.py'); m=importlib.util.module_from_spec(s); sys.modules['vr.'+n]=m; s.loader.exec_module(m); return m
yuk('warplayer');yuk('refine');IF=yuk('IFNet_HDv3')
torch.set_num_threads(2); torch.set_grad_enabled(False)
net=IF.IFNet(torch.device('cpu')); w=torch.load(P+'/flownet.pkl',map_location='cpu',weights_only=True)
print(net.load_state_dict({k.replace('module.',''):v for k,v in w.items()},False)); net.eval()
def T(im):
    h,w=im.shape[:2]; ph,pw=(-h)%32,(-w)%32
    x=torch.from_numpy(im[:,:,::-1].copy()).permute(2,0,1)[None].float()/255
    return torch.nn.functional.pad(x,(0,pw,0,ph),mode='replicate'),h,w
def ara(a,b,t,olcek=1.0,ens=True):
    A,h,w=T(a);B,_,_=T(b)
    _,_,m=net(torch.cat((A,B),1),t,[8/olcek,4/olcek,2/olcek,1/olcek],ensemble=ens)
    o=(m[3][0].clamp(0,1)*255).round().byte().permute(1,2,0).numpy()[:h,:w,::-1]
    return o.copy()
if __name__=='__main__':
    g,pl,c=sys.argv[1:4]; os.makedirs(c,exist_ok=True); pl=json.load(open(pl)); kes={}
    def oku(i):
        if i not in kes:
            if len(kes)>6: kes.clear()
            kes[i]=cv2.imread(f'{g}/{i:03d}.png')
        return kes[i]
    t0=time.time()
    for n,x in enumerate(pl):
        i=int(np.floor(x+1e-6)); f=x-i
        im=oku(i) if f<.02 else oku(i+1) if f>.98 else ara(oku(i),oku(i+1),float(f))
        cv2.imwrite(f'{c}/{n+1:03d}.png',im,[cv2.IMWRITE_PNG_COMPRESSION,1])
        if n%10==0: print(n,round(x,2),round(time.time()-t0,1),flush=True)
