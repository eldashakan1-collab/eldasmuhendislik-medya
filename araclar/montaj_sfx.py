import sys,subprocess,numpy as np,wave
sys.path.insert(0,'araclar');import sfx
SR=48000;N=int(25.8*SR);bus=np.zeros(N,np.float32)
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
S('pop',.05,.6);S('click',1.35,1.2)
koy(kes('matkap',5.5,7.2,.55),1.62);koy(kes('matkap',8.9,10.2,.4)[:int(.6*SR)],2.4);koy(kes('takma',1.05,2.2,.5),3.15)
S('whoosh',3.7,2.0);koy(kes('takma',.9,2.2,.45),4.05)
koy(kes('matkap',5.5,7.2,.5)[:int(.55*SR)],5.1);koy(kes('matkap',6.0,7.2,.5)[:int(.45*SR)],5.85)
koy(kes('takma',1.05,2.6,.95),6.28);koy(kes('matkap',9.2,10.2,.4),6.65)
for t,a in((7.25,2.0),(7.6,4.0),(10.55,6.2),(11.3,7.4),(14.3,5.4),(15.1,2.0)):koy(kes('boru',a,a+1.0,.5),t);S('flow',t,.7)
for t in(8.6,8.85,9.3,10.9,11.6,12.0,15.97,16.17,16.47,17.75):S('click',t,1.9)
for t in(8.6,8.85,9.3,15.97,16.17,16.47):S('pop',t,.5)
S('whoosh',12.05,1.2);koy(kes('takma',1.05,2.2,.6),12.25);koy(kes('matkap',9.2,9.7,.22),12.42);S('flow',12.65,.9);S('click',13.55,2.0)
S('whoosh',17.1,1.4);koy(kes('takma',1.05,2.4,.7),17.48);S('ignite',18.0,1.0)
S('whoosh',19.4,1.2);S('chime',19.9,1.1);S('ding',20.95,.8);S('whoosh',22.15,1.0)
bus=np.tanh(bus);w=wave.open('/tmp/m2b-sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((bus*32000).astype('<i2').tobytes());w.close()
