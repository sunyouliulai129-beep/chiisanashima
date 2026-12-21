// 「あけちゃダメ」3D（three.js・なめらかな人と教室）
(function(){
const T=THREE;
const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.min(1,Math.max(0,x)),ez=x=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;};
const glc=document.createElement('canvas');glc.width=1080;glc.height=1920;
let HALLP,H9,H9L,H9E,TUN,TL,TEND,TBK,TSH,LKD,NBD,LKL,R,SC,CAM,P={},BOARDTX,BOARDCV,DOOR,KNOB,SH1,SH2,GLASS,BDOOR,SH3,PHONE,PHCV,PHTX;
const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:0.75,metalness:0},o));
function mesh(g,m,x,y,z,par){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(par||SC).add(o);return o;}
const box=(w,h,d,m,x,y,z,par)=>mesh(new T.BoxGeometry(w,h,d),m,x,y+h/2,z,par);
// ---------- 人 ----------
function person(o){
  const g=new T.Group(),s=o.girl;
  const skin=M(o.skin,{roughness:0.6}),hair=M(o.hair,{roughness:0.45}),coat=M('#1E2840',{roughness:0.8}),white=M('#F2F2F0'),low=M(o.low),shoe=M('#2A1E18',{roughness:0.4}),tie=M(o.tie);
  // 脚
  for(const sx of[-1,1]){
    const leg=mesh(new T.CapsuleGeometry(s?0.055:0.07,s?0.42:0.62,6,12),s?skin:low,sx*0.1,s?0.34:0.43,0,g);
    if(s){mesh(new T.CapsuleGeometry(0.058,0.22,6,12),M('#262A36'),sx*0.1,0.2,0,g);}
    const sh=mesh(new T.CapsuleGeometry(0.06,0.12,6,10),shoe,sx*0.1,0.05,-0.05,g);sh.rotation.x=Math.PI/2;
  }
  if(s){const sk=mesh(new T.CylinderGeometry(0.17,0.29,0.36,24,1,true),M('#3C4152',{side:T.DoubleSide}),0,0.72,0,g);}
  // 胴（ブレザー）
  const torso=mesh(new T.CylinderGeometry(0.17,s?0.16:0.18,0.52,24),coat,0,1.12,0,g);torso.scale.z=0.72;
  const col=mesh(new T.CylinderGeometry(0.06,0.1,0.18,16),white,0,1.32,-0.07,g);col.scale.z=0.5;
  if(s){const rb=mesh(new T.SphereGeometry(0.028,12,8),tie,0,1.33,-0.125,g);rb.scale.set(1.7,0.8,0.6);}
  else{mesh(new T.BoxGeometry(0.045,0.26,0.01),tie,0,1.12,-0.125,g);}
  for(const sx of[-1,1])mesh(new T.SphereGeometry(0.03,8,6),M('#C9A54A',{metalness:0.6,roughness:0.3}),sx*0.04,1.02-(sx>0?0.1:0),-0.125,g);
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
  SC.add(g);return {g,head,arms,face};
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
// ---------- 教室 ----------
const DOORX=4.97,DZ0=-4.7,DZ1=-3.5,DH=2.2,BZ0=3.6,BZ1=4.8,PIV=new T.Vector3(4.925,0.98,-3.66);
function build(){
  R=new T.WebGLRenderer({canvas:glc,antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=0.82;
  SC=new T.Scene();SC.background=new T.Color('#120F16');SC.fog=new T.Fog('#1A1520',7,18);
  CAM=new T.PerspectiveCamera(42,1080/1920,0.03,60);
  SC.add(new T.HemisphereLight('#6A74A0','#2A1C14',0.32));
  const sun=new T.DirectionalLight('#FF9A55',2.1);sun.position.set(-9,4.2,1.5);sun.target.position.set(2,0.5,-1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:6,bottom:-4,near:1,far:25});sun.shadow.bias=-0.0008;sun.shadow.normalBias=0.03;SC.add(sun);SC.add(sun.target);
  const fill=new T.PointLight('#8FA8FF',0.35,9,2);fill.position.set(1.2,2.4,-0.8);SC.add(fill);
  const wall=M('#B8B0A0',{roughness:0.95}),wood=M('#7A5634',{roughness:0.6}),floor=M('#6A4C32',{roughness:0.55}),metal=M('#8A929C',{metalness:0.5,roughness:0.4});
  box(10.4,0.1,12.4,floor,0,-0.1,0);
  for(let z=-6;z<6;z+=0.5)box(10.3,0.002,0.015,M('#4E3824'),0,0.001,z);
  box(10.4,0.1,12.4,M('#9C978E'),0,3.2,0);
  for(const z of [-3,0,3])for(const x of [-2.5,2.5])box(0.3,0.06,2.0,M('#D8D8D0',{emissive:'#222',roughness:0.3}),x,3.13,z);
  // 前
  box(10.4,3.2,0.1,wall,0,0,-6.05);box(10.2,0.3,0.05,wood,0,0,-6.0);
  box(6.3,1.55,0.05,wood,0,0.85,-5.98);
  BOARDCV=document.createElement('canvas');BOARDCV.width=2048;BOARDCV.height=500;BOARDTX=new T.CanvasTexture(BOARDCV);BOARDTX.encoding=T.sRGBEncoding;
  const bd=mesh(new T.PlaneGeometry(6,1.45),new T.MeshStandardMaterial({map:BOARDTX,roughness:0.95}),0,1.625,-5.95);
  box(6.0,0.04,0.14,wood,0,0.86,-5.88);
  box(1.7,0.9,0.75,wood,0,0,-4.7);box(1.8,0.05,0.85,M('#8A6A4A'),0,0.9,-4.7);
  // うしろ
  box(10.4,3.2,0.1,wall,0,0,6.05);for(let x=-2.0;x<=4.4;x+=0.8)box(0.76,1.2,0.45,M('#8090A0',{roughness:0.5,metalness:0.2}),x,0,5.8);

  // 掃除用具ロッカー（背の高い2つ・中は空洞）
  {const lm=M('#7C8894',{roughness:0.45,metalness:0.35}),dk=M('#1A1C20',{roughness:0.9});
   const mk=(cx)=>{box(0.03,1.95,0.7,lm,cx-0.55,0,5.65);box(0.03,1.95,0.7,lm,cx+0.55,0,5.65);box(1.13,0.03,0.7,lm,cx,1.95,5.65);box(1.1,0.05,0.7,lm,cx,0,5.65);box(1.1,1.95,0.02,M('#5E6670',{roughness:0.6}),cx,0,5.99);
     const d=new T.Group();d.position.set(cx-0.55,0,5.29);SC.add(d);box(1.1,1.92,0.025,lm,0.55,0.02,0,d);
     for(let k=0;k<5;k++)box(0.5,0.018,0.006,dk,0.55,1.5+k*0.06,-0.014,d);
     box(0.03,0.12,0.03,M('#333'),1.0,1.0,-0.03,d);return d;};
   LKD=mk(-4.35);NBD=mk(-3.2);
   const hole=mesh(new T.PlaneGeometry(0.5,0.32),new T.MeshBasicMaterial({color:'#000'}),-4.35,0.22,5.975);hole.rotation.y=Math.PI;
   LKL=new T.PointLight('#7088B0',0,2.2,2);LKL.position.set(-4.35,1.75,5.38);SC.add(LKL);}
  // 左の窓
  box(0.1,0.95,12.4,wall,-5.05,0,0);box(0.1,0.65,12.4,wall,-5.05,2.55,0);
  const sky=new T.MeshBasicMaterial({color:'#F0965A'}),sky2=new T.MeshBasicMaterial({color:'#FFC48A'});
  for(let z=-5.4;z<6;z+=2.7){mesh(new T.PlaneGeometry(2.6,0.8),sky,-5.06,1.35,z+1.35).rotation.y=Math.PI/2;mesh(new T.PlaneGeometry(2.6,0.8),sky2,-5.06,2.15,z+1.35).rotation.y=Math.PI/2;box(0.06,1.6,0.08,M('#DADAD6'),-5.0,0.95,z);}
  box(0.06,0.06,12.2,M('#DADAD6'),-5.0,1.72,0);
  for(let z=-5;z<6;z+=2.7)box(0.04,1.7,1.0,M('#D8CBA8',{roughness:1}),-4.92,0.92,z+0.3);// カーテン
  // 右の壁とドア
  box(0.1,3.2,DZ0+6.2,wall,5.05,0,(DZ0-6.2)/2);box(0.1,3.2,BZ0-DZ1,wall,5.05,0,(DZ1+BZ0)/2);box(0.1,3.2,6.2-BZ1,wall,5.05,0,(BZ1+6.2)/2);box(0.1,3.2-DH,BZ1-BZ0,wall,5.05,DH,(BZ0+BZ1)/2);box(0.08,0.09,BZ1-BZ0+0.18,wood,4.99,DH,(BZ0+BZ1)/2);box(0.1,3.2-DH,DZ1-DZ0,wall,5.05,DH,(DZ0+DZ1)/2);
  box(0.08,0.09,DZ1-DZ0+0.18,wood,4.99,DH,(DZ0+DZ1)/2);box(0.08,DH,0.09,wood,4.99,0,DZ0-0.045);box(0.08,DH,0.09,wood,4.99,0,DZ1+0.045);
  DOOR=new T.Group();SC.add(DOOR);
  const zc=(DZ0+DZ1)/2;
  const dm=M('#7E5532',{roughness:0.55}),wz0=zc-0.05-0.31,wz1=zc-0.05+0.31;
  box(0.05,1.31,DZ1-DZ0,dm,DOORX,0,zc,DOOR);box(0.05,DH-2.03,DZ1-DZ0,dm,DOORX,2.03,zc,DOOR);
  box(0.05,0.72,wz0-DZ0,dm,DOORX,1.31,(DZ0+wz0)/2,DOOR);box(0.05,0.72,DZ1-wz1,dm,DOORX,1.31,(wz1+DZ1)/2,DOOR);
  // すりガラス
  GLASS=mesh(new T.PlaneGeometry(0.62,0.72),new T.MeshStandardMaterial({color:'#B8C6D2',transparent:true,opacity:0.55,roughness:0.15,emissive:'#1A2028'}),DOORX,1.67,zc-0.05,DOOR);GLASS.rotation.y=-Math.PI/2;
  box(0.02,0.04,0.7,wood,DOORX-0.03,1.29,zc-0.05,DOOR);box(0.02,0.04,0.7,wood,DOORX-0.03,2.02,zc-0.05,DOOR);
  // ガラスのむこう（廊下の明かりと影）
  const hall=mesh(new T.PlaneGeometry(1.6,2.4),new T.MeshBasicMaterial({color:'#262C36'}),DOORX+0.6,1.2,zc,DOOR);hall.rotation.y=-Math.PI/2;HALLP=hall;
  const shm=new T.MeshBasicMaterial({color:'#0C0A0E'});
  const mkSh=()=>{const g=new T.Group();const h=new T.Mesh(new T.SphereGeometry(0.12,20,16),shm);h.scale.set(1,1.15,1);h.position.y=1.66;g.add(h);
    const b=new T.Mesh(new T.CylinderGeometry(0.16,0.26,0.75,20),shm);b.position.y=1.15;g.add(b);
    const n=new T.Mesh(new T.CylinderGeometry(0.05,0.06,0.15,10),shm);n.position.y=1.5;g.add(n);g.position.set(DOORX+0.25,0,zc);DOOR.add(g);return g;};
  SH1=mkSh();SH2=mkSh();SH2.scale.set(1.25,1.3,1.25);
  // ドアノブ
  mesh(new T.BoxGeometry(0.012,0.17,0.06),metal,PIV.x+0.012,PIV.y-0.06,PIV.z,DOOR);
  KNOB=new T.Group();KNOB.position.copy(PIV);DOOR.add(KNOB);
  mesh(new T.CylinderGeometry(0.02,0.02,0.035,16),M('#B8BEC8',{metalness:0.35,roughness:0.3}),-0.005,0,0,KNOB).rotation.z=Math.PI/2;
  const lv=mesh(new T.CapsuleGeometry(0.011,0.11,6,12),M('#C8CED8',{metalness:0.35,roughness:0.25}),-0.022,0,-0.065,KNOB);lv.rotation.x=Math.PI/2;
  mesh(new T.BoxGeometry(0.01,0.03,0.016),M('#222'),PIV.x+0.006,PIV.y-0.12,PIV.z,DOOR);
  // 机といす
  const top=M('#B8895A',{roughness:0.5});
  for(const x of [-3.3,-1.1,1.1,3.0])for(const z of [-2.6,-0.6,1.4,3.4]){
    box(0.72,0.04,0.5,top,x,0.7,z);box(0.68,0.16,0.44,M('#8A929C',{metalness:0.4,roughness:0.5}),x,0.54,z);
    for(const dx of[-0.32,0.32])for(const dz of[-0.2,0.2])box(0.035,0.7,0.035,metal,x+dx,0,z+dz);
    box(0.42,0.035,0.4,top,x,0.42,z+0.58);box(0.42,0.36,0.03,top,x,0.5,z+0.79);
    for(const dx of[-0.18,0.18])for(const dz of[0.42,0.76])box(0.03,0.42,0.03,metal,x+dx,0,z+dz);
  }
  // うしろのドア（引き戸）とその先の暗いろうか
  mesh(new T.PlaneGeometry(2.2,3),new T.MeshBasicMaterial({color:'#060508'}),5.7,1.2,(BZ0+BZ1)/2).rotation.y=-Math.PI/2;
  SH3=new T.Group();{const m=new T.MeshBasicMaterial({color:'#020103'});const h=new T.Mesh(new T.SphereGeometry(0.13,20,16),m);h.scale.set(1,1.2,1);h.position.y=1.68;SH3.add(h);const b=new T.Mesh(new T.CylinderGeometry(0.17,0.28,0.9,20),m);b.position.y=1.1;SH3.add(b);
    const em=new T.MeshBasicMaterial({color:'#9AA3B0'});for(const sx of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(0.012,8,6),em);e.position.set(-0.12,1.7,sx*0.04);SH3.add(e);}}
  SH3.position.set(5.45,0,(BZ0+BZ1)/2+0.1);SC.add(SH3);SH3.visible=false;
  BDOOR=new T.Group();SC.add(BDOOR);
  {const dm=M('#7E5532',{roughness:0.55});box(0.05,1.31,BZ1-BZ0,dm,DOORX,0,(BZ0+BZ1)/2,BDOOR);box(0.05,DH-2.03,BZ1-BZ0,dm,DOORX,2.03,(BZ0+BZ1)/2,BDOOR);
   box(0.05,0.72,0.28,dm,DOORX,1.31,BZ0+0.14,BDOOR);box(0.05,0.72,0.28,dm,DOORX,1.31,BZ1-0.14,BDOOR);
   const g=mesh(new T.PlaneGeometry(0.64,0.72),new T.MeshStandardMaterial({color:'#6A747E',transparent:true,opacity:0.7,roughness:0.2}),DOORX,1.67,(BZ0+BZ1)/2,BDOOR);g.rotation.y=-Math.PI/2;
   box(0.03,0.2,0.05,M('#444'),DOORX-0.03,0.95,BZ0+0.12,BDOOR);}
  // スマホ
  PHCV=document.createElement('canvas');PHCV.width=540;PHCV.height=1080;PHTX=new T.CanvasTexture(PHCV);PHTX.encoding=T.sRGBEncoding;
  PHONE=new T.Group();SC.add(PHONE);PHONE.visible=false;
  mesh(new T.BoxGeometry(0.075,0.155,0.009),M('#15161A',{roughness:0.3,metalness:0.3}),0,0,0,PHONE);
  const scr=new T.Mesh(new T.PlaneGeometry(0.068,0.145),new T.MeshBasicMaterial({map:PHTX}));scr.position.z=0.0051;PHONE.add(scr);
  // PART8 トンネル（教室から離れた場所 x=30）
  {TUN=new T.Group();SC.add(TUN);const wm=M('#3A3028',{roughness:1}),fm=M('#2A2420',{roughness:1});
   box(0.9,0.04,10.2,fm,30,-0.04,5,TUN);box(0.9,0.06,10.2,wm,30,0.82,5,TUN);box(0.06,0.86,10.2,wm,29.53,0,5,TUN);box(0.06,0.86,10.2,wm,30.47,0,5,TUN);
   for(let z=0.5;z<10;z+=1.1){box(0.92,0.05,0.08,M('#4A3A2C'),30,0.78,z,TUN);box(0.05,0.8,0.08,M('#4A3A2C'),29.48,0,z,TUN);box(0.05,0.8,0.08,M('#4A3A2C'),30.52,0,z,TUN);}
   TEND=new T.Mesh(new T.PlaneGeometry(0.85,0.8),new T.MeshBasicMaterial({color:'#FFB070',fog:false}));TEND.position.set(30,0.4,10.1);TEND.rotation.y=Math.PI;TUN.add(TEND);
   TBK=new T.Mesh(new T.PlaneGeometry(0.85,0.8),new T.MeshBasicMaterial({color:'#5A6478',fog:false}));TBK.position.set(30,0.4,-0.1);TUN.add(TBK);
   TSH=new T.Group();const sm=new T.MeshBasicMaterial({color:'#050407',fog:false});const hh=new T.Mesh(new T.SphereGeometry(0.16,20,16),sm);hh.scale.set(1,1.15,0.6);TSH.add(hh);
   const sb=new T.Mesh(new T.CylinderGeometry(0.2,0.32,0.5,20),sm);sb.position.y=-0.38;TSH.add(sb);
   const em=new T.MeshBasicMaterial({color:'#C8D0DC',fog:false});for(const sx of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(0.014,8,6),em);e.position.set(sx*0.05,0.02,0.1);TSH.add(e);}
   TSH.position.set(30,0.2,-0.05);TUN.add(TSH);
   TL=new T.PointLight('#DDE6FF',0,4.5,2);SC.add(TL);}
  // PART9 前のドアの外のろうかと、もうひとりの二人
  {H9=new T.Group();SC.add(H9);const hw=M('#7C7A78',{roughness:0.95}),hf=M('#5A4A3C',{roughness:0.5});
   box(2.4,0.04,14,hf,6.3,-0.04,-7,H9);box(2.4,0.06,14,hw,6.3,2.7,-7,H9);box(0.06,2.7,14,hw,7.5,0,-7,H9);box(0.06,2.7,8,hw,5.13,0,-10.2,H9);
   box(0.05,0.12,14,M('#4A3828'),7.45,0,-7,H9);for(let z=-12.5;z<-1;z+=2.4)box(0.04,1.0,1.5,M('#20262E',{roughness:0.3}),7.46,1.1,z,H9);
   H9E=new T.Mesh(new T.PlaneGeometry(2.4,2.7),new T.MeshBasicMaterial({color:'#2C3646',fog:false}));H9E.position.set(6.3,1.35,-13.9);H9.add(H9E);
   H9L=new T.PointLight('#A8C0F0',0,6,2);H9L.position.set(4.7,2.05,-3.75);SC.add(H9L);}
  P.K2=person({skin:'#DCC4B0',hair:'#231C18',low:'#2E3240',tie:'#6E1E2A',iris:'#2A1E18'});
  P.M2=person({skin:'#E2CDBE',hair:'#2E2236',low:'#3C4152',tie:'#C3303A',iris:'#3A2440',girl:1});
  P.K=person({skin:'#F2CBA6',hair:'#231C18',low:'#2E3240',tie:'#6E1E2A',iris:'#2A1E18'});
  P.M=person({skin:'#F7D3B6',hair:'#2E2236',low:'#3C4152',tie:'#C3303A',iris:'#3A2440',girl:1});
}
function drawBoard(txt,n){const c=BOARDCV.getContext('2d');c.fillStyle='#294C3E';c.fillRect(0,0,2048,500);
  for(let k=0;k<60;k++){c.fillStyle='rgba(255,255,255,0.025)';c.fillRect((k*137)%2048,(k*71)%500,300,6);}
  if(txt){const lines=txt.split('\n');let cnt=0;c.font='700 120px "Noto Serif CJK JP","Noto Sans CJK JP",serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#F2EFE4';
    lines.forEach((l,k)=>{const show=l.slice(0,Math.max(0,n-cnt));cnt+=l.length;c.fillText(show,1024-(c.measureText(l).width-c.measureText(show).width)/2,110+k*140);});}
  BOARDTX.needsUpdate=true;}
function drawPhone(msg,n,from){const c=PHCV.getContext('2d');c.fillStyle='#0F1115';c.fillRect(0,0,540,1080);c.fillStyle='#1E222A';c.fillRect(0,0,540,130);
  c.fillStyle='#E8EAEE';c.font='700 44px "Noto Sans CJK JP",sans-serif';c.textAlign='center';c.fillText(from||'先生',270,85);
  if(!msg){c.fillStyle='#2E6BFF';c.beginPath();c.roundRect(40,420,460,170,30);c.fill();c.fillStyle='#fff';c.textAlign='center';c.font='700 44px "Noto Sans CJK JP",sans-serif';c.fillText('新しいメッセージ',270,490);c.font='500 34px "Noto Sans CJK JP",sans-serif';c.fillText(from||'先生',270,550);}
  if(msg){c.textAlign='left';c.font='600 40px "Noto Sans CJK JP",sans-serif';const lines=msg.split('\n');let shown=0;const tot=n;
    c.fillStyle='#2B303A';const bh=60+lines.length*56;c.beginPath();c.roundRect(40,200,460,bh,30);c.fill();c.fillStyle='#F2F3F5';
    lines.forEach((l,k)=>{const s2=l.slice(0,Math.max(0,tot-shown));shown+=l.length;c.fillText(s2,70,260+k*56);});
    c.fillStyle='#8A90A0';c.font='500 28px "Noto Sans CJK JP",sans-serif';c.fillText('19:00',70,200+bh+40);}
  PHTX.needsUpdate=true;}
const face=(x,z,cx,cz)=>Math.atan2(-(cx-x),-(cz-z));
const KAI_D=[3.92,-3.95],KAI_B=[3.25,-2.85],MIKU0=[2.55,-2.15],KAI_H=[2.95,-1.15],MIKU_H=[2.3,0.85];
const WP=[[5.45,4.2],[4.3,3.6],[4.2,2.4],[4.1,0.6],[3.7,-0.1],[3.3,0.1],[3.35,0.7]];
function walkAt(u){let L=0;const sg=[];for(let k=1;k<WP.length;k++){const d=Math.hypot(WP[k][0]-WP[k-1][0],WP[k][1]-WP[k-1][1]);sg.push(d);L+=d;}let r=cl(u)*L;for(let k=0;k<sg.length;k++){if(r<=sg[k]||k===sg.length-1){const f=cl(r/sg[k]);return[lerp(WP[k][0],WP[k+1][0],f),lerp(WP[k][1],WP[k+1][1],f),Math.atan2(WP[k+1][1]-WP[k][1],WP[k+1][0]-WP[k][0])];}r-=sg[k];}}
const SHOTS={
 open:{a:[-1.4,2.2,3.2],b:[-0.4,1.9,1.4],t:[3.9,1.2,-3.8],fov:44},
 miku:{a:[1.1,1.66,-0.85],b:[1.3,1.64,-1.05],t:[2.55,1.36,-2.15],fov:36},
 kai:{a:[1.95,1.66,-3.95],b:[2.12,1.64,-3.82],t:[3.25,1.38,-2.85],fov:36},
 board:{a:[0,1.85,1.6],b:[0,1.8,0.4],t:[0,1.62,-5.95],fov:40},
 door:{a:[2.3,1.6,-3.1],b:[3.15,1.5,-3.7],t:[5.0,1.4,-4.1],fov:46},
 glass:{a:[3.7,1.7,-4.05],b:[4.25,1.68,-4.13],t:[5.0,1.67,-4.15],fov:42},
 mikuC:{a:[1.5,1.64,-1.3],b:[1.62,1.64,-1.4],t:[2.55,1.38,-2.15],fov:38},
 kaiC:{a:[2.22,1.64,-3.75],b:[2.34,1.64,-3.66],t:[3.25,1.39,-2.85],fov:38},
 knob:{a:[4.42,1.12,-4.02],b:[4.6,1.04,-3.9],t:[4.93,0.96,-3.73],fov:38},
 hold:{a:[2.9,1.7,-2.75],b:[3.2,1.62,-3.05],t:[4.7,1.15,-4.0],fov:44},
 phone:{a:[2.0,1.44,-1.47],b:[2.06,1.41,-1.55],t:[2.3,1.28,-1.86],fov:24},
 backdoor:{a:[2.0,1.55,0.2],b:[2.8,1.5,1.7],t:[5.0,1.2,4.2],fov:44},
 backdoorC:{a:[3.55,1.6,2.85],b:[3.95,1.56,3.3],t:[5.0,1.5,4.15],fov:40},
 under:{a:[1.75,1.0,0.35],b:[1.85,0.98,0.45],t:[4.0,0.9,2.0],fov:46,track:1},
 floor:{a:[1.3,1.05,-1.9],b:[1.45,1.02,-1.7],t:[4.2,0.9,2.2],fov:50,track:1},
 hideW:{a:[0.2,2.5,-3.6],b:[0.5,2.35,-3.3],t:[3.0,0.4,0.2],fov:46},
 mikuH:{a:[1.55,0.9,0.1],b:[1.65,0.88,0.2],t:[2.3,0.66,0.85],fov:38},
 kaiH:{a:[2.2,0.9,-1.95],b:[2.3,0.88,-1.85],t:[2.95,0.66,-1.15],fov:38},
 phoneH:{a:[2.05,0.62,0.25],b:[2.12,0.6,0.32],t:[2.42,0.45,0.62],fov:30},
 runC:{a:[1.0,1.55,-0.9],b:[1.7,1.55,0.2],t:[4.4,1.0,3.4],fov:46},
 backK:{a:[2.85,1.58,4.1],b:[2.95,1.58,4.0],t:[4.1,1.3,2.7],fov:38},
 backdoorW:{a:[2.9,1.6,2.0],b:[3.2,1.6,2.45],t:[5.0,1.25,4.2],fov:50},
 mikuB:{a:[2.05,1.58,1.25],b:[2.15,1.58,1.35],t:[3.5,1.28,2.3],fov:38},
 escape:{a:[1.6,1.7,0.6],b:[1.3,1.7,1.0],t:[-3.2,1.0,5.2],fov:50},
 behindK:{a:[2.6,1.25,-0.7],b:[2.8,1.2,-0.35],t:[4.0,1.1,3.8],fov:48},
 lockerW:{a:[-1.2,1.9,2.2],b:[-1.6,1.85,2.8],t:[-4.1,1.0,5.4],fov:48},
 lockerPOV:{a:[-4.35,1.52,5.42],b:[-4.33,1.52,5.4],t:[2.5,1.2,-1.0],fov:58},
 lockerIn:{a:[-4.35,1.58,5.31],b:[-4.35,1.57,5.32],t:[-4.35,1.47,5.9],fov:74},
 lockerW2:{a:[0.4,1.65,2.4],b:[0.1,1.62,2.7],t:[-3.4,1.0,5.2],fov:46},
 boardW:{a:[0,1.8,3.6],b:[0,1.78,2.8],t:[0,1.62,-5.95],fov:40},
 door9:{a:[2.5,1.62,-3.5],b:[2.9,1.58,-3.75],t:[5.0,1.3,-4.1],fov:50},
 door9b:{a:[3.0,1.6,-3.8],b:[3.7,1.58,-3.98],t:[6.5,1.35,-4.2],fov:50},
 twin:{a:[3.3,1.62,-3.85],b:[3.65,1.6,-3.95],t:[5.6,1.3,-4.1],fov:46},
 twinM:{a:[3.9,1.62,-3.9],b:[4.1,1.61,-3.88],t:[5.6,1.34,-3.86],fov:42},
 twinC:{a:[4.35,1.62,-3.92],b:[4.6,1.62,-3.9],t:[5.6,1.4,-3.84],fov:38},
 hall9:{a:[6.75,1.62,-1.9],b:[6.7,1.6,-2.3],t:[6.05,1.15,-9],fov:46},
 tunF:{a:[30,0.42,1.4],b:[30,0.42,2.4],t:[30,0.38,10],fov:60},
 tunB:{a:[30,0.42,3.2],b:[30,0.42,3.0],t:[30,0.4,0],fov:52},
 tunRun:{a:[30,0.42,3.0],b:[30,0.42,8.6],t:[30,0.38,10.5],fov:62},
};
window.draw3d=function(i,t,rel,v,talking,Ln){
  if(!R)build();
  const du=(typeof DU!=='undefined'&&DU[i])||3,sh=SHOTS[v.cam]||SHOTS.open,p=ez(rel/du);
  const pos=[lerp(sh.a[0],sh.b[0],p),lerp(sh.a[1],sh.b[1],p),lerp(sh.a[2],sh.b[2],p)];
  let j=(v.cam==='knob'||v.cam==='glass')?0.003+0.004*p:0.0015;
  CAM.position.set(pos[0]+Math.sin(t*2.3)*j,pos[1]+Math.sin(t*3.1)*j,pos[2]+Math.sin(t*1.9)*j);CAM.fov=sh.fov;CAM.updateProjectionMatrix();if(sh.track&&v.walk){const w=walkAt(lerp(v.walk[0],v.walk[1],cl(rel/du)));CAM.lookAt(w[0],sh.t[1],w[1]);}else CAM.lookAt(sh.t[0],sh.t[1],sh.t[2]);
  // ドア
  let shake=0;if(v.knock){for(const k of[0.18,0.5]){const d=rel-du*k;if(d>0&&d<0.4)shake+=0.012*Math.sin(d*80)*Math.exp(-d*12);}}
  DOOR.position.set(shake,0,shake*0.5);
  SH1.visible=!!(v.shadow||v.cam==='knob');SH1.position.z=(DZ0+DZ1)/2-0.05+Math.sin(t*0.9)*0.03;
  SH2.visible=false;if(v.shadow2){const a=ez((rel-du*0.4)/(du*0.55));if(a>0){SH2.visible=true;SH2.position.set(DOORX+0.6,-0.45+0.55*a,(DZ0+DZ1)/2+0.3-0.08*a);}}
  KNOB.rotation.x=v.cam==='knob'?-ez(rel/(du+0.3))*0.8:0;
  const BE=(typeof EP!=='undefined'&&EP)||{};drawBoard(v.write?v.write:(i>=(BE.boardFrom||0)?(BE.board3d||''):''),v.write?Math.floor(rel*11):999);
  // 人
  const kai=v.hide?KAI_H:(v.kaiAtDoor?KAI_D:KAI_B);const MIKU=v.hide?MIKU_H:MIKU0;const cx=CAM.position.x,cz=CAM.position.z;
  const kr=v.kaiAtDoor?-Math.PI/2:(v.cam==='kai'||v.cam==='kaiC'?face(kai[0],kai[1],cx,cz):(v.lookDoor?face(kai[0],kai[1],5,-4.1):face(kai[0],kai[1],MIKU[0],MIKU[1])));
  const mr=(v.cam==='miku'||v.cam==='mikuC')?face(MIKU[0],MIKU[1],cx,cz):(v.lookDoor?face(MIKU[0],MIKU[1],5,-4.1):(v.cam==='board'?Math.PI:face(MIKU[0],MIKU[1],kai[0],kai[1])));
  P.K.g.position.set(kai[0],0,kai[1]);P.K.g.rotation.y=kr;P.M.g.position.set(MIKU[0],0,MIKU[1]);P.M.g.rotation.y=mr;
  pose(P.K,{talk:talking&&Ln[0]==='H',shock:!!v.shockK,reach:!!v.kaiAtDoor,seed:0.3},t);
  pose(P.M,{talk:talking&&Ln[0]==='Y',shock:!!v.shockM,seed:0.7},t);
  // PART2 の動き
  if(v.knobShake){KNOB.rotation.x=-0.45*Math.abs(Math.sin(t*22))*Math.min(1,rel*3);DOOR.position.x=0.006*Math.sin(t*47);}
  if(v.shadowOut){const a=ez((rel-du*0.25)/(du*0.5));SH1.visible=a<0.98;SH1.position.z-=2.2*a;}
  if(v.atBack||v.run){const KB=[4.1,2.7],MB=[3.5,2.3];let a=1;if(v.run)a=ez(rel/du);
    const k2=[lerp(KAI_H[0],KB[0],a),lerp(KAI_H[1],KB[1],a)],m2=[lerp(MIKU_H[0],MB[0],a),lerp(MIKU_H[1],MB[1],a)];
    P.K.g.position.set(k2[0],v.run?-0.5*(1-a)-Math.abs(Math.sin(t*9))*0.03*(1-a):0,k2[1]);P.M.g.position.set(m2[0],v.run?-0.5*(1-a)-Math.abs(Math.sin(t*9+1))*0.03*(1-a):0,m2[1]);
    P.K.g.rotation.y=v.cam==='backK'?face(k2[0],k2[1],cx,cz):face(k2[0],k2[1],5,4.2);P.M.g.rotation.y=v.cam==='mikuB'?face(m2[0],m2[1],cx,cz):face(m2[0],m2[1],5,4.2);}
  const bo=v.backClose?0.55*(1-ez(rel/0.45)):v.backClosed?0:v.backOpen?ez(rel/(du+0.4))*0.55:(v.backOpenFull?0.55:0);BDOOR.position.z=bo;
  SH3.visible=!!v.backShadow;if(v.backShadow){SH3.position.z=(BZ0+BZ1)/2+0.15-0.1*ez(rel/du);}
  if(v.hide){P.K.g.position.y-=0.78;P.M.g.position.y-=0.8;
    if(v.cam==='mikuH'||v.cam==='phoneH')P.M.g.rotation.y=face(MIKU[0],MIKU[1],cx,cz);else P.M.g.rotation.y=face(MIKU[0],MIKU[1],4.5,3.0);
    if(v.cam==='kaiH')P.K.g.rotation.y=face(kai[0],kai[1],cx,cz);else P.K.g.rotation.y=face(kai[0],kai[1],4.5,3.0);}
  if(v.walk){const u=lerp(v.walk[0],v.walk[1],cl(rel/du));const w=walkAt(u);SH3.visible=true;SH3.position.set(w[0],(v.walk[0]<v.walk[1]?Math.abs(Math.sin(t*5))*0.02:0),w[1]);SH3.rotation.y=-w[2]+Math.PI;}
  else if(!v.backShadow){SH3.position.set(5.45,0,(BZ0+BZ1)/2+0.1);SH3.rotation.y=0;}
  if(v.phone&&v.hide){PHONE.visible=true;PHONE.position.set(2.42+(v.buzz?Math.sin(t*90)*0.002*(Math.sin(t*8)>0?1:0):0),0.45,0.62);PHONE.lookAt(CAM.position);drawPhone(v.msg||'',v.msg?Math.floor(rel*14):0,v.from);}else{
  PHONE.visible=!!v.phone;if(v.phone){PHONE.position.set(2.3+(v.buzz?Math.sin(t*90)*0.002*(Math.sin(t*8)>0?1:0):0),1.28,-1.86);PHONE.lookAt(CAM.position);drawPhone(v.msg||'',v.msg?Math.floor(rel*14):0,v.from);}}

  // PART7 ロッカー
  LKD.rotation.y=0;NBD.rotation.y=0;LKL.intensity=0;LKD.visible=true;
  const KL=v.inLocker?[-4.56,5.8]:[-4.6,5.66],ML=v.inLocker?[-4.14,5.8]:[-4.1,5.66];
  if(v.lkRun){const a=ez(rel/(du*0.65));const k0=[-2.6,3.9],m0=[-3.0,4.3];
    const kk=[lerp(k0[0],KL[0],a),lerp(k0[1],KL[1],a)],mm=[lerp(m0[0],ML[0],a),lerp(m0[1],ML[1],a)];
    P.K.g.position.set(kk[0],Math.abs(Math.sin(t*9))*0.03*(1-a),kk[1]);P.M.g.position.set(mm[0],Math.abs(Math.sin(t*9+1))*0.03*(1-a),mm[1]);
    P.K.g.rotation.y=a<0.8?face(kk[0],kk[1],KL[0],KL[1]):face(KL[0],KL[1],KL[0],4);P.M.g.rotation.y=a<0.8?face(mm[0],mm[1],ML[0],ML[1]):face(ML[0],ML[1],ML[0],4);
    LKD.rotation.y=1.7*(1-ez((rel-du*0.62)/(du*0.3)));}
  if(v.inLocker){P.K.g.position.set(KL[0],0,KL[1]);P.M.g.position.set(ML[0],0,ML[1]);P.K.g.rotation.y=face(KL[0],KL[1],-4.35,5.33);P.M.g.rotation.y=face(ML[0],ML[1],-4.35,5.33);LKL.intensity=v.cam==='lockerIn'?0.9:0;
    if(v.cam==='lockerPOV'||v.cam==='lockerIn')LKD.visible=false;}
  if(v.frontOpen){DOOR.position.z=-1.15*(i===3?ez(rel/(du*0.5)):1);}
  if(v.stalk){const W=[[4.5,-4.1],[4.1,-3.0],[4.1,4.6],[-2.75,4.6]];let Lt=0;const sg=[];for(let k=1;k<W.length;k++){const d=Math.hypot(W[k][0]-W[k-1][0],W[k][1]-W[k-1][1]);sg.push(d);Lt+=d;}
    let r=lerp(v.stalk[0],v.stalk[1],cl(rel/du))*Lt,pp=W[W.length-1],an=Math.PI;for(let k=0;k<sg.length;k++){if(r<=sg[k]){const f=r/sg[k];pp=[lerp(W[k][0],W[k+1][0],f),lerp(W[k][1],W[k+1][1],f)];an=Math.atan2(W[k+1][1]-W[k][1],W[k+1][0]-W[k][0]);break;}r-=sg[k];}
    SH3.visible=true;SH3.position.set(pp[0],v.stalk[0]<v.stalk[1]?Math.abs(Math.sin(t*4))*0.02:0,pp[1]);SH3.rotation.y=v.stalk[0]<v.stalk[1]?-an+Math.PI:-Math.PI/2;}
  if(v.nbOpen)NBD.rotation.y=1.5*ez((rel-du*0.1)/(du*0.6));
  // PART9
  HALLP.visible=!v.open9;H9.visible=!!v.open9;H9L.intensity=v.open9?1.1:0;P.K2.g.visible=P.M2.g.visible=!!v.twins;
  if(v.open9){DOOR.position.z=-1.15*(v.open9===1?ez((rel-du*0.12)/(du*0.95)):1);SH1.visible=false;}
  if(v.twins){const kp=[5.62,-4.36],mp=[5.6,-3.84];P.K2.g.position.set(kp[0],0,kp[1]);P.M2.g.position.set(mp[0],0,mp[1]);
    const tw=(v.cam==='twin'||v.cam==='twinM'||v.cam==='twinC');P.K2.g.rotation.y=face(kp[0],kp[1],tw?cx:3.2,tw?cz:-3.6);P.M2.g.rotation.y=face(mp[0],mp[1],tw?cx:3.2,tw?cz:-3.6);
    pose(P.K2,{seed:0.15},t);pose(P.M2,{talk:talking&&Ln[0]==='S',seed:0.55},t);
    if(v.point){const a=ez(rel/(du*0.5));P.M2.arms[0].rotation.x=1.45*a;P.M2.arms[0].rotation.z=0.1*a;}}
  if(v.far9){SH3.visible=true;SH3.position.set(6.45,Math.abs(Math.sin(t*4))*0.02,lerp(-12.5,-8.2,cl(rel/du)));SH3.rotation.y=Math.PI/2;}
  R.toneMappingExposure=v.slit?1.35:0.82;
  // PART8 トンネル
  TL.intensity=0;
  if(v.tunnel){TL.position.set(CAM.position.x,CAM.position.y+0.05,CAM.position.z+(v.cam==='tunB'?-0.2:0.25));TL.intensity=0.7+0.08*Math.sin(t*7);
    const g=v.endGlow===undefined?0.25:v.endGlow,ge=v.endGrow?lerp(g,1,ez(rel/du)):g;TEND.material.color.setRGB(ge,ge*0.69,ge*0.44);
    TBK.material.color.setRGB(0.05,0.06,0.08);TSH.visible=false;
    if(v.backOpen8){const a=ez((rel-du*0.15)/(du*0.4));TBK.material.color.setRGB(0.05+0.3*a,0.06+0.34*a,0.08+0.4*a);}
    if(v.tunShadow){TBK.material.color.setRGB(0.35,0.4,0.48);TSH.visible=true;const a=ez(rel/(du*0.8));TSH.position.set(30+0.02*Math.sin(t*1.3),-0.25+0.55*a,-0.05+0.15*a);}
    P.K.g.position.y=-50;P.M.g.position.y=-50;R.toneMappingExposure=1.0;}
  R.render(SC,CAM);
  ctx.drawImage(glc,0,0);

  if(v.slit){ctx.save();ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,1080,1920);for(let k=0;k<5;k++){const y=560+k*150;ctx.rect(170,y+60,740,-70);}ctx.fill('evenodd');ctx.restore();}
  const vg=ctx.createRadialGradient(540,860,380,540,860,1300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,'+(0.55+((v.cam==='knob'||v.cam==='glass')?0.25*p:0))+')');ctx.fillStyle=vg;ctx.fillRect(0,0,1080,1920);
};
})();
