import asyncio,json,sys,base64,subprocess
from playwright.async_api import async_playwright
FPS=30
J=json.load(open('plan.json'))  # [{shot,dur,cap,big?}]
A=int(sys.argv[1]);B=int(sys.argv[2]);OUT=sys.argv[3]
OV=r"""
window.O=document.createElement('canvas');O.width=1080;O.height=1920;
window.GR=[0,1,2,3].map(k=>{const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const id=g.createImageData(540,960);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=22;}g.putImageData(id,0,0);return c;});
const F='"Noto Sans CJK JP",sans-serif';
function T2(g,t,x,y,sz,col){g.font=`900 ${sz}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#000';g.lineWidth=sz*0.24;g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);}
window.FR=(P,t)=>{let s=0,i=0;for(;i<P.length;i++){if(t<s+P[i].dur)break;s+=P[i].dur;}if(i>=P.length)i=P.length-1;const sh=P[i],rel=t-s,p=rel/sh.dur;
 const src=SHOT(sh.shot,p,t);const g=O.getContext('2d');g.drawImage(src,0,0);
 const vg=g.createRadialGradient(540,900,300,540,960,1250);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.75)');g.fillStyle=vg;g.fillRect(0,0,1080,1920);g.drawImage(GR[Math.floor(t*30)%4],0,0,1080,1920);
 if(i===0&&rel<0.6){g.fillStyle=`rgba(0,0,0,${1-rel/0.6})`;g.fillRect(0,0,1080,1920);}
 if(sh.cap){const L=sh.cap.split('／');L.forEach((l,k)=>T2(g,l,540,(sh.capY||1240)+(k-(L.length-1)/2)*100,82,'#FFE14D'));}
 if(sh.end){g.fillStyle='rgba(0,0,0,0.65)';g.fillRect(0,0,1080,1920);T2(g,'4ケタ、わかった？',540,560,84,'#fff');T2(g,'わかったら、コメントで',540,700,84,'#FFE14D');T2(g,'正解が出たら',540,1180,64,'#fff');T2(g,'次回、ドアが開く',540,1280,80,'#FFE14D');}
 if(sh.big){const q=Math.min(1,rel/0.25);g.save();g.globalAlpha=q;if(sh.big==='つづく'){g.fillStyle='rgba(0,0,0,0.6)';g.fillRect(0,0,1080,1920);T2(g,sh.big,540,900,140,'#fff');}else T2(g,sh.big,540,(sh.shot.startsWith('keypadQ')||sh.shot==='paperQ'||sh.shot==='calQ')?330:520,120,'#fff');g.restore();}
 return O.toDataURL('image/jpeg',0.9);};
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1080,'height':1920}); pg.on('pageerror',lambda e:print('E',e)); pg.on('console',lambda m:print('C',m.text) if m.type=='error' else None)
        await pg.goto('file://'+__import__('os').path.abspath('page.html')); await pg.wait_for_timeout(500)
        await pg.add_script_tag(content=OV)
        N=int(sum(x['dur'] for x in J)*FPS)
        if OUT=='pv':
            for t in [float(x) for x in sys.argv[4].split(',')]:
                d=await pg.evaluate("([P,t])=>FR(P,t)",[J,t]); open(f'pv_{t:05.1f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            await b.close(); return
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',OUT],stdin=subprocess.PIPE)
        for f in range(A,min(B,N)):
            d=await pg.evaluate("([P,t])=>FR(P,t)",[J,f/FPS]); ff.stdin.write(base64.b64decode(d.split(',')[1]))
        ff.stdin.close(); ff.wait(); await b.close()
asyncio.run(main())
