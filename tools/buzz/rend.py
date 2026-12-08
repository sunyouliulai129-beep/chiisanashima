import asyncio,json,sys,base64,subprocess
from playwright.async_api import async_playwright
FPS=30
SHOTS=[
 ('town',1.3,'empty',None,None),
 ('town',2.2,'after',None,None),
 ('desert',2.3,'names',None,None),
 ('newlandW',1.4,'tour','11日目','海をうめて牧場'),
 ('streetW',1.4,'tour','12日目','屋台通り'),
 ('isleW',1.4,'tour','13日目','となりの島'),
 ('nestW',1.4,'tour','14日目','灯台に白い鳥'),
 ('rockW',1.6,'tour','15日目','鳥たちの島'),
 ('top',3.6,'end',None,None),
]
A=int(sys.argv[1]) if len(sys.argv)>1 else 0; B=int(sys.argv[2]) if len(sys.argv)>2 else 10**9; OUT=sys.argv[3] if len(sys.argv)>3 else 'out.mp4'
JS=r"""
window.SETUP=(shots,subs)=>{window.SH=shots;window.SUBS=subs;
 window.ST=Island3D.GL.stage(EP,1080,1920);
 const E0={cams:EP.cams,residents:[],tags:false,heroAct:'idle'};window.ST0=Island3D.GL.stage(E0,1080,1920);
 window.O=document.createElement('canvas');O.width=1080;O.height=1920;return 1;};
const F='"Noto Sans CJK JP",sans-serif';
function T(c,t,x,y,sz,col,w=900,st='#1b2a33',sw){c.font=`${w} ${sz}px ${F}`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=st;c.lineWidth=sw||sz*0.2;c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y);}
const ez=x=>{x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,3)};
window.FR=(t)=>{let s=0,i=0;for(;i<SH.length;i++){if(t<s+SH[i][1])break;s+=SH[i][1];}if(i>=SH.length)i=SH.length-1;
 const [cam,du,kind,a,b]=SH[i],rel=t-s,p=rel/du;const c=Object.assign({},EP.cams[cam]);
 if(kind==='after'){c.orbit=0.35;c.dolly=0.12}else if(kind==='empty'){c.orbit=0.1;c.dolly=0.04}else if(kind==='end'){c.orbit=0.5;c.dolly=-0.08}else if(kind==='names'){c.orbit=0.18;c.dolly=0.1}else{c.orbit=0.22;c.dolly=0.16;c.noTags=true}
 const src=(kind==='empty'?ST0:ST).frame(c,kind==='after'?p*0.6+0.2:p,t);const g=O.getContext('2d');g.drawImage(src,0,0);
 // pop-in scale on cut
 if(kind==='tour'||kind==='after'||kind==='names'){const k=Math.max(0,1-rel/0.18);if(k>0){g.save();g.globalAlpha=k*0.55;g.fillStyle='#fff';g.fillRect(0,0,1080,1920);g.restore();}}
 if(kind==='empty'){T(g,'何もない島が',540,470,112,'#fff');T(g,'島民 0人',540,1300,56,'#fff');}
 if(kind==='after'){const q=ez(rel/0.25);g.save();g.translate(540,470);g.scale(0.6+0.4*q,0.6+0.4*q);T(g,'15日で',0,-70,96,'#fff');T(g,'こうなった',0,60,128,'#FFE14D');g.restore();
   T(g,'ぜんぶ、コメント欄が決めた',540,1260,50,'#fff');const n=Math.round(SUBS*ez(rel/1.6));T(g,`島民 ${n}人`,540,1350,64,'#fff');}
 if(kind==='names'){const q=ez(rel/0.25);g.save();g.globalAlpha=q;T(g,'名前がある人は',540,1130,72,'#fff');T(g,'ぜんぶ本物の',540,1235,92,'#FFE14D');T(g,'コメントした人',540,1345,92,'#FFE14D');g.restore();}
 if(kind==='tour'){const q=ez(rel/0.2);g.save();g.translate(540,420);g.scale(0.7+0.3*q,0.7+0.3*q);
   g.font=`900 54px ${F}`;const w=g.measureText(a).width+56;g.fillStyle='#FF6B3D';g.beginPath();g.roundRect(-w/2,-130,w,76,38);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(a,0,-91);
   T(g,b,0,10,b.length>5?92:124,'#fff');g.restore();
   // progress dots
   const tours=SH.filter(x=>x[2]==='tour');const k=tours.indexOf(SH[i]);for(let j=0;j<tours.length;j++){g.fillStyle=j<=k?'#FFE14D':'rgba(255,255,255,0.45)';g.beginPath();g.arc(540+(j-(tours.length-1)/2)*44,1440,j===k?13:9,0,7);g.fill();}}
 if(kind==='end'){const q=ez(rel/0.3);g.save();g.globalAlpha=q;g.fillStyle='rgba(10,30,50,0.35)';g.fillRect(0,0,1080,1920);g.restore();
   T(g,'16日目は',540,520,96,'#fff');T(g,'きみのコメントで',540,660,104,'#FFE14D');T(g,'決まる',540,790,120,'#FFE14D');
   if(rel>0.9){const q2=ez((rel-0.9)/0.3);g.save();g.globalAlpha=q2;T(g,'コメントすると',540,1230,58,'#fff');T(g,'きみも島に住める',540,1320,64,'#fff');g.restore();}}
 return O.toDataURL('image/jpeg',0.9);};
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(); pg.on('pageerror',lambda e:print('E',e))
        await pg.goto('file:///home/claude/islebuzz/r.html'); await pg.wait_for_timeout(300)
        await pg.add_script_tag(content=JS)
        await pg.evaluate("([s,n])=>SETUP(s,n)",[SHOTS,252])
        tot=sum(s[1] for s in SHOTS); N=int(tot*FPS)
        if OUT.endswith('.jpg') or OUT=='pv':
            for t in [float(x) for x in sys.argv[4].split(',')]:
                d=await pg.evaluate("t=>FR(t)",t); open(f'pv_{t:05.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            await b.close(); return
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',OUT],stdin=subprocess.PIPE)
        for f in range(A,min(B,N)):
            d=await pg.evaluate("t=>FR(t)",f/FPS); ff.stdin.write(base64.b64decode(d.split(',')[1]))
            if f%60==0: print(OUT,f,N,flush=True)
        ff.stdin.close(); ff.wait(); await b.close()
asyncio.run(main())
