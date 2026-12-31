import sys,subprocess,numpy as np,wave
sys.path.insert(0,'araclar');import sfx
SR=48000;N=int(21.5*SR);bus=np.zeros(N,np.float32)
def yuk(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'reels/montaj-2b/ham/{f}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
D={k:yuk(k) for k in('matkap','takma','boru')}
def kes(k,a,b,tepe):
    x=D[k][int(a*SR):int(b*SR)].copy();f=int(.03*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x/np.abs(x).max()*tepe
def koy(x,t):
    i=int(t*SR);x=x[:N-i];bus[i:i+len(x)]+=x
def S(k,t,g):
    x=np.asarray(sfx.sound(k),np.float32)
    if sfx.SR!=SR:x=np.interp(np.arange(0,len(x),sfx.SR/SR),np.arange(len(x)),x).astype(np.float32)
    koy(x*g,t)
S('pop',.05,.6);S('whoosh',1.2,2.0)
koy(kes('takma',.9,2.2,.45),1.55)
koy(kes('matkap',5.5,7.2,.5)[:int(.55*SR)],2.6);koy(kes('matkap',6.0,7.2,.5)[:int(.45*SR)],3.35)
koy(kes('takma',1.05,2.6,.95),3.78);koy(kes('matkap',9.2,10.2,.4),4.15)
for t,a in((4.75,2.0),(5.4,4.0),(6.8,6.2),(7.6,7.4),(10.55,5.4),(11.4,2.0)):koy(kes('boru',a,a+1.0,.5),t);S('flow',t,.7)
for t in(5.75,6.3,7.2,7.85,8.35,12.3):S('click',t,1.6)
S('whoosh',8.35,1.2);koy(kes('takma',1.05,2.2,.6),8.55);koy(kes('matkap',9.2,9.7,.22),8.75);S('flow',9.0,.9);S('click',9.9,2.0)
S('whoosh',12.9,1.4);koy(kes('takma',1.05,2.4,.7),13.28);S('ignite',13.8,1.0)
S('whoosh',15.2,1.2);S('chime',15.7,1.1);S('ding',16.8,.8);S('whoosh',18.15,1.0)
bus=np.tanh(bus);w=wave.open('/tmp/m2b-sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((bus*32000).astype('<i2').tobytes());w.close()
