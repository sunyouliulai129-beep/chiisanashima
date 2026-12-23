// 地下室：リアル寄りの3D（three r149）
const T=THREE;const W=1080,H=1920;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=0.9;
document.body.appendChild(R.domElement);
const SC=new T.Scene();SC.background=new T.Color('#050506');SC.fog=new T.FogExp2('#0a0908',0.09);
const CAM=new T.PerspectiveCamera(50,W/H,0.02,60);
function noiseTex(base,var_,n=512,spots=0,seed=1){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,n,n);
 let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
 const id=g.getImageData(0,0,n,n);for(let i=0;i<id.data.length;i+=4){const v=(rnd()-0.5)*var_;id.data[i]+=v;id.data[i+1]+=v;id.data[i+2]+=v;}g.putImageData(id,0,0);
 for(let k=0;k<spots;k++){g.fillStyle=`rgba(${20+rnd()*30|0},${18+rnd()*25|0},${12+rnd()*20|0},${0.05+rnd()*0.12})`;g.beginPath();g.ellipse(rnd()*n,rnd()*n,5+rnd()*60,5+rnd()*40,rnd()*3,0,7);g.fill();}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t;}
const concrete=noiseTex('#6f6d68',12,512,0,3);concrete.repeat.set(1,1);
(()=>{const c=concrete.image,g=c.getContext('2d');for(let k=0;k<26;k++){const x=Math.random()*512,w=6+Math.random()*30,h=60+Math.random()*260;const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(40,34,26,0.18)');gr.addColorStop(1,'rgba(40,34,26,0)');g.fillStyle=gr;g.fillRect(x,0,w,h);}
 const gr=g.createLinearGradient(0,512,0,380);gr.addColorStop(0,'rgba(30,26,20,0.35)');gr.addColorStop(1,'rgba(30,26,20,0)');g.fillStyle=gr;g.fillRect(0,380,512,132);concrete.needsUpdate=true;})();
const concreteB=noiseTex('#808080',40,512,0,7);concreteB.repeat.set(4,4);concreteB.encoding=T.LinearEncoding;
const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.85},o));
const mesh=(geo,mat,x,y,z,p=SC)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m;};
const wallM=new T.MeshStandardMaterial({map:concrete,bumpMap:concreteB,bumpScale:0.004,roughness:0.95});
// 部屋 4x5、天井2.5
const RW=4,RD=5,RH=4.3;
const floor=mesh(new T.PlaneGeometry(RW,RD),new T.MeshStandardMaterial({map:noiseTex('#4a4743',14,512,0,9),bumpMap:concreteB,bumpScale:0.004,roughness:0.9}),0,0,0);floor.rotation.x=-Math.PI/2;
const ceil=mesh(new T.PlaneGeometry(RW,RD),wallM,0,RH,0);ceil.rotation.x=Math.PI/2;
const wN=mesh(new T.PlaneGeometry(RW,RH),wallM,0,RH/2,-RD/2);
const wS=mesh(new T.PlaneGeometry(RW,RH),wallM,0,RH/2,RD/2);wS.rotation.y=Math.PI;
const wW=mesh(new T.PlaneGeometry(RD,RH),wallM,-RW/2,RH/2,0);wW.rotation.y=Math.PI/2;
const wE=mesh(new T.PlaneGeometry(RD,RH),wallM,RW/2,RH/2,0);wE.rotation.y=-Math.PI/2;
// 配管
const pipeM=M('#5a4a3c',{metalness:0.6,roughness:0.5});
for(const [y,z] of [[4.1,-2.4],[4.0,-2.35]]){const p=mesh(new T.CylinderGeometry(0.04,0.04,RW,16),pipeM,0,y,z);p.rotation.z=Math.PI/2;}
// 階段（北の壁ぞい、右へ上がる）とドア
const stepM=new T.MeshStandardMaterial({map:noiseTex('#6b665d',40,256,40,11),roughness:0.9});
for(let k=0;k<7;k++)mesh(new T.BoxGeometry(0.9,0.3*(k+1),0.28),stepM,1.45,0.15*(k+1),-0.5-k*0.28);mesh(new T.BoxGeometry(0.9,2.1,0.42),stepM,1.45,1.05,-2.29);
const DOOR=new T.Group();SC.add(DOOR);DOOR.position.set(1.45,3.08,-2.47);
mesh(new T.BoxGeometry(0.85,1.95,0.06),new T.MeshStandardMaterial({map:noiseTex('#46504f',22,256,30,21),metalness:0.6,roughness:0.6}),0,0,0,DOOR);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,DOOR);
for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,DOOR);
mesh(new T.BoxGeometry(0.06,0.16,0.02),M('#7d7b75',{metalness:0.9,roughness:0.3}),0.3,-0.05,0.04,DOOR);const KNOB=new T.Group();KNOB.position.set(0.3,-0.02,0.07);DOOR.add(KNOB);mesh(new T.CylinderGeometry(0.016,0.016,0.05,12),M('#8b8b86',{metalness:0.9,roughness:0.25}),0,0,0,KNOB).rotation.x=Math.PI/2;const lev=mesh(new T.CapsuleGeometry(0.013,0.1,4,8),M('#8b8b86',{metalness:0.9,roughness:0.25}),-0.055,0,0.025,KNOB);lev.rotation.z=Math.PI/2;
// 電球
const bulbG=new T.Group();SC.add(bulbG);bulbG.position.set(-0.3,RH,0.2);
mesh(new T.CylinderGeometry(0.006,0.006,1.4,6),M('#111'),0,-0.7,0,bulbG);
const BULB=mesh(new T.SphereGeometry(0.05,20,16),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),0,-1.44,0,bulbG);BULB.castShadow=false;
const LIGHT=new T.PointLight("#ffc27a",2.6,10,1.5);LIGHT.position.set(-0.3,RH-1.5,0.2);LIGHT.castShadow=true;LIGHT.shadow.mapSize.set(1024,1024);LIGHT.shadow.bias=-0.002;SC.add(LIGHT);
SC.add(new T.HemisphereLight('#2a2e38','#0e0c0a',0.18));
// 懐中電灯（スマホのライト）
const FL=new T.SpotLight('#e8f0ff',0,8,0.5,0.75,1.6);FL.castShadow=true;SC.add(FL);SC.add(FL.target);
// 壁のメモと線
function noteTex(){const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.font='700 64px "Noto Serif CJK JP",serif';g.save();g.translate(60,140);g.rotate(-0.03);g.fillText('3日目。',0,0);g.fillText('もう水がない。',0,100);g.font='700 52px "Noto Serif CJK JP",serif';g.fillText('上の足音に',0,240);g.fillText('返事をするな',0,320);g.restore();
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t;}
const NOTE=mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:noteTex(),roughness:0.95}),-1.985,1.25,0.9);NOTE.rotation.y=Math.PI/2;NOTE.rotation.z=0.04;
function tally(){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.strokeStyle='rgba(225,220,210,0.6)';g.lineWidth=5;g.lineCap='round';
 for(let k=0;k<17;k++){const x=30+k*26+Math.floor(k/5)*18,y=40+Math.random()*8;if(k%5===4){g.beginPath();g.moveTo(x-110,y+30);g.lineTo(x+6,y+120);g.stroke();}else{g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y+150);g.stroke();}}
 const t=new T.CanvasTexture(c);return t;}
const TAL=mesh(new T.PlaneGeometry(0.5,0.25),new T.MeshStandardMaterial({map:tally(),transparent:true,opacity:0.8,roughness:1}),-1.98,1.62,0.78);TAL.rotation.y=Math.PI/2;TAL.castShadow=false;
// がらくた
mesh(new T.BoxGeometry(0.5,0.4,0.4),M('#5b4630'),-1.5,0.2,-1.9);mesh(new T.BoxGeometry(0.4,0.3,0.35),M('#4e3c29'),-1.45,0.55,-1.85);
const bot=mesh(new T.CylinderGeometry(0.035,0.04,0.25,16),new T.MeshPhysicalMaterial({color:'#9fb8c0',transmission:0.6,roughness:0.15,transparent:true,opacity:0.6}),-1.2,0.125,0.4);bot.rotation.z=Math.PI/2;
const mat=mesh(new T.BoxGeometry(0.9,0.06,1.8),M('#3d3f36'),0.2,0.03,1.3);
// ほこり
const DOT=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return new T.CanvasTexture(c)})();
const DUST=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:'#d8c7a8',size:0.008,map:DOT,transparent:true,opacity:0.5,depthWrite:false}));
{const n=500,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-0.5)*3.5;a[i*3+1]=Math.random()*4.0;a[i*3+2]=(Math.random()-0.5)*4.5;}DUST.geometry.setAttribute('position',new T.BufferAttribute(a,3));}SC.add(DUST);
const FALL=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:'#bfb3a0',size:0.012,map:DOT,transparent:true,opacity:0.8,depthWrite:false}));
{const n=300,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=0.1+(Math.random()-0.5)*0.8;a[i*3+1]=RH-Math.random()*0.05;a[i*3+2]=0.9+(Math.random()-0.5)*0.8;}FALL.geometry.setAttribute('position',new T.BufferAttribute(a,3));FALL.userData.y0=a.slice();}SC.add(FALL);FALL.visible=false;
// 一人称の手とスマホ
const HAND=new T.Group();SC.add(CAM);const SKIN=new T.MeshPhysicalMaterial({color:'#d9a98a',roughness:0.55});
const PCV=document.createElement('canvas');PCV.width=540;PCV.height=1100;const PTX=new T.CanvasTexture(PCV);PTX.encoding=T.sRGBEncoding;
const PHONE=new T.Group();CAM.add(PHONE);PHONE.visible=false;
mesh(new T.BoxGeometry(0.072,0.008,0.15),M('#141518',{metalness:0.5,roughness:0.3}),0,0,0,PHONE);
const scr=mesh(new T.PlaneGeometry(0.066,0.142),new T.MeshBasicMaterial({map:PTX}),0,0.0045,0,PHONE);scr.rotation.x=-Math.PI/2;
function drawPhone(t){const g=PCV.getContext('2d');g.fillStyle='#0d1016';g.fillRect(0,0,540,1100);g.fillStyle='#fff';g.font='600 34px "Noto Sans CJK JP",sans-serif';g.textAlign='left';g.fillText('19:58',40,60);g.textAlign='right';g.fillText('圏外  12%',500,60);
 g.textAlign='center';g.font='300 150px "Noto Sans CJK JP",sans-serif';g.fillText('19:58',270,330);g.font='500 38px "Noto Sans CJK JP",sans-serif';g.fillStyle='#ff6b6b';g.fillText('SOSのみ',270,420);
 g.fillStyle='rgba(255,255,255,0.12)';g.beginPath();g.roundRect(40,520,460,130,28);g.fill();g.fillStyle='#fff';g.textAlign='left';g.font='600 32px "Noto Sans CJK JP",sans-serif';g.fillText('メッセージを送信できませんでした',70,600);PTX.needsUpdate=true;}
drawPhone(0);

function person(o){
  const g=new T.Group(),s=o.girl;
  const skin=M(o.skin,{roughness:0.6}),hair=M(o.hair,{roughness:0.45}),coat=M(o.coat||'#1E2840',{roughness:0.9}),white=M('#F2F2F0'),low=M(o.low),shoe=M('#2A1E18',{roughness:0.4}),tie=M(o.tie);
  // 脚
  const legs=[];
  for(const sx of[-1,1]){
    const lg=new T.Group();lg.position.set(sx*0.1,0.8,0);g.add(lg);legs.push(lg);
    mesh(new T.CapsuleGeometry(0.075,0.62,6,12),low,0,-0.37,0,lg);
    const sh=mesh(new T.CapsuleGeometry(0.06,0.12,6,10),shoe,0,-0.75,-0.05,lg);sh.rotation.x=Math.PI/2;
  }
  if(s){const sk=mesh(new T.CylinderGeometry(0.17,0.29,0.36,24,1,true),M('#3C4152',{side:T.DoubleSide}),0,0.72,0,g);}
  // 胴（ブレザー）
  const torso=mesh(new T.CylinderGeometry(0.17,s?0.16:0.18,0.52,24),coat,0,1.12,0,g);torso.scale.z=0.72;
  const col=o.hoodie?null:mesh(new T.CylinderGeometry(0.06,0.1,0.18,16),white,0,1.32,-0.07,g);if(col)col.scale.z=0.5;
  if(s){const rb=mesh(new T.SphereGeometry(0.028,12,8),tie,0,1.33,-0.125,g);rb.scale.set(1.7,0.8,0.6);}
  else if(!o.hoodie){mesh(new T.BoxGeometry(0.045,0.26,0.01),tie,0,1.12,-0.125,g);}
  if(!o.hoodie)for(const sx of[-1,1])mesh(new T.SphereGeometry(0.03,8,6),M('#C9A54A',{metalness:0.6,roughness:0.3}),sx*0.04,1.02-(sx>0?0.1:0),-0.125,g);
  if(o.hoodie){const hd=mesh(new T.TorusGeometry(0.13,0.05,12,24),coat,0,1.38,0.05,g);hd.rotation.x=Math.PI/2.3;hd.scale.set(1,1,0.7);mesh(new T.BoxGeometry(0.2,0.1,0.02),coat,0,0.98,-0.128,g);}
  // 腕
  const arms=[];
  for(const sx of[-1,1]){
    const a=new T.Group();a.position.set(sx*0.21,1.34,0);g.add(a);
    mesh(new T.CapsuleGeometry(0.055,0.42,6,12),coat,0,-0.26,0,a);
    mesh(new T.SphereGeometry(0.05,12,10),skin,0,-0.53,0,a);
    arms.push(a);
  }
  // 首と頭
  mesh(new T.CylinderGeometry(0.05,0.055,0.1,12),skin,0,1.42,0,g);
  const head=new T.Group();head.position.set(0,1.56,0);g.add(head);
  const hd=mesh(new T.SphereGeometry(0.135,40,32),skin,0,-0.01,0,head);hd.scale.set(0.98,1.14,1.0);hd.receiveShadow=false;hd.scale.set(1,1.1,1.02);
  
  // 髪
  const cap=mesh(new T.SphereGeometry(0.148,32,20,0,Math.PI*2,0,Math.PI*0.55),hair,0,0.015,0.01,head);cap.scale.set(1.02,1.12,1.06);
  const bang=mesh(new T.SphereGeometry(0.15,24,12,Math.PI*1.05,Math.PI*0.9,Math.PI*0.28,Math.PI*0.2),hair,0,0.01,0.005,head);bang.scale.set(1.03,1.12,1.08);
  if(s){const back=mesh(new T.CapsuleGeometry(0.13,0.36,8,16),hair,0,-0.2,0.06,head);back.scale.set(1.05,1,0.55);
    for(const sx of[-1,1]){const lk=mesh(new T.CapsuleGeometry(0.035,0.22,6,10),hair,sx*0.125,-0.12,-0.04,head);}}
  else{const back=mesh(new T.SphereGeometry(0.14,24,16),hair,0,-0.02,0.045,head);back.scale.set(1.02,1.05,0.95);for(let k=-2;k<=2;k++){const tf=mesh(new T.ConeGeometry(0.03,0.09,8),hair,k*0.045,0.075,-0.125,head);tf.rotation.x=Math.PI+0.5;tf.rotation.z=k*0.15;}for(let k=0;k<6;k++){const tf=mesh(new T.ConeGeometry(0.035,0.08,8),hair,Math.cos(k)*0.08,0.15,0.02+Math.sin(k*1.7)*0.06,head);tf.rotation.z=Math.cos(k)*0.6;tf.rotation.x=Math.sin(k*1.7)*0.6;}}
  for(const sx of[-1,1]){const ear=mesh(new T.SphereGeometry(0.028,10,8),skin,sx*0.135,-0.01,0.01,head);ear.scale.set(0.6,1,0.8);}
  // 顔
  const face={eyes:[],lids:[],brows:[]};
  const ew=M('#FBFBFB',{roughness:0.3}),iris=M(o.iris||'#3A2A2A',{roughness:0.25}),pupil=M('#0A0808',{roughness:0.2}),hl=new T.MeshBasicMaterial({color:'#ffffff'});
  for(const sx of[-1,1]){
    const e=new T.Group();e.position.set(sx*0.048,0.005,-0.122);head.add(e);
    const w=mesh(new T.SphereGeometry(0.03,16,12),ew,0,0,0,e);w.scale.set(1,1.25,0.35);
    const ir=mesh(new T.SphereGeometry(0.021,16,12),iris,0,-0.002,-0.008,e);ir.scale.set(1,1.3,0.3);
    const pu=mesh(new T.SphereGeometry(0.011,12,8),pupil,0,-0.002,-0.014,e);pu.scale.set(1,1.3,0.3);
    const h=mesh(new T.SphereGeometry(0.006,8,6),hl,sx*0.006+0.006,0.012,-0.017,e);
    const lid=mesh(new T.SphereGeometry(0.032,16,8,0,Math.PI*2,0,Math.PI/2),skin,0,0.0,0.002,e);lid.scale.set(1.02,0.05,0.5);
    face.eyes.push(e);face.lids.push(lid);
    const br=mesh(new T.CapsuleGeometry(0.006,0.04,4,8),hair,sx*0.05,0.05,-0.13,head);br.rotation.z=Math.PI/2+sx*0.12;face.brows.push(br);
  }
  const nose=mesh(new T.SphereGeometry(0.012,10,8),skin,0,-0.035,-0.137,head);nose.scale.set(0.8,1,0.8);
  face.mouth=mesh(new T.SphereGeometry(0.02,16,10),M('#5A2226',{roughness:0.5}),0,-0.078,-0.118,head);face.mouth.scale.set(1.2,0.25,0.4);
  for(const sx of[-1,1]){const ck=mesh(new T.SphereGeometry(0.02,10,8),new T.MeshStandardMaterial({color:'#F09A8A',transparent:true,opacity:0.22,roughness:1}),sx*0.075,-0.04,-0.105,head);ck.scale.set(1.3,0.7,0.3);ck.castShadow=false;}
  SC.add(g);return {g,head,arms,face,legs};
}
function pose(p,o,t){
  const f=p.face,sh=o.shock?1:0;
  // まばたき
  const bl=(t*0.37+o.seed)%1<0.035?1:0;
  for(const l of f.lids){l.scale.y=bl?1.25:(sh?0.02:0.35);l.position.y=bl?0:0.012;}
  for(const e of f.eyes)e.scale.setScalar(sh?1.15:1);
  f.brows.forEach((b,k)=>{b.position.y=sh?0.068:0.05;b.rotation.z=Math.PI/2+(k?1:-1)*(sh?-0.15:0.12);});
  const m=o.talk?0.25+0.9*Math.abs(Math.sin(t*15)*Math.sin(t*7.3)):0.25;f.mouth.scale.y=sh?Math.max(m,0.9):m;f.mouth.scale.x=sh?0.9:1.2;
  p.head.rotation.x=(o.talk?Math.sin(t*6)*0.03:0)+(o.down||0);p.head.rotation.y=o.headY||0;p.head.rotation.z=Math.sin(t*0.8+o.seed)*0.02;
  p.g.position.y=Math.sin(t*1.6+o.seed)*0.004;
  p.arms[0].rotation.x=o.reach?-1.25:Math.sin(t*1.6)*0.02;p.arms[1].rotation.x=o.reach?-1.2:Math.sin(t*1.6+1)*0.02;
  p.arms[0].rotation.z=o.reach?0.15:0.06;p.arms[1].rotation.z=o.reach?-0.15:-0.06;
  if(sh){p.arms[0].rotation.x=-0.35;p.arms[1].rotation.x=-0.35;}
}

// ---- person ----
function mesh2(g,m,x,y,z,par){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(par||SC).add(o);return o;}
// ---- 時計（東の壁）----
function clockTex(h,m){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 g.fillStyle='#e8e2d2';g.beginPath();g.arc(256,256,240,0,7);g.fill();g.lineWidth=18;g.strokeStyle='#3a332a';g.stroke();
 g.fillStyle='#2a241c';for(let k=0;k<60;k++){const a=k/60*Math.PI*2;const r1=k%5?212:196;g.save();g.translate(256,256);g.rotate(a);g.fillRect(-(k%5?2:5),-226,k%5?4:10,226-r1);g.restore();}
 g.font='700 64px "Noto Serif CJK JP",serif';g.textAlign='center';g.textBaseline='middle';[[12,0],[3,1],[6,2],[9,3]].forEach(([n,q])=>{const a=q*Math.PI/2;g.fillText(n,256+Math.sin(a)*160,256-Math.cos(a)*160);});
 const ha=((h%12)+m/60)/12*Math.PI*2,ma=m/60*Math.PI*2;g.lineCap='round';
 g.strokeStyle='#1a1510';g.lineWidth=16;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.sin(ha)*110,256-Math.cos(ha)*110);g.stroke();
 g.lineWidth=9;g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.sin(ma)*175,256-Math.cos(ma)*175);g.stroke();
 g.fillStyle='#1a1510';g.beginPath();g.arc(256,256,16,0,7);g.fill();
 g.strokeStyle='rgba(60,50,40,0.5)';g.lineWidth=3;g.beginPath();g.moveTo(330,90);g.lineTo(390,210);g.lineTo(370,300);g.stroke(); // ひび
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t;}
const CLOCK=new T.Group();SC.add(CLOCK);CLOCK.position.set(1.97,2.15,1.0);CLOCK.rotation.y=-Math.PI/2;
mesh(new T.CylinderGeometry(0.2,0.2,0.04,40),M('#3a2e22'),0,0,0,CLOCK).rotation.x=Math.PI/2;
{const f=mesh(new T.CircleGeometry(0.18,48),new T.MeshStandardMaterial({map:clockTex(4,16),roughness:0.6}),0,0,0.021,CLOCK);}
// ---- メモ（西の壁）を書きかえ ----
{const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.save();g.translate(50,130);g.rotate(-0.03);g.font='700 60px "Noto Serif CJK JP",serif';g.fillText('カギは',0,0);g.fillText('時計が',0,110);g.fillText('止まった時間',0,220);g.font='700 44px "Noto Serif CJK JP",serif';g.fillText('3日目　水がない',0,390);g.restore();
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;NOTE.material.map=t;NOTE.material.needsUpdate=true;}
// ---- キーパッド（ドアの横）----
const KPCV=document.createElement('canvas');KPCV.width=400;KPCV.height=560;const KPT=new T.CanvasTexture(KPCV);KPT.encoding=T.sRGBEncoding;
function drawKP(code,blink,ok){const g=KPCV.getContext('2d');g.fillStyle='#1c1f21';g.fillRect(0,0,400,560);g.fillStyle='#0b1a10';g.fillRect(30,30,340,110);
 g.font='700 84px "Noto Sans Mono CJK JP",monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=ok?'#4dff7a':'#ff4d3d';if(ok){g.fillStyle='#0d2a14';g.fillRect(30,30,340,110);g.fillStyle='#4dff7a';}
 for(let k=0;k<4;k++){const ch=code[k]||(blink?'_':' ');g.fillText(ch,85+k*77,88);}
 const keys=['1','2','3','4','5','6','7','8','9','*','0','#'];keys.forEach((k,i)=>{const x=60+(i%3)*110,y=180+Math.floor(i/3)*92;g.fillStyle='#3b4044';g.beginPath();g.roundRect(x,y,90,74,12);g.fill();g.fillStyle='#d9d9d4';g.font='700 46px "Noto Sans CJK JP",sans-serif';g.fillText(k,x+45,y+40);});
 KPT.needsUpdate=true;}
drawKP('',true);
const KP=mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),1.95,3.2,-2.43);
const KPF=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),1.95,3.2,-2.414);KPF.castShadow=false;

// ==== 部屋2（X0=20）====
const X0=20,R2W=3.4,R2D=4.4,R2H=2.7;
{const f=mesh(new T.PlaneGeometry(R2W,R2D),floor.material,X0,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R2W,R2D),wallM,X0,R2H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R2W,R2H),wallM,X0,R2H/2,-R2D/2);
 const s=mesh(new T.PlaneGeometry(R2W,R2H),wallM,X0,R2H/2,R2D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R2D,R2H),wallM,X0-R2W/2,R2H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R2D,R2H),wallM,X0+R2W/2,R2H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X0-0.9,0.975,R2D/2-0.01);dk.rotation.y=Math.PI;
 const p=mesh(new T.CylinderGeometry(0.035,0.035,R2D,12),pipeM,X0+1.55,2.5,0);p.rotation.x=Math.PI/2;}
const BULB2=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X0+0.2,2.0,0.1);BULB2.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X0+0.2,2.35,0.1);
const LIGHT2=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT2.position.set(X0+0.2,1.95,0.1);LIGHT2.castShadow=true;LIGHT2.shadow.mapSize.set(1024,1024);LIGHT2.shadow.bias=-0.002;SC.add(LIGHT2);
const DOOR2=new T.Group();SC.add(DOOR2);DOOR2.position.set(X0+0.4,0.99,-R2D/2+0.03);
mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,DOOR2);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,DOOR2);
for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,DOOR2);
mesh(new T.CylinderGeometry(0.016,0.016,0.06,12),M('#8b8b86',{metalness:0.9,roughness:0.25}),0.3,-0.05,0.05,DOOR2).rotation.x=Math.PI/2;
mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X0+1.0,1.4,-R2D/2+0.02);
const KPF2=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X0+1.0,1.4,-R2D/2+0.036);KPF2.castShadow=false;
// バケツ（西の壁ぞい）
const BK=[['#b8322a',7,0.63],['#2f5fb0',3,0.21],['#d8b52c',8,-0.21],['#2f8a44',5,-0.63]];
for(const [col,n,z] of BK){const bm=new T.MeshStandardMaterial({color:col,roughness:0.55,metalness:0.2,side:T.DoubleSide});
 mesh(new T.CylinderGeometry(0.17,0.13,0.34,28,1,true),bm,X0-1.3,0.17,z);mesh(new T.CircleGeometry(0.13,20),M('#3a3530'),X0-1.3,0.005,z).rotation.x=-Math.PI/2;
 const rim=mesh(new T.TorusGeometry(0.17,0.008,6,28),M('#888',{metalness:0.8,roughness:0.3}),X0-1.3,0.34,z);rim.rotation.x=Math.PI/2;
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.font='900 200px "Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='rgba(20,15,10,0.8)';g.strokeText(n,128,138);g.fillStyle='#f2efe6';g.fillText(n,128,138);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const lb=mesh(new T.PlaneGeometry(0.2,0.2),new T.MeshStandardMaterial({map:t,transparent:true,roughness:0.8}),X0-1.3+0.158,0.18,z);lb.rotation.y=Math.PI/2;lb.rotation.x=0;lb.castShadow=false;}
// メモ2（東の壁）：色の順番
{const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.font='700 58px "Noto Serif CJK JP",serif';g.textAlign='center';g.fillText('この順で',256,110);
 const O=[['#2f5fb0','青'],['#d8b52c','黄'],['#b8322a','赤'],['#2f8a44','緑']];
 O.forEach(([col,nm],k)=>{const y=200+k*105;g.fillStyle=col;g.beginPath();g.arc(170,y,38,0,7);g.fill();g.fillStyle='#2a2218';g.font='700 56px "Noto Serif CJK JP",serif';g.textAlign='left';g.fillText(nm,240,y+20);if(k<3){g.font='700 40px sans-serif';g.textAlign='center';g.fillText('↓',170,y+66);}});
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t,roughness:0.95}),X0+R2W/2-0.01,1.35,0);m.rotation.y=-Math.PI/2;m.rotation.x=0;m.castShadow=false;}
// 部屋1のドアの奥（暗やみ）
const VOID=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),1.45,3.08,-2.495);VOID.castShadow=false;
function door1(a){DOOR.rotation.y=a;DOOR.position.set(1.025+0.425*Math.cos(a),3.08,-2.47-0.425*Math.sin(a));}
// ==== 部屋3（X3=40）：図形の部屋、ぬれた足あと ====
const X3=40,R3W=3.4,R3D=4.4,R3H=2.7;
{const f=mesh(new T.PlaneGeometry(R3W,R3D),floor.material,X3,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R3W,R3D),wallM,X3,R3H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R3W,R3H),wallM,X3,R3H/2,-R3D/2);
 const s=mesh(new T.PlaneGeometry(R3W,R3H),wallM,X3,R3H/2,R3D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R3D,R3H),wallM,X3-R3W/2,R3H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R3D,R3H),wallM,X3+R3W/2,R3H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X3-0.9,0.975,R3D/2-0.01);dk.rotation.y=Math.PI;
 const p=mesh(new T.CylinderGeometry(0.035,0.035,R3W,12),pipeM,X3,2.5,-R3D/2+0.1);p.rotation.z=Math.PI/2;}
const BULB3=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X3+0.1,2.0,0.3);BULB3.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X3+0.1,2.35,0.3);
const LIGHT3=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT3.position.set(X3+0.1,1.95,0.3);LIGHT3.castShadow=true;LIGHT3.shadow.mapSize.set(1024,1024);LIGHT3.shadow.bias=-0.002;SC.add(LIGHT3);
const DOOR3=new T.Group();SC.add(DOOR3);DOOR3.position.set(X3+0.4,0.99,-R3D/2+0.03);
mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,DOOR3);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,DOOR3);
for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,DOOR3);
mesh(new T.CylinderGeometry(0.016,0.016,0.06,12),M('#8b8b86',{metalness:0.9,roughness:0.25}),0.3,-0.05,0.05,DOOR3).rotation.x=Math.PI/2;
mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X3+1.0,1.4,-R3D/2+0.02);
const KPF3=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X3+1.0,1.4,-R3D/2+0.036);KPF3.castShadow=false;
// 部屋2のドアの奥（暗やみ）
const VOID2=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X0+0.4,0.99,-R2D/2+0.004);VOID2.castShadow=false;
function door2(a){DOOR2.rotation.y=a;DOOR2.position.set(X0-0.025+0.425*Math.cos(a),0.99,-R2D/2+0.03-0.425*Math.sin(a));}
// 図形（西の壁、チョーク）：□ △ ○ 五角形 → 4305
{const c=document.createElement('canvas');c.width=1024;c.height=320;const g=c.getContext('2d');g.clearRect(0,0,1024,320);
 g.strokeStyle='rgba(235,232,222,0.92)';g.lineWidth=14;g.lineJoin='round';g.lineCap='round';
 const cx=[128,384,640,896],cy=165,r=100;
 g.strokeRect(cx[0]-85,cy-85,170,170);
 g.beginPath();g.moveTo(cx[1],cy-100);g.lineTo(cx[1]+98,cy+80);g.lineTo(cx[1]-98,cy+80);g.closePath();g.stroke();
 g.beginPath();g.arc(cx[2],cy,90,0,7);g.stroke();
 g.beginPath();for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;const x=cx[3]+Math.cos(a)*98,y=cy+10+Math.sin(a)*98;k?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.stroke();
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(1.8,0.5625),new T.MeshStandardMaterial({map:t,transparent:true,roughness:1}),X3-R3W/2+0.01,1.45,0);m.rotation.y=Math.PI/2;m.castShadow=false;}
// メモ3（東の壁）
{const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.font='700 70px "Noto Serif CJK JP",serif';g.textAlign='center';g.fillText('かどの数を',256,220);g.fillText('左から',256,340);
 g.font='700 44px "Noto Serif CJK JP",serif';g.fillText('（まるは 0）',256,470);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t,roughness:0.95}),X3+R3W/2-0.01,1.35,0.4);m.rotation.y=-Math.PI/2;m.castShadow=false;}
// ぬれた足あと：南のドアから東の壁へ、壁の前で消える
{const fm=new T.MeshStandardMaterial({color:'#030303',roughness:0.05,metalness:0.4,transparent:true,opacity:0.95});
 const P=[[X3-0.9,1.95],[X3+1.55,-1.3]];const n=11;
 for(let k=0;k<n;k++){const u=k/(n-1);const x=P[0][0]+(P[1][0]-P[0][0])*u,z=P[0][1]+(P[1][1]-P[0][1])*u;const ang=Math.atan2(P[1][0]-P[0][0],P[1][1]-P[0][1]);
  const side=(k%2?1:-1)*0.07;const ox=Math.cos(ang)*side,oz=-Math.sin(ang)*side;
  const f=mesh(new T.CircleGeometry(0.05,16),fm,x+ox,0.004,z+oz);f.rotation.x=-Math.PI/2;f.rotation.z=ang;f.scale.set(0.7,2.2,1);f.castShadow=false;}}

// 部屋3のドアの奥（暗やみ）
const VOID3=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X3+0.4,0.99,-R3D/2+0.004);VOID3.castShadow=false;
function door3(a){DOOR3.rotation.y=a;DOOR3.position.set(X3-0.025+0.425*Math.cos(a),0.99,-R3D/2+0.03-0.425*Math.sin(a));}
// ---- 部屋4（X4）：テーブルとサイコロ4つ（上 1 5 4 2 → うら 6 2 3 5）----
const X4=60,R4W=3.4,R4D=4.4,R4H=2.7;const DOOR4=new T.Group();
{const f=mesh(new T.PlaneGeometry(R4W,R4D),floor.material,X4,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R4W,R4D),wallM,X4,R4H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R4W,R4H),wallM,X4,R4H/2,-R4D/2);
 const s=mesh(new T.PlaneGeometry(R4W,R4H),wallM,X4,R4H/2,R4D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R4D,R4H),wallM,X4-R4W/2,R4H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R4D,R4H),wallM,X4+R4W/2,R4H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X4-0.9,0.975,R4D/2-0.01);dk.rotation.y=Math.PI;
 const p=mesh(new T.CylinderGeometry(0.035,0.035,R4D,12),pipeM,X4+R4W/2-0.1,2.45,0);p.rotation.x=Math.PI/2;
 const D=DOOR4;SC.add(D);D.position.set(X4+0.4,0.99,-R4D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X4+1.0,1.4,-R4D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X4+1.0,1.4,-R4D/2+0.036);kf.castShadow=false;
 // テーブル
 const tm=M('#4a3626',{roughness:0.8});mesh(new T.BoxGeometry(1.1,0.05,0.7),tm,X4-0.3,0.75,0.2);
 for(const[dx,dz]of[[-0.5,-0.3],[0.5,-0.3],[-0.5,0.3],[0.5,0.3]])mesh(new T.BoxGeometry(0.05,0.73,0.05),tm,X4-0.3+dx,0.365,0.2+dz);
 // メモ4（西の壁）
 const cv=document.createElement('canvas');cv.width=512;cv.height=640;const g=cv.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.font='700 66px "Noto Serif CJK JP",serif';g.textAlign='center';g.fillText('上の面の',256,190);g.fillText('うらの数を',256,300);g.fillText('左から',256,410);
 g.font='700 40px "Noto Serif CJK JP",serif';g.fillText('（おもて＋うら＝7）',256,540);
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t,roughness:0.95}),X4-R4W/2+0.01,1.35,-0.6);m.rotation.y=Math.PI/2;m.castShadow=false;}
const BULB4=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X4-0.2,2.0,0.4);BULB4.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X4-0.2,2.35,0.4);
const LIGHT4=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT4.position.set(X4-0.2,1.95,0.4);LIGHT4.castShadow=true;LIGHT4.shadow.mapSize.set(1024,1024);LIGHT4.shadow.bias=-0.002;SC.add(LIGHT4);
function dieTex(n){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#ece6d8';g.fillRect(0,0,256,256);g.fillStyle=n===1?'#a8231c':'#1a1a1a';
 const P={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}[n];
 for(const[x,y]of P){g.beginPath();g.arc(60+x*68,60+y*68,n===1?40:24,0,7);g.fill();}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t;}
const DT={};for(let n=1;n<=6;n++)DT[n]=new T.MeshStandardMaterial({map:dieTex(n),roughness:0.5});
const SIDES={1:[2,3],5:[3,1],4:[1,2],2:[1,3]};
[1,5,4,2].forEach((v,k)=>{const[a,b]=SIDES[v];const d=mesh(new T.BoxGeometry(0.13,0.13,0.13),[DT[a],DT[7-a],DT[v],DT[7-v],DT[b],DT[7-b]],X4-0.6+k*0.2,0.84,0.2);d.rotation.y=(k%2?0.06:-0.05);});

// 部屋4のドアの奥
const VOID4=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X4+0.4,0.99,-R4D/2+0.004);VOID4.castShadow=false;
function door4(a){DOOR4.rotation.y=a;DOOR4.position.set(X4-0.025+0.425*Math.cos(a),0.99,-R4D/2+0.03-0.425*Math.sin(a));}
// ---- 部屋5（X5）：びん4本（8 1 6 3、水の量 1>6>8>3 → 1683）、天井から水もれ、東のかべにすき間 ----
const X5=80,R5W=3.4,R5D=4.4,R5H=2.7;const DOOR5=new T.Group();
{const f=mesh(new T.PlaneGeometry(R5W,R5D),floor.material,X5,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R5W,R5D),wallM,X5,R5H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R5W,R5H),wallM,X5,R5H/2,-R5D/2);
 const s=mesh(new T.PlaneGeometry(R5W,R5H),wallM,X5,R5H/2,R5D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R5D,R5H),wallM,X5-R5W/2,R5H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R5D,R5H),wallM,X5+R5W/2,R5H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X5-0.9,0.975,R5D/2-0.01);dk.rotation.y=Math.PI;
 const p=mesh(new T.CylinderGeometry(0.04,0.04,R5D,12),pipeM,X5+1.2,2.55,0);p.rotation.x=Math.PI/2;
 const D=DOOR5;SC.add(D);D.position.set(X5+0.4,0.99,-R5D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X5+1.0,1.4,-R5D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X5+1.0,1.4,-R5D/2+0.036);kf.castShadow=false;
 // たな（西の壁）
 const sm=M('#4a3626',{roughness:0.8});mesh(new T.BoxGeometry(0.35,0.04,1.4),sm,X5-1.52,0.9,0);
 for(const z of[-0.65,0.65])mesh(new T.BoxGeometry(0.35,0.9,0.04),sm,X5-1.52,0.45,z);
 const gl=new T.MeshPhysicalMaterial({color:'#8aa0a4',roughness:0.1,transparent:true,opacity:0.12,side:T.DoubleSide,depthWrite:false});
 const wm=new T.MeshStandardMaterial({color:'#1f6fa0',emissive:'#0a3550',roughness:0.2,transparent:true,opacity:0.95});
 [[8,0.11],[1,0.31],[6,0.21],[3,0.05]].forEach(([n,h],k)=>{const z=0.45-k*0.3,x=X5-1.5;
  const b=mesh(new T.CylinderGeometry(0.07,0.07,0.36,24,1,true),gl,x,0.92+0.18,z);b.castShadow=false;
  const nk=mesh(new T.CylinderGeometry(0.025,0.06,0.08,16,1,true),gl,x,0.92+0.4,z);nk.castShadow=false;
  const wt=mesh(new T.CylinderGeometry(0.064,0.064,h,24),wm,x,0.925+h/2,z);wt.castShadow=false;
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,256,256);g.fillStyle='#2a2218';g.font='900 190px "Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,140);
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const lb=mesh(new T.PlaneGeometry(0.11,0.11),new T.MeshStandardMaterial({map:t,roughness:0.9}),X5-1.33,0.84,z);lb.rotation.y=Math.PI/2;lb.castShadow=false;});
 // メモ5（北の壁、ドアの左）
 const cv=document.createElement('canvas');cv.width=512;cv.height=640;const g=cv.getContext('2d');g.fillStyle='#d9cfb4';g.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g.fillStyle='#2a2218';g.font='700 66px "Noto Serif CJK JP",serif';g.textAlign='center';g.fillText('びんの数字を',256,200);g.fillText('水が多い順に',256,320);
 g.font='700 44px "Noto Serif CJK JP",serif';g.fillText('（ラベルはたなに）',256,470);
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t,roughness:0.95}),X5-0.6,1.4,-R5D/2+0.01).castShadow=false;
 // 水たまり
 const pd=mesh(new T.CircleGeometry(0.35,32),new T.MeshStandardMaterial({color:'#050608',roughness:0.03,metalness:0.6,transparent:true,opacity:0.9}),X5+1.2,0.004,0.6);pd.rotation.x=-Math.PI/2;pd.scale.set(1,0.7,1);pd.castShadow=false;}
// すき間（東の壁）と向こうの光
const CRACK=mesh(new T.PlaneGeometry(0.05,1.3),new T.MeshBasicMaterial({color:'#000'}),X5+R5W/2-0.005,1.0,-0.6);CRACK.rotation.y=-Math.PI/2;CRACK.castShadow=false;
const DROP=mesh(new T.SphereGeometry(0.012,8,6),new T.MeshStandardMaterial({color:'#9fd0e6',emissive:'#244',roughness:0.1}),X5+1.2,2.5,0.6);DROP.castShadow=false;
const BULB5=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X5,2.0,0.2);BULB5.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X5,2.35,0.2);
const LIGHT5=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT5.position.set(X5,1.95,0.2);LIGHT5.castShadow=true;LIGHT5.shadow.mapSize.set(1024,1024);LIGHT5.shadow.bias=-0.002;SC.add(LIGHT5);

const VOID5=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X5+0.4,0.99,-R5D/2+0.004);VOID5.castShadow=false;
function door5f(a){DOOR5.rotation.y=a;DOOR5.position.set(X5-0.025+0.425*Math.cos(a),0.99,-R5D/2+0.03-0.425*Math.sin(a));}
// ---- 部屋6（X6）：黒板の計算4つ（□+4=6, 9-□=2, □×3=12, □×2=18 → 2749）、床につけっぱなしのライト ----
const DOOR6_=new T.Group();const X6=100,R6W=3.4,R6D=4.4,R6H=2.7;
{const f=mesh(new T.PlaneGeometry(R6W,R6D),floor.material,X6,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R6W,R6D),wallM,X6,R6H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R6W,R6H),wallM,X6,R6H/2,-R6D/2);
 const s=mesh(new T.PlaneGeometry(R6W,R6H),wallM,X6,R6H/2,R6D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R6D,R6H),wallM,X6-R6W/2,R6H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R6D,R6H),wallM,X6+R6W/2,R6H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X6-0.9,0.975,R6D/2-0.01);dk.rotation.y=Math.PI;
 const D=DOOR6_;SC.add(D);D.position.set(X6+0.4,0.99,-R6D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X6+1.0,1.4,-R6D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X6+1.0,1.4,-R6D/2+0.036);kf.castShadow=false;
 // 黒板（西の壁）
 mesh(new T.BoxGeometry(0.04,1.08,1.3),M('#4a3626',{roughness:0.8}),X6-R6W/2+0.02,1.4,0);
 const cv=document.createElement('canvas');cv.width=1200;cv.height=1000;const g=cv.getContext('2d');g.fillStyle='#1f2b24';g.fillRect(0,0,1200,1000);
 for(let k=0;k<9000;k++){g.fillStyle=`rgba(230,230,220,${Math.random()*0.05})`;g.fillRect(Math.random()*1200,Math.random()*1000,3,2);}
 g.fillStyle='rgba(235,235,225,0.92)';g.font='700 150px "Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';
 ['□ ＋ 4 ＝ 6','9 − □ ＝ 2','□ × 3 ＝ 12','□ × 2 ＝ 18'].forEach((l,k)=>g.fillText(l,600,140+k*240));
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;const b=mesh(new T.PlaneGeometry(1.2,1.0),new T.MeshStandardMaterial({map:t,roughness:0.95}),X6-R6W/2+0.045,1.4,0);b.rotation.y=Math.PI/2;b.castShadow=false;
 mesh(new T.BoxGeometry(0.03,0.02,0.07),M('#eeeeE6'),X6-1.62,0.01,0.3);
 // メモ6（北の壁、ドアの左）
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 66px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('□に入る数を',256,230);g2.fillText('上から',256,360);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X6-0.6,1.4,-R6D/2+0.01).castShadow=false;
 // 床のライト（つけっぱなし）
 const fg=new T.Group();SC.add(fg);fg.position.set(X6+0.9,0.05,0.6);fg.rotation.y=0.6;fg.scale.setScalar(1.6);
 const tb=mesh(new T.CylinderGeometry(0.03,0.03,0.2,16),M('#1c1c1e',{metalness:0.5,roughness:0.4}),0,0,0,fg);tb.rotation.x=Math.PI/2;
 const hd=mesh(new T.CylinderGeometry(0.045,0.032,0.06,16),M('#1c1c1e',{metalness:0.5,roughness:0.4}),0,0,-0.12,fg);hd.rotation.x=Math.PI/2;
 const ln=mesh(new T.CircleGeometry(0.04,16),new T.MeshBasicMaterial({color:'#fff6d8'}),0,0,-0.151,fg);ln.rotation.y=Math.PI;ln.castShadow=false;
 const sp=new T.SpotLight('#fff0cc',3,6,0.35,0.6,1.5);sp.position.set(X6+0.88,0.05,0.57);sp.target.position.set(X6+1.7,0.6,-0.6);SC.add(sp);SC.add(sp.target);}
const BULB6=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X6+0.1,2.0,0.3);BULB6.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X6+0.1,2.35,0.3);
const LIGHT6=new T.PointLight('#ffc27a',2.0,8,1.5);LIGHT6.position.set(X6+0.1,1.95,0.3);LIGHT6.castShadow=true;LIGHT6.shadow.mapSize.set(1024,1024);LIGHT6.shadow.bias=-0.002;SC.add(LIGHT6);


const X7=120,R7W=3.4,R7D=4.4,R7H=2.7;const DOOR6=new T.Group();
{const f=mesh(new T.PlaneGeometry(R7W,R7D),floor.material,X7,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R7W,R7D),wallM,X7,R7H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R7W,R7H),wallM,X7,R7H/2,-R7D/2);
 const s=mesh(new T.PlaneGeometry(R7W,R7H),wallM,X7,R7H/2,R7D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R7D,R7H),wallM,X7-R7W/2,R7H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R7D,R7H),wallM,X7+R7W/2,R7H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X7-0.9,0.975,R7D/2-0.01);dk.rotation.y=Math.PI;
 const D=DOOR6;SC.add(D);D.position.set(X7+0.4,0.99,-R7D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X7+1.0,1.4,-R7D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X7+1.0,1.4,-R7D/2+0.036);kf.castShadow=false;
 // 西の壁にチョークの線（4つのまとまり）
 const cv=document.createElement('canvas');cv.width=1600;cv.height=700;const g=cv.getContext('2d');g.clearRect(0,0,1600,700);
 g.strokeStyle='rgba(238,236,228,0.95)';g.lineCap='round';g.lineWidth=16;let seed=5;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
 const ln=(x1,y1,x2,y2)=>{g.beginPath();g.moveTo(x1+rnd()*6,y1+rnd()*6);g.lineTo(x2+rnd()*6,y2+rnd()*6);g.stroke();};
 [3,8,1,6].forEach((n,k)=>{const x0=30+[0,360,850,1180][k];let x=x0;for(let i=0;i<n;i++){const b=i%5;if(b<4){ln(x,180,x+6,520);x+=40;}else{ln(x-185,480,x-10,230);x+=75;}}
  g.fillStyle='rgba(238,236,228,0.9)';g.beginPath();g.arc(x0+(n>1?70:3),620,14,0,7);g.fill();});
 
 const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;const b=mesh(new T.PlaneGeometry(1.15,0.5),new T.MeshStandardMaterial({map:t,transparent:true,roughness:1}),X7-R7W/2+0.01,1.35,0);b.rotation.y=Math.PI/2;b.castShadow=false;
 // チョークと粉
 mesh(new T.BoxGeometry(0.07,0.02,0.02),M('#efeee6'),X7-1.5,0.01,0.45).rotation.y=0.7;
 const dc=document.createElement('canvas');dc.width=dc.height=128;const dg=dc.getContext('2d');for(let k=0;k<500;k++){const r=Math.random()*55,a=Math.random()*7;dg.fillStyle=`rgba(240,238,230,${Math.random()*0.5})`;dg.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,2,2);}
 const du=mesh(new T.PlaneGeometry(0.6,0.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(dc),transparent:true,depthWrite:false}),X7-1.5,0.003,0.3);du.rotation.x=-Math.PI/2;du.castShadow=false;
 // メモ7
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 66px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('線の数を',256,230);g2.fillText('左から',256,360);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X7-0.6,1.4,-R7D/2+0.01).castShadow=false;}
const BULB7=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X7,2.0,0.3);BULB7.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X7,2.35,0.3);
const LIGHT7=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT7.position.set(X7,1.95,0.3);LIGHT7.castShadow=true;LIGHT7.shadow.mapSize.set(1024,1024);LIGHT7.shadow.bias=-0.002;SC.add(LIGHT7);


// ---- 部屋8（X8）：西の壁に時計4つ（短い針 5 2 9 7 → 5297）、床に白い足あと（北のドアへ）----
const DOOR8=new T.Group();const X8=140,R8W=3.4,R8D=4.4,R8H=2.7;
{const f=mesh(new T.PlaneGeometry(R8W,R8D),floor.material,X8,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R8W,R8D),wallM,X8,R8H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R8W,R8H),wallM,X8,R8H/2,-R8D/2);
 const s=mesh(new T.PlaneGeometry(R8W,R8H),wallM,X8,R8H/2,R8D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R8D,R8H),wallM,X8-R8W/2,R8H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R8D,R8H),wallM,X8+R8W/2,R8H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X8-0.9,0.975,R8D/2-0.01);dk.rotation.y=Math.PI;
 const D=DOOR8;SC.add(D);D.position.set(X8+0.4,0.99,-R8D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X8+1.0,1.4,-R8D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X8+1.0,1.4,-R8D/2+0.036);kf.castShadow=false;
 // 時計4つ（西の壁、左から 5 2 9 7）
 [[0.63,5],[0.21,2],[-0.21,9],[-0.63,7]].forEach(([z,h])=>{const C=new T.Group();SC.add(C);C.position.set(X8-R8W/2+0.03,1.45,z);C.rotation.y=Math.PI/2;
  mesh(new T.CylinderGeometry(0.2,0.2,0.04,40),M('#3a2e22'),0,0,0,C).rotation.x=Math.PI/2;
  mesh(new T.CircleGeometry(0.18,48),new T.MeshStandardMaterial({map:clockTex(h,0),roughness:0.6}),0,0,0.021,C).castShadow=false;});
 // 白い足あと（西の壁の前から北のドアへ）
 const pc=document.createElement('canvas');pc.width=64;pc.height=128;const pg=pc.getContext('2d');for(let k=0;k<700;k++){const a=Math.random()*7,r=Math.random();const x=32+Math.cos(a)*r*20,y=(k%3?44:100)+Math.sin(a)*r*(k%3?36:20);pg.fillStyle=`rgba(240,238,230,${Math.random()*0.7})`;pg.fillRect(x,y,2,2);}
 const pt=new T.CanvasTexture(pc);const pm=new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false});
 for(let k=0;k<7;k++){const u=k/6;const x=X8-1.2+u*1.55+(k%2?0.09:-0.09),z=0.1-u*1.85;const q=mesh(new T.PlaneGeometry(0.11,0.24),pm,x,0.004,z);q.rotation.x=-Math.PI/2;q.rotation.z=Math.atan2(1.55,1.85);q.castShadow=false;}
 // メモ8
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 62px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('短い針を',256,230);g2.fillText('左から',256,360);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X8-0.6,1.4,-R8D/2+0.01).castShadow=false;}
const BULB8=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X8,2.0,0.3);BULB8.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X8,2.35,0.3);
const LIGHT8=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT8.position.set(X8,1.95,0.3);LIGHT8.castShadow=true;LIGHT8.shadow.mapSize.set(1024,1024);LIGHT8.shadow.bias=-0.002;SC.add(LIGHT8);
const V3=(x,y,z)=>new T.Vector3(x,y,z);
// ---- 部屋9（X9）：西の壁にからまったコード4本（6731）、東の壁に主人公の写真----
const X9=160,R9W=3.4,R9D=4.4,R9H=2.7;const DOOR9=new T.Group();
{const f=mesh(new T.PlaneGeometry(R9W,R9D),floor.material,X9,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R9W,R9D),wallM,X9,R9H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R9W,R9H),wallM,X9,R9H/2,-R9D/2);
 const s=mesh(new T.PlaneGeometry(R9W,R9H),wallM,X9,R9H/2,R9D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R9D,R9H),wallM,X9-R9W/2,R9H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R9D,R9H),wallM,X9+R9W/2,R9H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X9-0.9,0.975,R9D/2-0.01);dk.rotation.y=Math.PI;
 const D=DOOR9;SC.add(D);D.position.set(X9+0.4,0.99,-R9D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X9+1.0,1.4,-R9D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X9+1.0,1.4,-R9D/2+0.036);kf.castShadow=false;
 // 西の壁：板に4本のコード（ア→6 イ→7 ウ→3 エ→1）
 const bx=X9-R9W/2;mesh(new T.BoxGeometry(0.03,1.5,1.5),M('#2f3a36',{roughness:0.95}),bx+0.016,1.4,0);
 const lab=(tx,y,z,bg,fg)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,256);g.fillStyle=fg;g.font='900 190px "Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,128,138);
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=mesh(new T.PlaneGeometry(0.2,0.2),new T.MeshStandardMaterial({map:t,roughness:0.9}),bx+0.036,y,z);m.rotation.y=Math.PI/2;m.castShadow=false;};
 const ZP=[0.54,0.18,-0.18,-0.54];['ア','イ','ウ','エ'].forEach((l,k)=>lab(l,2.0,ZP[k],'#d9cfb4','#2a2218'));[7,1,6,3].forEach((l,k)=>lab(l,0.8,ZP[k],'#1c1f21','#f0e6c8'));
 [[0,2,[[1.62,0.50],[1.42,0.24],[1.18,-0.10]]],[1,0,[[1.60,0.10],[1.40,0.38],[1.18,0.55]]],[2,3,[[1.64,-0.15],[1.45,-0.26],[1.2,-0.52]]],[3,1,[[1.64,-0.55],[1.42,-0.38],[1.17,0.12]]]].forEach(([a,b,mid],k)=>{
  const d=bx+0.06+k*0.022;const P=[V3(bx+0.05,1.88,ZP[a]),V3(d,1.77,ZP[a]),...mid.map(([y,z])=>V3(d,y,z)),V3(d,1.03,ZP[b]),V3(bx+0.05,0.92,ZP[b])];
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),90,0.013,10),M('#c9bfa6',{roughness:0.6}),0,0,0);
  for(const [y,z] of[[1.885,ZP[a]],[0.915,ZP[b]]])mesh(new T.CylinderGeometry(0.026,0.026,0.06,14),M('#8a8f92',{metalness:0.7,roughness:0.4}),bx+0.055,y,z);});
 // メモ9
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 62px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('コードの先の',256,210);g2.fillText('数字を',256,320);g2.fillText('ア→エの順に',256,450);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X9-0.6,1.4,-R9D/2+0.01).castShadow=false;}
const BULB9=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X9,2.0,0.3);BULB9.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X9,2.35,0.3);
const LIGHT9=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT9.position.set(X9,1.95,0.3);LIGHT9.castShadow=true;LIGHT9.shadow.mapSize.set(1024,1024);LIGHT9.shadow.bias=-0.002;SC.add(LIGHT9);
const VOID8=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X8+0.4,0.99,-R8D/2+0.004);VOID8.castShadow=false;
function door8f(a){DOOR8.rotation.y=a;DOOR8.position.set(X8-0.025+0.425*Math.cos(a),0.99,-R8D/2+0.03-0.425*Math.sin(a));}
// 東の壁の写真（中身はいちばん下で主人公を写して入れる）
const PHCV=document.createElement('canvas');PHCV.width=640;PHCV.height=760;const PHT=new T.CanvasTexture(PHCV);PHT.encoding=T.sRGBEncoding;
const PHOTO=mesh(new T.PlaneGeometry(0.3,0.356),new T.MeshStandardMaterial({map:PHT,roughness:0.7}),X9+R9W/2-0.012,1.5,0.2);PHOTO.rotation.y=-Math.PI/2;PHOTO.rotation.z=0.05;PHOTO.castShadow=false;
mesh(new T.SphereGeometry(0.012,12,10),M('#a8231c'),X9+R9W/2-0.012,1.66,0.2);
const VOID7=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X7+0.4,0.99,-R7D/2+0.004);VOID7.castShadow=false;
function door7f(a){DOOR6.rotation.y=a;DOOR6.position.set(X7-0.025+0.425*Math.cos(a),0.99,-R7D/2+0.03-0.425*Math.sin(a));}
const VOID6=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X6+0.4,0.99,-R6D/2+0.004);VOID6.castShadow=false;
function door6f(a){DOOR6_.rotation.y=a;DOOR6_.position.set(X6-0.025+0.425*Math.cos(a),0.99,-R6D/2+0.03-0.425*Math.sin(a));}

// ---- 部屋10（X10）：西の壁にさかさまの紙（6981）、北東のすみに赤いランプのカメラ----
const X10=180,R10W=3.4,R10D=4.4,R10H=2.7;const DOOR10=new T.Group();SC.add(DOOR10);
{const f=mesh(new T.PlaneGeometry(R10W,R10D),floor.material,X10,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R10W,R10D),wallM,X10,R10H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R10W,R10H),wallM,X10,R10H/2,-R10D/2);
 const s=mesh(new T.PlaneGeometry(R10W,R10H),wallM,X10,R10H/2,R10D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R10D,R10H),wallM,X10-R10W/2,R10H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R10D,R10H),wallM,X10+R10W/2,R10H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X10-0.9,0.975,R10D/2-0.01);dk.rotation.y=Math.PI;
 const D=DOOR10;D.position.set(X10+0.4,0.99,-R10D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X10+1.0,1.4,-R10D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X10+1.0,1.4,-R10D/2+0.036);kf.castShadow=false;
 // 西の壁：さかさまにはられた紙（正しく読むと 6981）
 const pc=document.createElement('canvas');pc.width=1024;pc.height=560;const pg=pc.getContext('2d');pg.fillStyle='#e4dcc6';pg.fillRect(0,0,1024,560);
 for(let k=0;k<6000;k++){pg.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;pg.fillRect(Math.random()*1024,Math.random()*560,2,2);}
 pg.save();pg.translate(512,280);pg.rotate(Math.PI);pg.fillStyle='#1d1812';pg.font='900 330px "Noto Sans CJK JP",sans-serif';pg.textAlign='center';pg.textBaseline='middle';pg.fillText('6981',0,10);pg.restore();
 const pt=new T.CanvasTexture(pc);pt.encoding=T.sRGBEncoding;const pp=mesh(new T.PlaneGeometry(1.1,0.6),new T.MeshStandardMaterial({map:pt,roughness:0.95}),X10-R10W/2+0.012,1.45,0);pp.rotation.y=Math.PI/2;pp.rotation.x=0.03;pp.castShadow=false;
 for(const [y,z] of[[1.72,0.5],[1.72,-0.5],[1.18,0.5],[1.18,-0.5]])mesh(new T.SphereGeometry(0.014,10,8),M('#a8231c'),X10-R10W/2+0.016,y,z);
 // メモ10
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 62px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('紙の数字は',256,230);g2.fillText('さかさま',256,360);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X10-0.6,1.4,-R10D/2+0.01).castShadow=false;}
// 北東のすみのカメラ
const CAMG=new T.Group();SC.add(CAMG);CAMG.position.set(X10+1.5,2.35,-1.95);CAMG.rotation.order='YXZ';CAMG.rotation.y=-Math.PI/4;CAMG.rotation.x=-0.35;
mesh(new T.BoxGeometry(0.14,0.1,0.2),M('#1b1d1f',{metalness:0.4,roughness:0.5}),0,0,0,CAMG);
mesh(new T.CylinderGeometry(0.035,0.035,0.05,20),M('#0a0a0a',{metalness:0.6}),0,0,0.12,CAMG).rotation.x=Math.PI/2;
const CAMLED=mesh(new T.SphereGeometry(0.012,10,8),new T.MeshStandardMaterial({color:'#ff2a1a',emissive:'#ff2a1a',emissiveIntensity:4}),0.045,0.035,0.101,CAMG);CAMLED.castShadow=false;
mesh(new T.CylinderGeometry(0.012,0.012,0.22,8),M('#222'),X10+1.6,2.5,-2.05).rotation.z=0.6;
const BULB10=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X10,2.0,0.3);BULB10.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X10,2.35,0.3);
const LIGHT10=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT10.position.set(X10,1.95,0.3);LIGHT10.castShadow=true;LIGHT10.shadow.mapSize.set(1024,1024);LIGHT10.shadow.bias=-0.002;SC.add(LIGHT10);

const VOID10=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X10+0.4,0.99,-R10D/2+0.004);VOID10.castShadow=false;
function door10f(a){DOOR10.rotation.y=a;DOOR10.position.set(X10-0.025+0.425*Math.cos(a),0.99,-R10D/2+0.03-0.425*Math.sin(a));}
// ---- 部屋11（X11）：西の壁にカレンダー（赤い丸 7・2・9・4、24日に×「あした」）----
const X11=200,R11W=3.4,R11D=4.4,R11H=2.7;
{const f=mesh(new T.PlaneGeometry(R11W,R11D),floor.material,X11,0,0);f.rotation.x=-Math.PI/2;
 const c=mesh(new T.PlaneGeometry(R11W,R11D),wallM,X11,R11H,0);c.rotation.x=Math.PI/2;
 mesh(new T.PlaneGeometry(R11W,R11H),wallM,X11,R11H/2,-R11D/2);
 const s=mesh(new T.PlaneGeometry(R11W,R11H),wallM,X11,R11H/2,R11D/2);s.rotation.y=Math.PI;
 const w=mesh(new T.PlaneGeometry(R11D,R11H),wallM,X11-R11W/2,R11H/2,0);w.rotation.y=Math.PI/2;
 const e=mesh(new T.PlaneGeometry(R11D,R11H),wallM,X11+R11W/2,R11H/2,0);e.rotation.y=-Math.PI/2;
 const dk=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X11-0.9,0.975,R11D/2-0.01);dk.rotation.y=Math.PI;
 const D=new T.Group();SC.add(D);D.position.set(X11+0.4,0.99,-R11D/2+0.03);
 mesh(new T.BoxGeometry(0.85,1.95,0.06),DOOR.children[0].material,0,0,0,D);mesh(new T.BoxGeometry(0.97,2.05,0.03),M('#2b2f30',{metalness:0.6,roughness:0.6}),0,0,-0.03,D);
 for(const y of[-0.6,0.6])mesh(new T.BoxGeometry(0.86,0.04,0.08),M('#2c3438',{metalness:0.7,roughness:0.5}),0,y,0.01,D);
 mesh(new T.BoxGeometry(0.16,0.22,0.03),M('#222'),X11+1.0,1.4,-R11D/2+0.02);
 const kf=mesh(new T.PlaneGeometry(0.15,0.21),new T.MeshBasicMaterial({map:KPT}),X11+1.0,1.4,-R11D/2+0.036);kf.castShadow=false;
 // カレンダー（12月。1日は火曜）
 const pc=document.createElement('canvas');pc.width=900;pc.height=1000;const g=pc.getContext('2d');g.fillStyle='#e6dfcb';g.fillRect(0,0,900,1000);
 for(let k=0;k<7000;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g.fillRect(Math.random()*900,Math.random()*1000,2,2);}
 g.fillStyle='#2a2218';g.textAlign='center';g.textBaseline='middle';g.font='900 120px "Noto Sans CJK JP",sans-serif';g.fillText('12',450,100);
 const wd=['日','月','火','水','木','金','土'];g.font='700 44px "Noto Sans CJK JP",sans-serif';wd.forEach((d,i)=>{g.fillStyle=i===0?'#8a2a20':'#2a2218';g.fillText(d,80+i*123,215);});
 g.strokeStyle='rgba(40,30,20,0.35)';g.lineWidth=2;for(let r=0;r<=5;r++){g.beginPath();g.moveTo(20,250+r*145);g.lineTo(880,250+r*145);g.stroke();}
 const P={};for(let d=1;d<=31;d++){const k=d+1,col=k%7,row=Math.floor(k/7);const x=80+col*123,y=322+row*145;P[d]=[x,y];g.fillStyle=col===0?'#8a2a20':'#2a2218';g.font='700 62px "Noto Sans CJK JP",sans-serif';g.fillText(String(d),x,y);}
 g.strokeStyle='#c0281c';g.lineWidth=9;for(const d of[7,2,9,4]){g.beginPath();g.arc(P[d][0],P[d][1],50,0,Math.PI*2);g.stroke();}
 g.strokeStyle='#111';g.lineWidth=10;const[xx,yy]=P[24];g.beginPath();g.moveTo(xx-42,yy-42);g.lineTo(xx+42,yy+42);g.moveTo(xx+42,yy-42);g.lineTo(xx-42,yy+42);g.stroke();
 g.fillStyle='#111';g.font='700 34px "Noto Serif CJK JP",serif';g.fillText('あした',xx,yy+62);
 const pt=new T.CanvasTexture(pc);pt.encoding=T.sRGBEncoding;const pp=mesh(new T.PlaneGeometry(0.9,1.0),new T.MeshStandardMaterial({map:pt,roughness:0.95}),X11-R11W/2+0.012,1.4,0);pp.rotation.y=Math.PI/2;pp.castShadow=false;
 mesh(new T.SphereGeometry(0.014,10,8),M('#a8231c'),X11-R11W/2+0.018,1.92,0);
 // メモ11
 const cv2=document.createElement('canvas');cv2.width=512;cv2.height=640;const g2=cv2.getContext('2d');g2.fillStyle='#d9cfb4';g2.fillRect(0,0,512,640);
 for(let k=0;k<4000;k++){g2.fillStyle=`rgba(90,70,40,${Math.random()*0.08})`;g2.fillRect(Math.random()*512,Math.random()*640,2,2);}
 g2.fillStyle='#2a2218';g2.font='700 58px "Noto Serif CJK JP",serif';g2.textAlign='center';g2.fillText('赤い丸の日を',256,230);g2.fillText('小さい順に',256,360);
 const t2=new T.CanvasTexture(cv2);t2.encoding=T.sRGBEncoding;mesh(new T.PlaneGeometry(0.32,0.4),new T.MeshStandardMaterial({map:t2,roughness:0.95}),X11-0.6,1.4,-R11D/2+0.01).castShadow=false;}
const BULB11=mesh(new T.SphereGeometry(0.045,16,12),new T.MeshStandardMaterial({color:'#fff2c8',emissive:'#ffcf80',emissiveIntensity:3}),X11,2.0,0.3);BULB11.castShadow=false;
mesh(new T.CylinderGeometry(0.006,0.006,0.7,6),M('#111'),X11,2.35,0.3);
const LIGHT11=new T.PointLight('#ffc27a',2.2,8,1.5);LIGHT11.position.set(X11,1.95,0.3);LIGHT11.castShadow=true;LIGHT11.shadow.mapSize.set(1024,1024);LIGHT11.shadow.bias=-0.002;SC.add(LIGHT11);
const VOID9=mesh(new T.PlaneGeometry(0.85,1.95),new T.MeshBasicMaterial({color:'#000'}),X9+0.4,0.99,-R9D/2+0.004);VOID9.castShadow=false;
function door9f(a){DOOR9.rotation.y=a;DOOR9.position.set(X9-0.025+0.425*Math.cos(a),0.99,-R9D/2+0.03-0.425*Math.sin(a));}
// ---- 主人公 ----
const HERO=person({skin:'#E9B88E',hair:'#2A2018',low:'#2C2E35',tie:'#3E4A3A',coat:'#3E4A3A',hoodie:1,iris:'#3A2A20'});
const hero=HERO;
function walkPose(t,amp){hero.legs[0].rotation.x=Math.sin(t*8)*0.5*amp;hero.legs[1].rotation.x=-Math.sin(t*8)*0.5*amp;hero.arms[0].rotation.x=-Math.sin(t*8)*0.35*amp;hero.arms[1].rotation.x=Math.sin(t*8)*0.35*amp;}
function face2(o){pose(hero,Object.assign({seed:1.3},o),window.__t||0);}
const stepTop=z=>{const k=Math.floor((-0.36-z)/0.28);return k<0?0:(k>=6?2.1:0.3*(k+1));};
const stairY=z=>{const f=((-0.36-z)/0.28)%1,a=stepTop(z);if(f>0.75&&z>-2.0){const b=stepTop(z-0.1);return a+(b-a)*((f-0.75)/0.25);}return a;};
function path(pts,u){let L=0;const sg=[];for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);sg.push(d);L+=d;}let r=Math.max(0,Math.min(1,u))*L;for(let k=0;k<sg.length;k++){if(r<=sg[k]||k===sg.length-1){const f=Math.min(1,r/sg[k]);const a=pts[k],b=pts[k+1];return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]))];}r-=sg[k];}}
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);const lerp=(a,b,u)=>a+(b-a)*u;const V=(x,y,z)=>new T.Vector3(x,y,z);
window.SHOT=(name,p,t)=>{window.__t=t;PHONE.visible=false;FL.intensity=0;FALL.visible=false;hero.g.visible=true;KNOB.rotation.z=0;drawKP('',Math.floor(t*2)%2===0);door1(0);door2(0);door3(0);door4(0);door5f(0);door6f(0);door7f(0);door8f(0);door9f(0);door10f(0);CAMLED.material.emissiveIntensity=(Math.floor(t*1.5)%2)?4:0.3;BULB6.visible=true;BULB4.visible=true;BULB5.visible=true;CRACK.material.color.set('#000');{const q=(t*0.9)%1;DROP.position.y=2.5-q*q*2.5;}
 const fl=Math.sin(t*37)*Math.sin(t*13.1);const k=fl>0.85?0.15:(fl<-0.95?0.5:1);LIGHT.intensity=2.6*k;LIGHT2.intensity=2.2*k;LIGHT3.intensity=2.2*k;LIGHT4.intensity=2.2*k;LIGHT5.intensity=2.2*k;LIGHT6.intensity=2.0*k;LIGHT7.intensity=2.2*k;LIGHT8.intensity=2.2*k;LIGHT9.intensity=2.2*k;LIGHT10.intensity=2.2*k;LIGHT11.intensity=2.2*k;BULB11.material.emissiveIntensity=3*k;BULB10.material.emissiveIntensity=3*k;BULB8.material.emissiveIntensity=3*k;BULB9.material.emissiveIntensity=3*k;BULB7.material.emissiveIntensity=3*k;BULB6.material.emissiveIntensity=3*k;BULB5.material.emissiveIntensity=3*k;BULB4.material.emissiveIntensity=3*k;BULB3.material.emissiveIntensity=3*k;BULB2.material.emissiveIntensity=3*k;BULB.material.emissiveIntensity=3*k;
 for(const l of hero.legs)l.rotation.set(0,0,0);hero.g.rotation.set(0,0,0);let pos,tgt,fov=50;let o={};
 if(name==='wake'){ // 座りこんで、顔を上げる
  hero.g.position.set(0.2,-0.42,1.55);hero.g.rotation.y=Math.PI*0.15;for(const l of hero.legs){l.rotation.x=-1.45;}o.down=lerp(0.5,-0.1,ez((p-0.35)/0.5));
  hero.arms[0].rotation.x=-0.6;hero.arms[1].rotation.x=-0.6;
  pos=V(lerp(-0.55,-0.4,p),lerp(1.15,1.05,p),lerp(-0.25,0.05,p));tgt=V(0.2,0.55,1.5);fov=48;}
 else if(name==='walk1'){const w=path([[0.2,1.45],[0.7,0.8],[1.2,0.15],[1.45,-0.25]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.92?1:0);
  pos=V(lerp(-0.7,0.0,p),1.7,lerp(2.1,1.5,p));tgt=V(w[0],1.1,w[1]-0.2);fov=52;}
 else if(name==='climb'){const z=lerp(-0.3,-2.25,ez(p*1.25));hero.g.position.set(1.45,stairY(z),z);hero.g.rotation.y=0;walkPose(t,p<0.8?1:0);
  if(p>0.8){o.reach=1;KNOB.rotation.z=-Math.abs(Math.sin(t*14))*0.5;}
  pos=V(1.3,1.6,1.0);tgt=V(1.45,stairY(z)+1.1,z-0.2);fov=52;}
 else if(name==='keypad'){hero.g.position.set(1.45,2.1,-2.2);o.reach=1;pos=V(lerp(1.75,1.82,p),3.23,lerp(-1.85,-1.95,p));tgt=V(1.95,3.2,-2.43);fov=40;}
 else if(name==='phone'){hero.g.visible=false;pos=V(0.25,1.0,1.4);tgt=V(0.2,0.45,0.9);PHONE.visible=true;PHONE.position.set(0.02,-0.06-0.03*(1-ez(p*2)),-0.27);PHONE.rotation.set(1.25,0,0.06);drawPhone(t);fov=50;}
 else if(name==='walk2'){const w=path([[1.3,-0.1],[0.5,0.3],[-0.6,0.7],[-1.45,0.9]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.92?1:0);
  pos=V(lerp(0.9,0.3,p),1.65,lerp(2.1,2.0,p));tgt=V(w[0],1.1,w[1]);fov=54;}
 else if(name==='memo'){hero.g.position.set(-1.45,0,0.9);hero.g.rotation.y=Math.PI/2;FL.intensity=2.0;pos=V(lerp(-1.25,-1.4,p),1.42,lerp(1.25,1.1,p));tgt=V(-2,1.25,0.9);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;LIGHT.intensity*=0.35;hero.g.visible=false;}
 else if(name==='turn'){hero.g.position.set(-1.45,0,0.9);hero.g.rotation.y=lerp(Math.PI/2,-Math.PI/2,ez(p*1.4));o.headY=0;pos=V(-0.4,1.55,1.9);tgt=V(-1.45,1.4,0.9);fov=48;}
 else if(name==='clock'){hero.g.visible=false;pos=V(lerp(1.3,1.5,p),2.1,lerp(1.05,1.0,p));tgt=V(1.97,2.15,1.0);fov=lerp(42,36,p);}
 else if(name==='up'){hero.g.position.set(0.2,0,1.0);hero.g.rotation.y=Math.PI;o.down=lerp(0,-0.32,ez(p*2));o.shock=p>0.5;FALL.visible=true;
  const a=FALL.geometry.attributes.position.array,y0=FALL.userData.y0;for(let i=0;i<a.length/3;i++){a[i*3+1]=y0[i*3+1]-((p*1.8+i*0.013)%1)*4.2;}FALL.geometry.attributes.position.needsUpdate=true;
  pos=V(0.4,1.2,2.0);tgt=V(0.2,1.65,1.0);fov=52;FL.intensity=0.9;FL.position.set(0.5,1.0,2.2);FL.target.position.set(0.2,1.5,1.0);}
 else if(name==='keypadQ'){hero.g.visible=false;pos=V(1.8,3.21,-1.9);tgt=V(1.95,3.2,-2.43);fov=36;}

 else if(name==='stand'){hero.g.position.set(1.62,2.1,-2.12);hero.g.rotation.y=lerp(Math.PI*0.85,0.25,ez((p-0.45)/0.45));o.down=lerp(0.25,0,ez(p*2));
  pos=V(lerp(0.3,0.4,p),2.75,lerp(0.3,0.1,p));tgt=V(1.55,2.95,-2.15);fov=50;}
 else if(name==='type'){hero.g.position.set(1.55,2.1,-2.15);o.reach=1;const n=Math.min(4,Math.floor(p*6));drawKP('0416'.slice(0,n),false,p>0.72);
  pos=V(lerp(1.75,1.8,p),3.23,lerp(-1.85,-1.95,p));tgt=V(1.95,3.2,-2.43);fov=40;}
 else if(name==='open'){hero.g.position.set(1.65,2.1,-2.12);hero.g.rotation.y=0.15;drawKP('0416',false,true);door1(-1.45*ez((p-0.15)/0.7));
  pos=V(0.35,2.85,0.15);tgt=V(1.4,3.0,-2.3);fov=50;}
 else if(name==='through'){door1(-1.45);drawKP('0416',false,true);const w=path([[1.65,-2.12],[1.45,-2.3],[1.45,-2.75]],ez(p*1.15));hero.g.position.set(w[0],2.1,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(1.1,3.0,0.3);tgt=V(1.45,3.0,-2.4);fov=50;}
 else if(name==='enter2'){const w=path([[X0-0.9,2.3],[X0-0.7,1.2],[X0-0.1,0.3]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.92?1:0);
  pos=V(X0+1.25,1.75,-1.7);tgt=V(w[0],1.0,w[1]);fov=60;}
 else if(name==='door2'){const w=path([[X0-0.1,0.3],[X0+0.3,-0.7],[X0+0.45,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X0-0.9,1.6,1.5);tgt=V(X0+0.45,1.15,-1.9);fov=52;}
 else if(name==='buckets'){const w=path([[X0+0.6,-1.7],[X0+0.3,-1.3],[X0+0.0,-0.95]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);if(p>0.9)hero.g.rotation.y=Math.PI*0.6;
  pos=V(lerp(X0+1.45,X0+1.3,p),1.35,lerp(0.15,0.05,p));tgt=V(X0-1.3,0.25,-0.1);fov=56;FL.intensity=1.2;FL.position.set(X0+1.2,1.8,0.2);FL.target.position.set(X0-1.3,0.2,0);}
 else if(name==='peek'){hero.g.position.set(X0-0.85,0,0.21);hero.g.rotation.y=Math.PI/2;o.down=0.55;
  pos=V(X0-0.15,1.45,-0.75);tgt=V(X0-1.2,0.35,0.3);fov=58;FL.intensity=2.0;FL.position.set(X0-0.6,1.9,0.6);FL.target.position.set(X0-1.3,0.1,0.21);}
 else if(name==='memo2'){hero.g.visible=false;FL.intensity=1.6;pos=V(lerp(X0+0.95,X0+1.05,p),1.42,lerp(0.08,0.0,p));tgt=V(X0+1.7,1.35,0);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='knock'){hero.g.position.set(X0+0.25,0,-0.5);hero.g.rotation.y=lerp(Math.PI*0.6,0.1,ez(p*3));o.shock=p>0.3;DOOR2.position.x=X0+0.4+(p>0.3?Math.sin(t*90)*0.003*(Math.sin(t*9)>0?1:0):0);
  pos=V(X0-1.0,1.6,1.95);tgt=V(X0+0.3,1.2,-1.2);fov=55;}
 else if(name==='keypadQ2'){hero.g.visible=false;pos=V(X0+0.85,1.41,-1.7);tgt=V(X0+1.0,1.4,-2.18);fov=36;}

 else if(name==='stand2'){hero.g.position.set(X0+0.75,0,-1.55);hero.g.rotation.y=lerp(Math.PI*0.9,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X0-0.8,1.55,1.4);tgt=V(X0+0.6,1.1,-1.7);fov=52;}
 else if(name==='type2'){hero.g.position.set(X0+0.62,0,-1.95);hero.g.rotation.y=-0.5;o.reach=1;const n=Math.min(4,Math.floor(p*6));drawKP('3875'.slice(0,n),false,p>0.72);
  hero.g.visible=false;pos=V(lerp(X0+0.82,X0+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X0+1.0,1.4,-2.18);fov=40;}
 else if(name==='open2'){hero.g.position.set(X0+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('3875',false,true);door2(-1.45*ez((p-0.15)/0.7));
  pos=V(X0-0.9,1.6,1.4);tgt=V(X0+0.4,1.1,-2.0);fov=52;}
 else if(name==='empty'){door2(-1.45);drawKP('3875',false,true);const w=path([[X0+1.0,-1.5],[X0+0.45,-1.8]],ez(p*1.6));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.6?1:0);o.shock=p>0.6;if(p>0.6)o.headY=Math.sin(t*2.5)*0.5;
  pos=V(X0+0.2,1.55,0.6);tgt=V(X0+0.4,1.1,-2.2);fov=50;FL.intensity=1.0;FL.position.set(X0+0.4,1.5,0.4);FL.target.position.set(X0+0.4,1.0,-2.2);}
 else if(name==='enter3'){const w=path([[X3-0.9,2.3],[X3-0.6,1.2],[X3-0.2,0.4]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.92?1:0);if(p>0.92)o.down=0.4;
  pos=V(X3+1.0,2.2,-1.0);tgt=V(X3-0.2,0.2,0.9);fov=60;}
 else if(name==='door3'){const w=path([[X3-0.2,0.4],[X3+0.2,-0.8],[X3+0.45,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X3-0.9,1.6,1.5);tgt=V(X3+0.45,1.15,-1.9);fov=52;}
 else if(name==='shapes'){const w=path([[X3+0.45,-1.4],[X3-0.1,-0.4],[X3-0.5,0.1]],ez(p*1.3));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.78?Math.PI/2:w[2];walkPose(t,p<0.78?1:0);
  pos=V(lerp(X3+1.35,X3+1.2,p),1.55,lerp(0.9,0.8,p));tgt=V(X3-1.7,1.35,0);fov=56;}
 else if(name==='memo3'){hero.g.visible=false;FL.intensity=1.6;pos=V(lerp(X3+0.95,X3+1.05,p),1.42,lerp(0.48,0.4,p));tgt=V(X3+1.7,1.35,0.4);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='prints'){hero.g.position.set(X3+0.85,0,-0.55);hero.g.rotation.y=lerp(Math.PI*0.3,-Math.PI*0.6,ez(p*2));o.down=0.5;o.shock=p>0.45;
  pos=V(X3-1.4,2.2,1.9);tgt=V(X3+1.1,0.4,-0.9);fov=55;FL.intensity=1.2;FL.position.set(X3+0.2,1.6,0.2);FL.target.position.set(X3+1.5,0,-1.3);}
 else if(name==='keypadQ3'){hero.g.visible=false;pos=V(X3+0.85,1.41,-1.7);tgt=V(X3+1.0,1.4,-2.18);fov=36;}
 else if(name==='stand3'){hero.g.position.set(X3+0.75,0,-1.55);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X3-0.8,1.55,1.4);tgt=V(X3+0.6,1.1,-1.7);fov=52;}
 else if(name==='type3'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('4305'.slice(0,n),false,p>0.72);
  pos=V(lerp(X3+0.82,X3+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X3+1.0,1.4,-2.18);fov=40;}
 else if(name==='open3'){hero.g.position.set(X3+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('4305',false,true);door3(-1.45*ez((p-0.15)/0.7));
  pos=V(X3-0.9,1.6,1.4);tgt=V(X3+0.4,1.1,-2.0);fov=52;}
 else if(name==='out3'){door3(-1.45);drawKP('4305',false,true);const w=path([[X3+1.0,-1.5],[X3+0.45,-1.75],[X3+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X3-0.2,1.6,0.9);tgt=V(X3+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter4'){const w=path([[X4-0.9,2.3],[X4-0.9,1.3],[X4-0.95,0.4]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.9?-Math.PI/2:w[2];walkPose(t,p<0.9?1:0);
  pos=V(X4+1.1,1.9,-1.3);tgt=V(lerp(w[0],X4-0.5,0.5),0.9,lerp(w[1],0.2,0.5));fov=60;}
 else if(name==='door4'){const w=path([[X4-0.95,0.4],[X4+0.1,-0.8],[X4+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X4-0.6,1.6,1.7);tgt=V(X4+0.6,1.15,-1.9);fov=52;}
 else if(name==='dice'){hero.g.position.set(X4-1.05,0,0.2);hero.g.rotation.y=-Math.PI/2;o.down=0.5;
  pos=V(lerp(X4+0.15,X4+0.05,p),lerp(1.95,1.85,p),lerp(1.75,1.6,p));tgt=V(X4-0.45,0.85,0.2);fov=58;FL.intensity=1.2;FL.position.set(X4-0.3,1.9,0.9);FL.target.position.set(X4-0.3,0.8,0.2);}
 else if(name==='memo4'){hero.g.visible=false;FL.intensity=1.6;pos=V(lerp(X4-0.95,X4-1.05,p),1.42,lerp(-0.52,-0.6,p));tgt=V(X4-1.7,1.35,-0.6);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='listen'){hero.g.position.set(X4+0.6,0,-0.4);hero.g.rotation.y=lerp(Math.PI*0.6,-Math.PI/2,ez(p*2.2));o.shock=p>0.35;
  pos=V(X4-1.2,1.6,1.7);tgt=V(X4+0.9,1.2,-0.6);fov=52;}
 else if(name==='diceQ'){hero.g.visible=false;BULB4.visible=false;pos=V(X4-0.3,2.45,0.75);tgt=V(X4-0.3,0.84,0.2);fov=50;}

 else if(name==='stand4'){hero.g.position.set(X4+0.75,0,-1.55);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X4-0.8,1.55,1.4);tgt=V(X4+0.6,1.1,-1.7);fov=52;}
 else if(name==='type4'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('6235'.slice(0,n),false,p>0.72);
  pos=V(lerp(X4+0.82,X4+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X4+1.0,1.4,-2.18);fov=40;}
 else if(name==='open4'){hero.g.position.set(X4+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('6235',false,true);door4(-1.45*ez((p-0.15)/0.7));
  pos=V(X4-0.9,1.6,1.4);tgt=V(X4+0.4,1.1,-2.0);fov=52;}
 else if(name==='out4'){door4(-1.45);drawKP('6235',false,true);const w=path([[X4+1.0,-1.5],[X4+0.45,-1.75],[X4+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X4-0.2,1.6,0.9);tgt=V(X4+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter5'){const w=path([[X5-0.9,2.3],[X5-0.6,1.3],[X5+0.2,0.7]],ez(p*1.1));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.9?-Math.PI/2:w[2];walkPose(t,p<0.9?1:0);if(p>0.9)o.down=-0.25;
  pos=V(X5-1.0,1.8,-1.6);tgt=V(lerp(w[0],X5+1.0,0.4),1.0,lerp(w[1],0.6,0.4));fov=62;}
 else if(name==='door5'){const w=path([[X5+0.2,0.7],[X5+0.3,-0.6],[X5+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X5-0.6,1.6,1.7);tgt=V(X5+0.6,1.15,-1.9);fov=52;}
 else if(name==='bottles'){const w=path([[X5+0.6,-1.5],[X5-0.2,-0.6],[X5-0.95,-0.1]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI/2:w[2];walkPose(t,p<0.83?1:0);if(p>0.83)o.down=0.35;
  pos=V(lerp(X5+0.7,X5+0.55,p),1.6,lerp(1.4,1.3,p));tgt=V(X5-1.4,1.0,0.0);fov=56;}
 else if(name==='bottlesC'){hero.g.visible=false;FL.intensity=1.4;pos=V(lerp(X5+0.75,X5+0.6,p),1.3,lerp(0.12,0.05,p));tgt=V(X5-1.5,1.0,0.0);FL.position.set(X5-0.5,1.6,0.3);FL.target.position.set(X5-1.5,1.0,0);fov=50;}
 else if(name==='memo5'){hero.g.visible=false;FL.intensity=1.6;pos=V(X5-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X5-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='crack'){hero.g.position.set(X5+0.2,0,-0.1);hero.g.rotation.y=lerp(Math.PI*0.6,-Math.PI/2,ez(p*2.2));o.shock=p>0.35;
  const L=p>0.3?(0.7+0.3*Math.sin(t*5))*Math.min(1,(p-0.3)*5):0;CRACK.material.color.setRGB(1.0*L,0.85*L,0.55*L);
  pos=V(X5-1.2,1.6,1.7);tgt=V(X5+1.0,1.1,-0.6);fov=52;}
 else if(name==='bottlesQ'){hero.g.visible=false;BULB5.visible=false;pos=V(X5+0.65,1.3,0.05);tgt=V(X5-1.5,1.0,0.0);fov=50;FL.intensity=1.2;FL.position.set(X5-0.4,1.6,0.3);FL.target.position.set(X5-1.5,1.0,0);}
 else if(name==='stand5'){hero.g.position.set(X5+0.75,0,-1.55);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X5-0.8,1.55,1.4);tgt=V(X5+0.6,1.1,-1.7);fov=52;}
 else if(name==='type5'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('1683'.slice(0,n),false,p>0.72);
  pos=V(lerp(X5+0.82,X5+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X5+1.0,1.4,-2.18);fov=40;}
 else if(name==='open5'){hero.g.position.set(X5+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('1683',false,true);door5f(-1.45*ez((p-0.15)/0.7));
  pos=V(X5-0.9,1.6,1.4);tgt=V(X5+0.4,1.1,-2.0);fov=52;}
 else if(name==='out5'){door5f(-1.45);drawKP('1683',false,true);const w=path([[X5+1.0,-1.5],[X5+0.45,-1.75],[X5+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X5-0.2,1.6,0.9);tgt=V(X5+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter6'){const w=path([[X6-0.9,2.3],[X6-0.5,1.5],[X6+0.3,1.0]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?-Math.PI*0.75:w[2];walkPose(t,p<0.88?1:0);if(p>0.88)o.down=0.4;
  pos=V(X6-1.2,1.9,-1.5);tgt=V(lerp(w[0],X6+0.9,0.5),0.7,lerp(w[1],0.6,0.5));fov=62;}
 else if(name==='flash'||name==='warm'){hero.g.position.set(X6+0.4,-0.3,1.05);hero.g.rotation.y=-0.91;for(const l of hero.legs)l.rotation.x=-0.9;o.down=0.55;if(name==='warm'){o.reach=1;o.shock=p>0.4;}else o.shock=p>0.5;
  pos=V(lerp(X6+1.55,X6+1.45,p),1.3,lerp(-0.6,-0.5,p));tgt=V(X6+0.6,0.75,0.85);fov=56;}
 else if(name==='door6'){const w=path([[X6+0.45,0.95],[X6+0.3,-0.6],[X6+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X6-0.6,1.6,1.7);tgt=V(X6+0.6,1.15,-1.9);fov=52;}
 else if(name==='board'){const w=path([[X6+0.6,-1.5],[X6-0.2,-0.7],[X6-0.95,-0.35]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI/2:w[2];walkPose(t,p<0.83?1:0);
  pos=V(lerp(X6+1.0,X6+0.9,p),1.6,lerp(1.8,1.7,p));tgt=V(lerp(w[0],X6-1.2,0.5),1.1,-0.2);fov=60;}
 else if(name==='boardC'||name==='boardQ'){hero.g.visible=false;FL.intensity=1.0;pos=V(name==='boardQ'?X6+0.95:lerp(X6+1.0,X6+0.85,p),1.4,0.02);tgt=V(X6-1.7,1.4,0);FL.position.set(X6+0.2,1.8,0.2);FL.target.position.set(X6-1.7,1.4,0);fov=52;}
 else if(name==='memo6'){hero.g.visible=false;FL.intensity=1.6;pos=V(X6-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X6-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='stand6'){hero.g.position.set(X6+0.75,0,-1.55);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X6-0.8,1.55,1.4);tgt=V(X6+0.6,1.1,-1.7);fov=52;}
 else if(name==='type6'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('2749'.slice(0,n),false,p>0.72);
  pos=V(lerp(X6+0.82,X6+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X6+1.0,1.4,-2.18);fov=40;}
 else if(name==='open6'){hero.g.position.set(X6+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('2749',false,true);door6f(-1.45*ez((p-0.15)/0.7));
  pos=V(X6-0.9,1.6,1.4);tgt=V(X6+0.4,1.1,-2.0);fov=52;}
 else if(name==='out6'){door6f(-1.45);drawKP('2749',false,true);const w=path([[X6+1.0,-1.5],[X6+0.45,-1.75],[X6+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X6-0.2,1.6,0.9);tgt=V(X6+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter7'){const w=path([[X7-0.9,2.3],[X7-0.7,1.3],[X7-0.3,0.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?Math.PI/2:w[2];walkPose(t,p<0.88?1:0);
  pos=V(X7+1.2,1.8,-1.4);tgt=V(lerp(w[0],X7-1.0,0.4),1.0,lerp(w[1],0.2,0.4));fov=62;}
 else if(name==='door7'){const w=path([[X7-0.3,0.6],[X7+0.2,-0.6],[X7+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X7-0.6,1.6,1.7);tgt=V(X7+0.6,1.15,-1.9);fov=52;}
 else if(name==='lines'){const w=path([[X7+0.6,-1.5],[X7-0.1,-0.9],[X7-0.85,-0.55]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI/2:w[2];walkPose(t,p<0.83?1:0);
  pos=V(lerp(X7+1.1,X7+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(lerp(w[0],X7-1.2,0.3),1.1,lerp(w[1],-0.2,0.3));fov=62;}
 else if(name==='linesC'||name==='linesQ'){hero.g.visible=false;FL.intensity=1.0;pos=V(name==='linesQ'?X7+1.3:lerp(X7+1.45,X7+1.3,p),1.35,0.0);tgt=V(X7-1.7,1.35,0);FL.position.set(X7+0.2,1.8,0.2);FL.target.position.set(X7-1.7,1.35,0);fov=50;}
 else if(name==='memo7'){hero.g.visible=false;FL.intensity=1.6;pos=V(X7-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X7-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='dust'){hero.g.position.set(X7-1.15,0,-0.35);hero.g.rotation.y=Math.PI*0.9;o.down=0.6;o.shock=p>0.45;if(p>0.6)o.headY=Math.sin(t*2.5)*0.5;
  pos=V(lerp(X7+0.55,X7+0.45,p),1.75,lerp(1.7,1.6,p));tgt=V(X7-1.2,0.6,0.3);fov=56;FL.intensity=1.0;FL.position.set(X7-0.3,1.6,1.0);FL.target.position.set(X7-1.5,0,0.3);}

 else if(name==='stand7'){hero.g.position.set(X7+0.75,0,-1.55);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.2,0,ez(p*2));
  pos=V(X7-0.8,1.55,1.4);tgt=V(X7+0.6,1.1,-1.7);fov=52;}
 else if(name==='type7'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('3816'.slice(0,n),false,p>0.72);
  pos=V(lerp(X7+0.82,X7+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X7+1.0,1.4,-2.18);fov=40;}
 else if(name==='open7'){hero.g.position.set(X7+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('3816',false,true);door7f(-1.45*ez((p-0.15)/0.7));
  pos=V(X7-0.9,1.6,1.4);tgt=V(X7+0.4,1.1,-2.0);fov=52;}
 else if(name==='out7'){door7f(-1.45);drawKP('3816',false,true);const w=path([[X7+1.0,-1.5],[X7+0.45,-1.75],[X7+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X7-0.2,1.6,0.9);tgt=V(X7+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter8'){const w=path([[X8-0.9,2.3],[X8-0.6,1.3],[X8-0.2,0.5]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?Math.PI/2:w[2];walkPose(t,p<0.88?1:0);if(p>0.88)o.headY=Math.sin(t*2)*0.3;
  pos=V(X8+1.2,1.8,-1.4);tgt=V(lerp(w[0],X8-1.0,0.4),1.0,lerp(w[1],0.2,0.4));fov=62;}
 else if(name==='door8'){const w=path([[X8-0.2,0.5],[X8+0.2,-0.6],[X8+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X8-0.6,1.6,1.7);tgt=V(X8+0.6,1.15,-1.9);fov=52;}
 else if(name==='clocks'){const w=path([[X8+0.6,-1.5],[X8-0.1,-0.6],[X8-0.8,0.0]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI/2:w[2];walkPose(t,p<0.83?1:0);
  pos=V(lerp(X8+1.1,X8+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(lerp(w[0],X8-1.2,0.3),1.2,lerp(w[1],0.0,0.3));fov=62;}
 else if(name==='clocksC'||name==='clocksQ'){hero.g.visible=false;FL.intensity=1.0;pos=V(name==='clocksQ'?X8+1.55:lerp(X8+1.6,X8+1.45,p),1.45,0.0);tgt=V(X8-1.7,1.45,0);FL.position.set(X8+0.2,1.8,0.2);FL.target.position.set(X8-1.7,1.45,0);fov=60;}
 else if(name==='memo8'){hero.g.visible=false;FL.intensity=1.6;pos=V(X8-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X8-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='prints'){hero.g.position.set(X8-1.15,0,0.35);hero.g.rotation.y=lerp(Math.PI*0.5,-Math.PI*0.75,ez(p*2));o.down=0.55;o.shock=p>0.45;
  pos=V(X8+1.2,1.7,1.9);tgt=V(X8-0.4,0.3,-0.7);fov=56;FL.intensity=1.0;FL.position.set(X8-0.3,1.7,0.6);FL.target.position.set(X8,0,-1.2);}
 else if(name==='stand8'){hero.g.position.set(X8+0.75,0,-1.45);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.35,0,ez(p*2));
  pos=V(X8-0.8,1.55,1.4);tgt=V(X8+0.6,1.1,-1.7);fov=52;}
 else if(name==='type8'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('5297'.slice(0,n),false,p>0.72);
  pos=V(lerp(X8+0.82,X8+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X8+1.0,1.4,-2.18);fov=40;}
 else if(name==='open8'){hero.g.position.set(X8+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('5297',false,true);door8f(-1.45*ez((p-0.15)/0.7));
  pos=V(X8-0.9,1.6,1.4);tgt=V(X8+0.4,1.1,-2.0);fov=52;}
 else if(name==='out8'){door8f(-1.45);drawKP('5297',false,true);const w=path([[X8+1.0,-1.5],[X8+0.45,-1.75],[X8+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X8-0.2,1.6,0.9);tgt=V(X8+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter9'){const w=path([[X9-0.9,2.3],[X9-0.6,1.3],[X9-0.2,0.5]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?Math.PI/2:w[2];walkPose(t,p<0.88?1:0);if(p>0.88)o.headY=Math.sin(t*2)*0.3;
  pos=V(X9+1.2,1.8,-1.4);tgt=V(lerp(w[0],X9-1.0,0.4),1.0,lerp(w[1],0.2,0.4));fov=62;}
 else if(name==='door9'){const w=path([[X9-0.2,0.5],[X9+0.2,-0.6],[X9+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X9-0.6,1.6,1.7);tgt=V(X9+0.6,1.15,-1.9);fov=52;}
 else if(name==='cords'){const w=path([[X9+0.15,-1.6],[X9-0.2,-1.0],[X9-0.8,-0.7]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI*0.42:w[2];walkPose(t,p<0.83?1:0);
  pos=V(lerp(X9+1.1,X9+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(X9-0.95,1.15,-0.4);fov=64;}
 else if(name==='cordsC'||name==='cordsQ'){hero.g.visible=false;FL.intensity=1.0;const q=name==='cordsQ';pos=V(q?X9+0.75:lerp(X9+0.85,X9+0.6,p),1.4,0);tgt=V(X9-1.7,1.4,0);FL.position.set(X9+0.2,1.9,0.3);FL.target.position.set(X9-1.7,1.4,0);fov=62;}
 else if(name==='memo9'){hero.g.visible=false;FL.intensity=1.6;pos=V(X9-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X9-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='selfie'){hero.g.position.set(X9+0.3,0,-0.6);hero.g.rotation.y=Math.PI;FL.intensity=0.7;pos=V(X9+0.3,1.5,0.9);tgt=V(X9+0.3,1.42,-0.6);FL.position.set(X9+0.2,1.7,1.0);FL.target.position.copy(tgt);fov=60;}
 else if(name==='photo'){const w=path([[X9-0.35,0.35],[X9+0.2,0.25],[X9+0.8,0.55]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?-Math.PI/2:w[2];walkPose(t,p<0.83?1:0);
  pos=V(X9-1.2,1.65,1.75);tgt=V(X9+0.9,1.25,0.1);fov=56;}
 else if(name==='photoC'){hero.g.visible=false;FL.intensity=0.7;pos=V(lerp(X9+0.75,X9+0.95,ez(p)),1.5,0.2);tgt=V(X9+1.7,1.5,0.2);FL.position.set(X9+0.4,1.7,0.5);FL.target.position.copy(tgt);fov=46;}

 else if(name==='stand9'){hero.g.position.set(X9+0.75,0,-1.45);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.35,0,ez(p*2));
  pos=V(X9-0.8,1.55,1.4);tgt=V(X9+0.6,1.1,-1.7);fov=52;}
 else if(name==='type9'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('6731'.slice(0,n),false,p>0.72);
  pos=V(lerp(X9+0.82,X9+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X9+1.0,1.4,-2.18);fov=40;}
 else if(name==='open9'){hero.g.position.set(X9+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('6731',false,true);door9f(-1.45*ez((p-0.15)/0.7));
  pos=V(X9-0.9,1.6,1.4);tgt=V(X9+0.4,1.1,-2.0);fov=52;}
 else if(name==='out9'){door9f(-1.45);drawKP('6731',false,true);const w=path([[X9+1.0,-1.5],[X9+0.45,-1.75],[X9+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X9-0.2,1.6,0.9);tgt=V(X9+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter10'){const w=path([[X10-0.9,2.3],[X10-0.6,1.3],[X10-0.2,0.5]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?Math.PI/2:w[2];walkPose(t,p<0.88?1:0);if(p>0.88)o.headY=Math.sin(t*2)*0.3;
  pos=V(X10+1.2,1.8,-1.4);tgt=V(lerp(w[0],X10-1.0,0.4),1.0,lerp(w[1],0.2,0.4));fov=62;}
 else if(name==='door10'){const w=path([[X10-0.2,0.5],[X10+0.2,-0.6],[X10+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X10-0.6,1.6,1.7);tgt=V(X10+0.6,1.15,-1.9);fov=52;}
 else if(name==='memo10'){hero.g.visible=false;FL.intensity=1.6;pos=V(X10-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X10-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='paper'){const w=path([[X10+0.15,-1.6],[X10-0.2,-0.9],[X10-0.85,-0.55]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI*0.42:w[2];walkPose(t,p<0.83?1:0);if(p>0.83)o.headY=Math.sin(t*3)*0.4;
  pos=V(lerp(X10+1.1,X10+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(X10-0.95,1.2,-0.3);fov=64;}
 else if(name==='paperC'||name==='paperQ'){hero.g.visible=false;FL.intensity=1.0;const q=name==='paperQ';pos=V(q?X10+0.6:lerp(X10+0.7,X10+0.45,p),1.45,0);tgt=V(X10-1.7,1.45,0);FL.position.set(X10+0.2,1.9,0.3);FL.target.position.set(X10-1.7,1.45,0);fov=56;}
 else if(name==='camera'){hero.g.position.set(X10-0.1,0,-0.2);hero.g.rotation.y=lerp(Math.PI/2,-Math.PI*0.72,ez(p*2));o.shock=p>0.45;if(p>0.5)o.down=-0.3;
  pos=V(X10-0.7,1.55,1.9);tgt=V(X10+0.25,1.5,-1.0);fov=60;}
 else if(name==='cameraC'){hero.g.visible=false;pos=V(lerp(X10+0.9,X10+1.1,ez(p)),2.1,lerp(-1.3,-1.5,ez(p)));tgt=V(X10+1.5,2.35,-1.95);fov=42;}
 else if(name==='stand10'){hero.g.position.set(X10+0.75,0,-1.45);hero.g.rotation.y=lerp(-Math.PI*0.55,0.1,ez((p-0.4)/0.45));o.down=lerp(0.35,0,ez(p*2));
  pos=V(X10-0.8,1.55,1.4);tgt=V(X10+0.6,1.1,-1.7);fov=52;}
 else if(name==='type10'){hero.g.visible=false;const n=Math.min(4,Math.floor(p*6));drawKP('6981'.slice(0,n),false,p>0.72);
  pos=V(lerp(X10+0.82,X10+0.86,p),1.43,lerp(-1.62,-1.7,p));tgt=V(X10+1.0,1.4,-2.18);fov=40;}
 else if(name==='open10'){hero.g.position.set(X10+1.0,0,-1.5);hero.g.rotation.y=0.3;drawKP('6981',false,true);door10f(-1.45*ez((p-0.15)/0.7));
  pos=V(X10-0.9,1.6,1.4);tgt=V(X10+0.4,1.1,-2.0);fov=52;}
 else if(name==='out10'){door10f(-1.45);drawKP('6981',false,true);const w=path([[X10+1.0,-1.5],[X10+0.45,-1.75],[X10+0.4,-2.6]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.9?1:0);
  pos=V(X10-0.2,1.6,0.9);tgt=V(X10+0.4,1.1,-2.2);fov=50;}
 else if(name==='enter11'){const w=path([[X11-0.9,2.3],[X11-0.6,1.3],[X11-0.2,0.5]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.88?Math.PI/2:w[2];walkPose(t,p<0.88?1:0);if(p>0.88)o.headY=Math.sin(t*2)*0.3;
  pos=V(X11+1.2,1.8,-1.4);tgt=V(lerp(w[0],X11-1.0,0.4),1.0,lerp(w[1],0.2,0.4));fov=62;}
 else if(name==='door11'){const w=path([[X11-0.2,0.5],[X11+0.2,-0.6],[X11+0.6,-1.75]],ez(p*1.15));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=w[2];walkPose(t,p<0.85?1:0);if(p>0.85)o.reach=1;
  pos=V(X11-0.6,1.6,1.7);tgt=V(X11+0.6,1.15,-1.9);fov=52;}
 else if(name==='memo10'){hero.g.visible=false;FL.intensity=1.6;pos=V(X11-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X11-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='paper'){const w=path([[X11+0.15,-1.6],[X11-0.2,-0.9],[X11-0.85,-0.55]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI*0.42:w[2];walkPose(t,p<0.83?1:0);if(p>0.83)o.headY=Math.sin(t*3)*0.4;
  pos=V(lerp(X11+1.1,X11+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(X11-0.95,1.2,-0.3);fov=64;}
 else if(name==='paperC'||name==='paperQ'){hero.g.visible=false;FL.intensity=1.0;const q=name==='paperQ';pos=V(q?X11+0.6:lerp(X11+0.7,X11+0.45,p),1.45,0);tgt=V(X11-1.7,1.45,0);FL.position.set(X11+0.2,1.9,0.3);FL.target.position.set(X11-1.7,1.45,0);fov=56;}
 else if(name==='memo11'){hero.g.visible=false;FL.intensity=1.6;pos=V(X11-0.6,1.42,lerp(-1.2,-1.32,p));tgt=V(X11-0.6,1.4,-2.2);FL.position.copy(pos);FL.target.position.copy(tgt);fov=46;}
 else if(name==='cal'){const w=path([[X11+0.15,-1.6],[X11-0.2,-0.9],[X11-0.85,-0.55]],ez(p*1.2));hero.g.position.set(w[0],0,w[1]);hero.g.rotation.y=p>0.83?Math.PI*0.42:w[2];walkPose(t,p<0.83?1:0);if(p>0.83)o.headY=Math.sin(t*3)*0.4;
  pos=V(lerp(X11+1.1,X11+1.0,p),1.6,lerp(1.8,1.7,p));tgt=V(X11-0.95,1.2,-0.3);fov=64;}
 else if(name==='calC'||name==='calQ'){hero.g.visible=false;FL.intensity=1.0;const q=name==='calQ';pos=V(q?X11+0.55:lerp(X11+0.65,X11+0.45,p),1.4,0);tgt=V(X11-1.7,1.4,0);FL.position.set(X11+0.2,1.9,0.3);FL.target.position.set(X11-1.7,1.4,0);fov=56;}
 else if(name==='point24'){hero.g.position.set(X11-1.15,0,0.45);hero.g.rotation.y=Math.PI*0.5;o.reach=p>0.3?1:0;o.shock=p>0.55;
  pos=V(X11+0.6,1.55,-1.2);tgt=V(X11-1.3,1.25,0.2);fov=58;}
 else if(name==='cal24'){hero.g.visible=false;FL.intensity=1.1;pos=V(lerp(X11-0.95,X11-1.05,ez(p)),1.15,-0.12);tgt=V(X11-1.7,1.15,-0.12);FL.position.set(X11-0.9,1.4,0.3);FL.target.position.copy(tgt);fov=40;}
 const hy=hero.g.position.y;face2(o);hero.g.position.y+=hy;
 CAM.position.copy(pos).add(V(Math.sin(t*1.7)*0.006,Math.sin(t*2.3)*0.006,0));CAM.fov=fov;CAM.updateProjectionMatrix();CAM.lookAt(tgt);
 for(const L of[LIGHT,LIGHT2,LIGHT3,LIGHT4,LIGHT5,LIGHT6,LIGHT7,LIGHT8,LIGHT9,LIGHT10,LIGHT11])L.visible=Math.abs(L.position.x-pos.x)<10;
 R.render(SC,CAM);return R.domElement;};
// 写真の中身：主人公を正面から写す
window.takePhoto=()=>{window.SHOT('selfie',0,0.5);const g=PHCV.getContext('2d');g.fillStyle='#e9e3d2';g.fillRect(0,0,640,760);g.filter='sepia(0.45) contrast(0.95)';g.drawImage(R.domElement,140,480,800,800,40,40,560,560);g.filter='none';
 for(let k=0;k<2500;k++){g.fillStyle=`rgba(90,70,40,${Math.random()*0.12})`;g.fillRect(Math.random()*640,Math.random()*760,2,2);}PHT.needsUpdate=true;};

takePhoto();
