"""UGC takma sahnesinin hız eğrisi (r5, 31.12): kaldırma tek yönlü ve akıcı; ağır başlar, geri inmez, havada durmaz.
Kullanım: python3 araclar/ugc_zaman.py <plan.json>  → araclar/ara_kare.py için 138 karelik (4,6 sn, 30 fps) plan.
kf: kaynak kare (B.mp4), kr: o karede oynatma hızı (kaynak kare/sn; 24 = doğal hız)."""
import json,sys,numpy as np
from scipy.interpolate import PchipInterpolator
kf=[8,18,22,26,32,40,46,54,62,70,107]; kr=[23,23,19.5,16,15.5,16.5,17.5,20,23,24,24]
r=PchipInterpolator(kf,kr); f=np.arange(8,107,.01); t=np.concatenate([[0],np.cumsum(.01/r(f[:-1]+.005))])
pl=np.interp(np.arange(138)/30,t,f); assert (np.diff(pl)>0).all()      # asla geri sarma
json.dump([round(float(x),3) for x in pl],open(sys.argv[1],'w')); print('son kare',round(float(pl[-1]),1))
