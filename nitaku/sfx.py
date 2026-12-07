# 効果音を mix.wav に足す。script.py の META['sfx'] = [{'line':4,'at':0.18,'type':'knock'}, ...]
# type: knock（ノック1回）/ creak（ギーッときしむ・その行の間ずっと）/ click（カチッ）/ step（足音1歩）/ hit（ドンッ）/ glass（ガラスがピシッ）
import json,wave,numpy as np
from script import META
tm=json.load(open('timing.json'));st,du=tm['starts'],tm['durs']
w=wave.open('mix.wav');SR=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;w.close();x=x.copy()
rng=np.random.default_rng(5)
def add(sig,at,a):
    i=int(at*SR);n=min(len(sig),len(x)-i)
    if n>0: x[i:i+n]+=sig[:n]*a
for e in META.get('sfx',[]):
    li=e['line'];t0=st[li]+du[li]*e.get('at',0);ty=e['type']
    if ty=='knock':
        n=int(0.25*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*95*tt)*np.exp(-tt*28)+0.6*rng.standard_normal(n)*np.exp(-tt*60),t0,0.55)
    elif ty=='hit':
        n=int(0.5*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*55*tt)*np.exp(-tt*9)+0.8*rng.standard_normal(n)*np.exp(-tt*35),t0,0.8)
    elif ty=='step':
        n=int(0.18*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*140*tt)*np.exp(-tt*40)+0.3*rng.standard_normal(n)*np.exp(-tt*80),t0,0.35)
    elif ty=='creak':
        n=int(min(du[li]-du[li]*e.get('at',0)+0.3,3.5)*SR);tt=np.arange(n)/SR;ph=np.cumsum(2*np.pi*(320+60*np.sin(tt*3))/SR)
        add(np.sign(np.sin(ph))*0.3*(0.5+0.5*np.sin(tt*40))*np.minimum(1,tt*3)*np.exp(-tt*0.4)*0.12,t0,1)
    elif ty=='click':
        m=int(0.02*SR);add(rng.standard_normal(m)*np.exp(-np.arange(m)/SR*300),t0,0.7)
    elif ty=='buzz':
        n=int(1.2*SR);tt=np.arange(n)/SR;add(np.sin(2*np.pi*160*tt)*(np.sin(2*np.pi*6*tt)>0)*0.4*(tt<0.45)+np.sin(2*np.pi*160*tt)*(np.sin(2*np.pi*6*tt)>0)*0.4*(tt>0.7),t0,0.5)
    elif ty=='rattle':
        for k in range(10):
            m=int(0.05*SR);add(rng.standard_normal(m)*np.exp(-np.arange(m)/SR*120),t0+k*0.17+rng.uniform(0,0.05),0.45)
    elif ty=='glass':
        n=int(0.4*SR);tt=np.arange(n)/SR;add((np.sin(2*np.pi*2400*tt)+np.sin(2*np.pi*3700*tt))*np.exp(-tt*12)*0.3+rng.standard_normal(n)*np.exp(-tt*50)*0.5,t0,0.5)
x/=max(1,np.abs(x).max()/0.97)
o=wave.open('mix.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((x*32767).astype(np.int16).tobytes());o.close();print('sfx ok',len(META.get('sfx',[])))
