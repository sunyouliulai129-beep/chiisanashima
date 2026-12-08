import numpy as np,wave
SR=48000;T=16.6;N=int(SR*T);L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(3)
def add(sig,t0,g=1.0,pan=0.0):
    i=int(t0*SR);n=min(len(sig),N-i)
    if n<=0:return
    L[i:i+n]+=sig[:n]*g*(1-pan)*0.5*2**0.5; R[i:i+n]+=sig[:n]*g*(1+pan)*0.5*2**0.5
def env(n,a,d):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
f=lambda m:440*2**((m-69)/12)
def pluck(m,dur=0.35):
    n=int(dur*SR);t=np.arange(n)/SR;w=np.sin(2*np.pi*f(m)*t)+0.35*np.sin(4*np.pi*f(m)*t)+0.12*np.sin(6*np.pi*f(m)*t)
    return w*env(n,0.004,0.13)
def kick():
    n=int(0.35*SR);t=np.arange(n)/SR;fr=50+90*np.exp(-t*30);ph=2*np.pi*np.cumsum(fr)/SR;return np.sin(ph)*np.exp(-t*9)
def hat():
    n=int(0.06*SR);x=rng.standard_normal(n);x=np.diff(np.r_[0,x]);return x*np.exp(-np.arange(n)/SR*70)*0.5
def bass(m,dur):
    n=int(dur*SR);t=np.arange(n)/SR;w=np.sign(np.sin(2*np.pi*f(m)*t))*0.3+np.sin(2*np.pi*f(m)*t)*0.7;return w*env(n,0.005,dur*0.6)
# intro 0-1.3: soft pad + clock ticks rising
n=int(1.3*SR);t=np.arange(n)/SR
pad=sum(np.sin(2*np.pi*f(m)*t) for m in (60,64,67))*np.minimum(1,t/0.3)*0.12
add(pad,0,1.0)
for k in range(6):
    tk=np.sin(2*np.pi*2400*np.arange(int(0.02*SR))/SR)*np.exp(-np.arange(int(0.02*SR))/SR*300)*0.25
    add(tk,0.1+k*0.2,1.0,0.3 if k%2 else -0.3)
# riser
n=int(0.6*SR);t=np.arange(n)/SR;x=rng.standard_normal(n)
from numpy.fft import rfft,irfft
add(x*(t/0.6)**2*0.25,0.7)
# drop at 1.3
n=int(1.2*SR);t=np.arange(n)/SR;add(np.sin(2*np.pi*(45+60*np.exp(-t*6))*t)*np.exp(-t*2.5)*0.9,1.3)
add(rng.standard_normal(int(0.5*SR))*np.exp(-np.arange(int(0.5*SR))/SR*8)*0.18,1.3)
# groove from 1.3 at beat 0.4667
B=1.4/3;start=1.3;prog=[(60,[60,64,67,72]),(55,[59,62,67,71]),(57,[57,60,64,69]),(53,[57,60,65,69])]
nb=int((T-start)/B)
for k in range(nb):
    tb=start+k*B; bar=(k//4)%4; root,ch=prog[bar]
    if tb>T-0.5:break
    end_soft=0.6 if tb>13.0 else 1.0
    add(kick(),tb,0.8*end_soft)
    add(hat(),tb+B/2,0.35*end_soft,0.4)
    if k%4 in(1,3): add(rng.standard_normal(int(0.12*SR))*np.exp(-np.arange(int(0.12*SR))/SR*25)*0.22*end_soft,tb,1.0,-0.1)
    add(bass(root-12,B*0.9),tb,0.35*end_soft)
    for j in range(2):
        m=ch[(k*2+j)%4]+12
        add(pluck(m),tb+j*B/2,0.16*end_soft,0.35 if j else -0.35)
# pops on cuts
for tc in [3.5,5.8,7.2,8.6,10.0,11.4,13.0]:
    n=int(0.12*SR);t=np.arange(n)/SR;add(np.sin(2*np.pi*(900+1400*t*8)*t)*np.exp(-t*40)*0.35,tc)
    add(rng.standard_normal(int(0.25*SR))*np.linspace(1,0,int(0.25*SR))**2*0.08,tc-0.12)
# final chime
for j,m in enumerate([72,76,79,84]):add(pluck(m,1.2)*1.0,15.2+j*0.09,0.22)
mx=max(abs(L).max(),abs(R).max());L/=mx/0.9;R/=mx/0.9
fade=np.ones(N);fade[-int(0.3*SR):]=np.linspace(1,0,int(0.3*SR));L*=fade;R*=fade
w=wave.open('music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.stack([L,R],1)*32767).astype('<i2').tobytes());w.close();print('ok')
