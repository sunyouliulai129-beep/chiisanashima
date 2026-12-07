import json,subprocess,os,wave,numpy as np,asyncio,base64,sys
from script import L as LINES,CHARS
SR=48000;FPS=30;rng=np.random.default_rng(3)
lens=json.load(open('lens.json'))
w=wave.open('voice_all.wav');src=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
src=np.interp(np.arange(int(len(src)*2))/2,np.arange(len(src)),src).astype(np.float32)
out=[];starts=[];durs=[];t=0.5;out.append(np.zeros(int(t*SR),np.float32));p=0;vi=0
for i,l in enumerate(LINES):
    if l[0] in CHARS:
        n=lens[vi]*2;c=src[p:p+n];p+=n;vi+=1
    elif l[0]=='B':
        c=np.zeros(int((len(l[3]['write'].replace('\n',''))/12+1.1)*SR),np.float32)
    elif l[0]=='X':
        c=np.zeros(int(3.2*SR),np.float32)
    else:
        c=np.zeros(int(6.5*SR),np.float32)
    starts.append(t);durs.append(len(c)/SR);out.append(c);t+=len(c)/SR
    gap=0.12
    if l[3].get('bell'):gap=0.8
    if l[3].get('vanish') or l[3].get('roster'):gap=0.45
    if l[3].get('hold'):gap=0.6
    if l[3].get('timer'):gap=0.2
    out.append(np.zeros(int(gap*SR),np.float32));t+=gap
v=np.concatenate(out);T=len(v)/SR+1.0;v=np.pad(v,(0,int(1.0*SR)))
tm={'starts':starts,'durs':durs,'total':T};json.dump(tm,open('timing.json','w'))
N=len(v);x=np.arange(N)/SR
# 不穏なBGM：低いドローン＋オルゴール風のゆがんだメロディ
bgm=(np.sin(2*np.pi*55*x)*0.5+np.sin(2*np.pi*82.4*x+np.sin(x*0.7))*0.3)*(0.6+0.4*np.sin(x*0.5))
mel=[659.3,622.3,587.3,523.3,493.9,523.3,440,415.3]
for k,tt in enumerate(np.arange(0.5,T,0.9)):
    f=mel[k%len(mel)];i0=int(tt*SR);n=min(int(1.5*SR),N-i0);xx=np.arange(n)/SR
    bgm[i0:i0+n]+=np.sin(2*np.pi*f*xx)*np.exp(-xx*3)*0.35+np.sin(2*np.pi*f*2.01*xx)*np.exp(-xx*6)*0.1
bgm/=np.max(np.abs(bgm));bgm*=0.05
sfx=np.zeros(N,np.float32)
def add(sig,at,amp=1):
    i0=int(at*SR);n=min(len(sig),N-i0)
    if n>0:sfx[i0:i0+n]+=sig[:n]*amp
for i,l in enumerate(LINES):
    s=starts[i];d=durs[i]
    if l[0]=='B':  # チョークのカツカツ音
        for tt in np.arange(s,s+d-1.1,1/12):
            n=int(0.05*SR);add(rng.standard_normal(n)*np.exp(-np.arange(n)/SR*90)*rng.uniform(0.5,1),tt,0.12)
        bgm[int(s*SR):int((s+d)*SR)]*=0.5
    if l[3].get('bell'):  # チャイム
        for k,f in enumerate([659.3,523.3,587.3,392.0]):
            n=int(1.6*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*f*xx)*np.exp(-xx*1.5),s+k*0.45,0.12)
    if i>0 and LINES[i-1][3].get('vanish'):  # 消えた瞬間：音が止まる
        bgm[int((s-0.6)*SR):int((s+d+0.4)*SR)]*=0.0;n=int(2.5*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*40*xx)*np.exp(-xx*1.2),s-0.1,0.4)
    if l[3].get('roster') and LINES[i-1][0]=='T':
        n=int(1.2*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*(900-500*xx)*xx)*np.exp(-xx*3),s+0.3,0.05)
    if l[3].get('timer'):  # 時計の音
        ci=[k for k,x in enumerate(LINES) if x[0] in 'CX'][0]
        for tt in np.arange(s,starts[ci],0.5):
            n=int(0.03*SR);add(rng.standard_normal(n)*np.exp(-np.arange(n)/SR*200),tt,0.15)
    if l[3].get('hook'):
        n=int(1.8*SR);xx=np.arange(n)/SR;add((np.sin(2*np.pi*55*xx)+0.5*np.sin(2*np.pi*58*xx))*np.exp(-xx*1.5),s,0.35)
    if l[3].get('r3'):
        n=int(2.0*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*(200+300*xx)*xx)*np.exp(-xx*1.2)*0.5+rng.standard_normal(n)*0.05*np.exp(-xx*2),s,0.2)
    if l[0] in 'CX':
        n=int(0.8*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*880*xx)*np.exp(-xx*5)+np.sin(2*np.pi*1318*xx)*np.exp(-xx*5)*0.6,s,0.1)
# 教室のざわざわ（消えた瞬間に止まる）
VI=[k for k,x in enumerate(LINES) if x[3].get('vanish')]
if VI:
  vi=VI[0];b0=int(starts[1]*SR);b1=int(starts[vi]*SR)
  nz=rng.standard_normal(b1-b0).astype(np.float32);
  for _ in range(3): nz=np.convolve(nz,np.ones(24)/24,'same')
  env=0.5+0.5*np.sin(np.arange(b1-b0)/SR*2.3)*np.sin(np.arange(b1-b0)/SR*0.7+1)
  amb=np.zeros(N,np.float32);amb[b0:b1]=nz*env*0.9;amb[b1-int(0.05*SR):b1]*=np.linspace(1,0,int(0.05*SR))
  amb[b0:b0+SR]*=np.linspace(0,1,SR);sfx+=amb
# 心臓の音（カウントダウン中）
TI=[k for k,x in enumerate(LINES) if x[3].get('timer')];ci=[k for k,x in enumerate(LINES) if x[0] in 'CX'][0]
tt=starts[TI[0]] if TI else 1e9
ti=TI[0] if TI else 0
while tt<starts[ci]:
    pr=(tt-starts[ti])/(starts[ci]-starts[ti]);per=0.95-0.4*pr
    for off,a in [(0,1),(0.16,0.7)]:
        n=int(0.18*SR);xx=np.arange(n)/SR;add(np.sin(2*np.pi*48*xx)*np.exp(-xx*22),tt+off,0.5*a)
    tt+=per
bgm[:int(SR)]*=np.linspace(0,1,SR);bgm[-2*SR:]*=np.linspace(1,0,2*SR)
mix=v+bgm+sfx;mix/=max(1.0,np.max(np.abs(mix))/0.97)
ww=wave.open('mix.wav','wb');ww.setnchannels(1);ww.setsampwidth(2);ww.setframerate(SR);ww.writeframes((mix*32767).astype(np.int16).tobytes());ww.close()
print('audio',round(T,1),flush=True)
if '--audio-only' in sys.argv: sys.exit()
from ep import build;ep=build()
NF=int(round(T*FPS));A=int(sys.argv[2]) if len(sys.argv)>3 else 0;B=min(NF,int(sys.argv[3])) if len(sys.argv)>3 else NF;OUT=sys.argv[4] if len(sys.argv)>4 else 'video_only.mp4'
from playwright.async_api import async_playwright
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',OUT],stdin=subprocess.PIPE)
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file://'+os.path.abspath('render.html'))
        await pg.evaluate('([e,t])=>setup(e,t)',[ep,tm])
        for k in range(A,B):
            d=await pg.evaluate('([t])=>shot(t,0.88)',[k/FPS]);ff.stdin.write(base64.b64decode(d.split(',',1)[1]))
            if k%600==0: print(OUT,'frame',k,'/',B,flush=True)
        await br.close()
asyncio.run(main())
ff.stdin.close();ff.wait()
if OUT!='video_only.mp4': sys.exit()
subprocess.run(['ffmpeg','-v','error','-y','-i','video_only.mp4','-i','mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart','rule_s1p1.mp4'],check=True)
print('done')
