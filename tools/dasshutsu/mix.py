# 声(voice.raw int16 24kHz mono + lens.json)・環境音・足音・ピッ・ラストの音を合わせて mix.wav を作る
import json,numpy as np,wave
SR=24000
P=json.load(open('plan.json'));L=json.load(open('lens.json'))
v=np.frombuffer(open('voice.raw','rb').read(),dtype=np.int16).astype(np.float32)/32768
seg=[];o=0
for n in L:seg.append(v[o:o+n]);o+=n
T=sum(s['dur'] for s in P);N=int(T*SR)+SR;out=np.zeros(N,np.float32)
w=wave.open('amb.wav');a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
if w.getnchannels()==2:a=a[::2]
if w.getframerate()!=SR:a=np.interp(np.arange(0,len(a),w.getframerate()/SR),np.arange(len(a)),a)
out+=np.resize(a,N)*0.35
def add(x,t,g=1.0):
    i=int(t*SR);x=x[:N-i];out[i:i+len(x)]+=x*g
def beep(f=1400,d=0.07):
    t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*20)*0.35
def step():
    t=np.arange(int(0.09*SR))/SR;return np.random.randn(len(t))*np.exp(-t*60)*0.25
s=0
for sh in P:
    if sh.get('voice') is not None and sh['voice']<len(seg):add(seg[sh['voice']],s+0.12)
    nm=sh['shot']
    if nm in('walk1','walk2','climb','through','enter2','door2','buckets','enter3','door3','shapes','empty','out3','enter4','door4','out4','enter5','door5','bottles','out5','enter6','door6','board','out6','enter7','door7','lines','out7','enter8','door8','clocks','out8','enter9','door9','cords','photo','out9','enter10','door10','paper','out10','enter11','door11','cal'):
        k=0
        while k*0.45<sh['dur']-0.2:add(step(),s+k*0.45);k+=1
    if nm.startswith('keypad'):
        for k in range(4):add(beep(1300+k*90),s+0.3+k*0.22)
        if nm=='keypad':add(beep(300,0.4),s+1.3,0.8)
    if nm.startswith('type'):
        for k in range(4):add(beep(1300+k*90),s+0.3+k*0.35)
        add(beep(1800,0.25),s+2.2,0.9)
    if nm.startswith('open'):
        t=np.arange(int(1.6*SR))/SR;add(np.sin(2*np.pi*(90+40*t)*t)*np.random.rand(len(t))*0.25*np.exp(-t*1.2),s+0.5)
    if nm=='knock':
        for k in range(3):
            t=np.arange(int(0.12*SR))/SR;add(np.sin(2*np.pi*120*t)*np.exp(-t*40)*0.9+np.random.randn(len(t))*np.exp(-t*80)*0.3,s+1.0+k*0.38)
    if nm=='up':
        for k in range(5):add(step()*1.6,s+0.4+k*0.5)
    if sh.get('end') or sh.get('big')=='つづく':
        t=np.arange(int(1.2*SR))/SR;add(np.sin(2*np.pi*55*t)*np.exp(-t*2.5)*0.6,s)
    s+=sh['dur']
out=np.clip(out,-1,1);w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close();print('mix',T)
