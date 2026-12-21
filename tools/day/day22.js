// 22日目（2026-12-21）：A「いかだで地底湖をわたって、光る何かをたしかめる」に決定（19票中8票：YouTube19＋インスタ0。B6・C5）。
// 小島の正体は、地底湖のおとなしい大きなカメ（オレンジの光は背中の水晶）。うめたて島は60軒で完成、レベル順に引っこし。
// saka_zakanaさん案：みんなにラーメン（引っこしラーメン）。まーまーさん案：汽車沿いの花のアクセサリー。
// 読みこみ順：day10〜15 → day16 → day17（localStorage.cs_res17 か window.__RES17）→（__CAMFIX=cs_d18_cams）day18 → day19 → day20 →（__CAMFIX に cs_d20_cams も）day21 → day22.js。prepare のあと CS_SETS_WRAP()。
(function(){
const P21 = window.EP;
const RES = P21.residents.concat([{ id:'yt:東方とバイオが好きな人', name:'東方とバイオが好きな人' },{ id:'yt:nuit_rose', name:'nuit_rose' },{ id:'yt:るくの2世', name:'るくの2世' }].filter(r=>!P21.residents.some(q=>q.id===r.id)));
const EP = {
  day: 22, tag: '光の正体', island: 'はじまり島', subs: 333, evCount: 269, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day22.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🐢','カメで奥へ'],['B','🐐','動物園'],['C','🚉','みずうみ駅']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const RA=[1.2,-25.2], ST=P21.ST;
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const FL = window.__FL || [ST[0]-3.6, ST[1]-1.6];   // まーまーさんの花の台（駅の西）
EP.buildWorld = (opt) => {
  P21.actors.length = 0; EP.actors.length = 0;
  const w = P21.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  P21.actors.length = 0;
  { const [x,z]=FL, y=h(x,z); clearAround(S,x,z,2.6,y-0.4);
    S.box(x,y,z,2.2,0.7,0.8,'#B98249'); S.box(x,y+0.7,z,2.3,0.06,0.9,'#F4EAD5');
    const C=['#FF7FA8','#FFD23F','#8E6BFF','#FF8A3D','#FFFFFF'];
    for(let k=0;k<5;k++){ const px=x-0.88+k*0.44; for(let j=0;j<6;j++){ const a=j/6*Math.PI*2; S.ico(px+Math.cos(a)*0.13,y+0.84,z+Math.sin(a)*0.13,0.075,C[k],200+k*7+j); } S.ico(px,y+0.86,z,0.05,'#FFF3B0',250+k); }
    for(let k=0;k<26;k++){ const a=k*2.4, r=1.7+(k%5)*0.22, fx=x+Math.cos(a)*r, fz=z+Math.sin(a)*r*0.8+0.4; if(fz<z-0.6&&Math.abs(fx-x)<1.2) continue; const fy=h(fx,fz); S.cyl(fx,fy,fz,0.03,0.3,4,'#3E9B4F'); S.ico(fx,fy+0.36,fz,0.13,C[k%5],270+k); } }
  EP.heroAt=[RA[0]+3.4,RA[1]+4.2];
  EP.actors.push({ look: LK('yt:nuit_rose'), pos:[RA[0]+0.5,null,RA[1]+2.0], yaw:0, act:'wave', name:'nuit_rose' });
  EP.actors.push({ look: LK('yt:るくの2世'), pos:[RA[0]+1.9,null,RA[1]+2.6], yaw:0.1, act:'cheer', name:'るくの2世' });
  EP.actors.push({ look: LK('yt:東方とバイオが好きな人'), pos:[RA[0]-0.6,null,RA[1]+3.2], yaw:-0.1, act:'wave', name:'東方とバイオが好きな人' });
  EP.actors.push({ look: LK('yt:まーまー-z1e'), pos:[FL[0]-0.5,null,FL[1]+1.0], yaw:0, act:'work', name:'まーまー' });
  EP.actors.push({ look: LK('yt:amko32rb26'), pos:[FL[0]+0.8,null,FL[1]+1.1], yaw:0, act:'cheer', name:'AMKO32rb26' });
  Object.assign(EP.cams, P21.cams, {
    raft: { pos:[RA[0]+0.7,4.2,RA[1]-6.0], target:[RA[0]+0.5,0.3,RA[1]+2.4], fov:46, dolly:0.08, tagDist:12, clear:3.6 },
    flower: { pos:[FL[0]+0.8,h(FL[0],FL[1])+3.6,FL[1]-7.0], target:[FL[0],h(FL[0],FL[1])+0.2,FL[1]+0.5], fov:40, dolly:0.08, tagDist:9, clear:3.6 },
  });
  if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
  if(window.__CAMFIX22) Object.assign(EP.cams, window.__CAMFIX22);
  return w;
};
// 地底湖：小島の光をオレンジにして、いかだをうかべる（lake）／小島の正体は大きなカメ（turtle）
const L=[0,3.8];
const orange=(S,y)=>{ S.kind=3; S.cone(L[0],y,L[1],0.26,0.95,6,'#FF9A2E'); S.cone(L[0]-0.28,y,L[1]+0.1,0.16,0.55,5,'#FFB75A'); S.cone(L[0]+0.27,y,L[1]-0.08,0.17,0.62,5,'#FF7F1F'); S.ico(L[0],y+0.42,L[1],0.13,'#FFF0B8',301); S.kind=0; };
const cutIsle=(S)=>{ S.tris=S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-L[0],cz-L[1])<1.25 && cy>-0.62); }); };
const raft=(S,x,z)=>{ for(let k=0;k<7;k++) S.box(x-1.05+k*0.35,0.02,z,0.31,0.2,2.0,k%2?'#9C6B3C':'#8B5A2B'); for(const dz of [-0.7,0.7]) S.box(x,0.2,z+dz,2.5,0.07,0.14,'#D9C08A'); S.box(x+1.0,0.2,z+0.8,0.08,1.5,0.08,'#6B4423'); S.box(x+0.72,1.25,z+0.8,0.5,0.36,0.04,'#E67E22'); };
const lakeWorld=()=>{ const w=P21.worlds.cave(), S=w.S; cutIsle(S); S.cyl(L[0],-0.6,L[1],1.25,1.0,9,'#5E6B4C'); S.cyl(L[0],0.4,L[1],0.95,0.14,9,'#6F7F57'); orange(S,0.52); raft(S,0.2,1.0); return w; };
const turtleWorld=()=>{ const w=P21.worlds.cave(), S=w.S; cutIsle(S);
  const SH='#5E6B4C', SK='#7FA66B', x=L[0], z=L[1];
  S.cyl(x,-0.35,z,1.95,0.5,12,'#8A9A6A'); S.cyl(x,0.15,z,1.75,0.28,10,SH); S.cyl(x,0.43,z,1.35,0.24,9,'#6F7F57'); S.cyl(x,0.67,z,0.85,0.16,8,'#81925F');
  for(let k=0;k<9;k++){ const a=k/9*Math.PI*2; S.box(x+Math.cos(a)*1.52,0.42,z+Math.sin(a)*1.52,0.34,0.05,0.34,'#4A5540',-a); }
  S.box(x,0.0,z-2.05,0.62,0.5,0.8,SK); S.ico(x,0.62,z-2.6,0.62,'#8DB878',310);             // 首と頭
  for(const s of [-1,1]){ S.ico(x+s*0.27,0.86,z-3.06,0.13,'#FFFFFF',311); S.box(x+s*0.27,0.79,z-3.2,0.12,0.16,0.05,'#1E1E1E'); S.box(x+s*0.24,0.89,z-3.23,0.04,0.05,0.02,'#FFFFFF'); S.ico(x+s*0.42,0.55,z-3.0,0.09,'#F2A6A0',313); S.box(x+s*1.75,-0.08,z-1.15,1.2,0.16,0.62,SK,s*0.5); S.box(x+s*1.55,-0.08,z+1.35,0.8,0.16,0.5,SK,-s*0.6); }
  S.box(x,0.44,z-3.2,0.3,0.05,0.05,'#3F5A36');
  orange(S,0.83); raft(S,-2.6,1.35); return w; };
const RW={ houses:60 };
const reclaimW=()=>{ const w=Island3D.reclaimWorld(RW), S=w.S; const [W,D]=w.size, x0=-W/2+0.6, z0=-D/2+0.6, Y=0.55, rz=z0+0.45;
  // 引っこしラーメンの屋台（saka_zakanaさん）と、引っこしの荷物
  const sx=x0+13.2; S.box(sx,Y,rz+0.1,1.1,0.42,0.42,'#B98249'); for(const dx of [-0.5,0.5]) S.box(sx+dx,Y+0.42,rz+0.25,0.05,0.62,0.05,'#6B4423'); for(let k=0;k<4;k++) S.box(sx-0.42+k*0.28,Y+1.02,rz+0.1,0.28,0.07,0.62,k%2?'#FFFFFF':'#D6452F');
  for(let k=0;k<4;k++){ S.cyl(sx-0.39+k*0.26,Y+0.42,rz+0.02,0.1,0.09,8,'#D6452F'); S.cyl(sx-0.39+k*0.26,Y+0.5,rz+0.02,0.085,0.02,8,'#F6DE9A'); }
  for(const [dx,c] of [[0.9,'#C98F55'],[2.5,'#B98249'],[4.8,'#C98F55'],[8.6,'#B98249']]) { S.box(x0+dx,Y,rz+0.02,0.3,0.24,0.26,c); S.box(x0+dx,Y+0.24,rz+0.02,0.24,0.2,0.22,'#D9A866'); }
  return w; };
EP.worlds = Object.assign({}, P21.worlds, { reclaim: reclaimW, lake: lakeWorld, turtle: turtleWorld });
const sc=0.8, sh=(id,name,x,z,act,yaw=0)=>({ look:LK(id), pos:[x,null,z], yaw, act, name, scale:sc }), on=(id,name,x,z,act,yaw=Math.PI)=>({ look: id?LK(id):Island3D.HERO_LOOK, pos:[x,0.24,z], yaw, act, name, scale:0.62 });
const shore=[ sh('yt:すら777','すら777',-2.5,-2.2,'work',-0.5), sh('yt:おじさん45','おじさん45',-3.6,-2.9,'work',-0.3), sh('yt:わーいわーいわーいわーい','わーいわーいわーいわーい',-1.6,-1.9,'cheer',0),
  sh('yt:ここお-paok','ここお',2.2,-1.7,'cheer',0.1), sh('yt:久保田咲桜','久保田咲桜',3.3,-2.4,'wave',0.1), sh('yt:タコタコス-e9n','タコタコス',4.4,-1.9,'cheer',0.1) ];
EP.setChars = Object.assign({}, P21.setChars, {
  lake: [ on(null,'',0.2,0.35,'cheer',0), on('yt:天宮鈴お姉様','天宮鈴お姉様',-0.6,1.05,'wave',0), on('yt:にっしー-y7v','にっしー',0.95,0.85,'cheer',0), on('yt:sakaban-p2g','sakaban',0.25,1.6,'work',0), ...shore ],
  turtle: [ on(null,'',-2.6,0.75,'cheer',-0.7), on('yt:天宮鈴お姉様','天宮鈴お姉様',-3.2,1.4,'wave',-0.7), on('yt:にっしー-y7v','にっしー',-2.0,1.35,'cheer',-0.9), on('yt:sakaban-p2g','sakaban',-2.6,2.05,'cheer',-0.9), ...shore.slice(3) ],
});
{ const r0=Island3D.reclaimWorld(RW), [W,D]=r0.size, x0=-W/2+0.6, z0=-D/2+0.6, rz=z0+0.25; const pe=(id,name,dx,act,dz=0)=>({ look:LK(id), pos:[x0+dx,0.58,rz+dz], yaw:0, act, name, scale:0.42 });
  EP.setChars.reclaim=[ pe('yt:タコタコス-e9n','1番 タコタコス',3.0,'cheer',-0.45), pe('yt:amko32rb26','2番 AMKO32rb26',3.85,'wave'), pe('yt:りきや-e6x','3番 りきや',2.15,'cheer'),
    pe('ig:chun0327','4番 chun0327',7.45,'wave'), pe('yt:天宮鈴お姉様','5番 天宮鈴お姉様',6.6,'cheer',-0.45), pe('yt:すら777','6番 すら777',5.75,'wave'),
    pe('yt:saka_zakana','saka_zakana',13.2,'work',0.75), pe('ig:a.san.0523','7番 a.san.0523',12.35,'cheer',-0.1), pe('yt:ここお-paok','8番 ここお',14.05,'cheer',-0.1), pe('ig:wolf.ryu.127','9番 wolf.ryu.127',15.2,'wave') ];
  const c=(dx,y,dz,tx,o)=>Object.assign({ world:'reclaim', pos:[x0+dx,y,rz-dz], target:[x0+tx,0.35,rz+0.4], fov:44, dolly:0.08, tagDist:9 },o);
  Object.assign(EP.cams, P21.cams, {
    rcW: Object.assign({ world:'reclaim', orbit:0.1, noTags:true }, r0.cams.wide), rcTop: Object.assign({ world:'reclaim', orbit:0.06, noTags:true }, r0.cams.top),
    rcA: c(3.0,2.8,6.4,3.0), rcB: c(6.6,2.8,6.4,6.6), rcR: c(13.2,2.8,6.0,13.2) });
}
const DARK = { skyTop:'#0B0F1A', skyBot:'#26303C' };
const ck=(w,o)=>Object.assign({ world:w, set:w, fov:46, dolly:0.08, tagDist:11 }, DARK, o);
Object.assign(EP.cams, {
  lakeW: ck('lake',{ pos:[0.6,9.5,-11.5], target:[0,-1.6,0.6], orbit:0.12, noTags:true }),
  lakeBuild: ck('lake',{ pos:[-1.2,4.0,-8.8], target:[-2.4,0.35,-2.4], fov:48, tagDist:9 }),
  lakeRaft: ck('lake',{ pos:[1.8,3.6,-4.8], target:[0.2,0.35,1.2], fov:46, tagDist:9 }),
  lakeShore: ck('lake',{ pos:[1.6,4.2,-9.2], target:[3.2,0.3,-2.2], fov:48, tagDist:9 }),
  lakeIsle: ck('lake',{ pos:[-2.6,3.0,-0.4], target:[0,0.2,3.8], fov:42, dolly:0.14, noTags:true }),
  turW: ck('turtle',{ pos:[1.4,5.2,-6.0], target:[-0.3,-0.7,2.6], fov:46, orbit:0.1, noTags:true }),
  turF: ck('turtle',{ pos:[0.5,2.3,-4.2], target:[0,-0.1,2.2], fov:42, dolly:0.12, noTags:true }),
  turR: ck('turtle',{ pos:[-0.9,4.4,-5.2], target:[-0.8,-0.4,2.0], fov:46, tagDist:11 }),
});
if(window.__CAMFIX) for(const k of Object.keys(window.__CAMFIX)) if(k!=='rcSt') EP.cams[k]=window.__CAMFIX[k];
if(window.__CAMFIX22) Object.assign(EP.cams, window.__CAMFIX22);
for(const k of ['PA','TZ','MU','X','AN','SH','PT']) EP[k]=P21[k]; EP.ST=ST;
window.CS_SETS_WRAP = () => {
  const STG = CS.STAGE; if (!STG || STG.__sets) return; STG.__sets = true; const R = STG.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });
  const orig = STG.frame.bind(STG);
  STG.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null) || (cam.world === 'reclaim' ? 'reclaim' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use, pr = R.props, fi = R.fires; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
  const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz; let t=((px-ax)*vx+(pz-az)*vz)/L; const tt=t; t=Math.max(0,Math.min(1,t)); return [Math.hypot(ax+vx*t-px, az+vz*t-pz),tt];};
  const f2=STG.frame;
  STG.frame=(cam,p,t)=>{ if(!cam||cam.set||cam.isle||cam.world) return f2(cam,p,t); const hid=[], ch=R.chars; if(ch.length>nRes){ for(let i=1;i<=nRes;i++){const c=ch[i]; if(!c||!c.pos) continue; const [d,tt]=segD(c.pos[0],c.pos[2],cam.pos[0],cam.pos[2],cam.target[0],cam.target[2]); const near=Math.hypot(c.pos[0]-cam.target[0],c.pos[2]-cam.target[2]); if((d<(cam.clear||2.0)&&tt<1.05)||near<(cam.clear||2.2)){hid.push([c,c.pos,c.path]); c.pos=[c.pos[0]+500,c.pos[1],c.pos[2]+500]; if(c.path) c.path=c.path.map(q=>[q[0]+500,q[1]+500]);} } } try{return f2(cam,p,t);} finally{hid.forEach(([c,pp,pa])=>{c.pos=pp; c.path=pa;});} };
};
EP.lines = [
 ["lakeIsle","光る小島の正体が／ついにわかる！",null,"チャンネル登録が1人増えると、島民も1人増える島。今日は、光る小島の正体が、ついにわかる！"],
 ["raft","流れ着いたのは／nuit_roseさん、／るくの2世さん、",null,"今日流れ着いたのは、ニュイローズさん、るくのにせいさん、"],
 ["raft","東方とバイオが／好きな人さん！／ようこそ！",null,"とうほうとバイオがすきなひとさん！ようこそ！"],
 ["lakeW","前回は19票中8票で／A「いかだで／地底湖をわたる」！",null,"前回のお題は、19票中8票で、エー、いかだで地底湖をわたる！"],
 ["lakeW","Bは6票、Cは5票！／最後までわからない／三つどもえ！",null,"ビーは6票、シーは5票。最後までわからない、三つどもえだった！"],
 ["lakeBuild","大工のすら777さん、／おじさん45さん、／わーいさんが…",null,"大工のすらさん、おじさんよんじゅうごさん、わーいわーいさんが、"],
 ["lakeBuild","丸太をしばって／いかだを作った！",null,"丸太をしばって、いかだを作った！"],
 ["lakeRaft","乗りこむのは探検家！／天宮鈴お姉様さん、／にっしーさん、",null,"乗りこむのは探検家！天宮鈴お姉様さん、にっしーさん、"],
 ["lakeRaft","さかばん・ジョーンズ／ことsakabanさん！",null,"そして、さかばん・ジョーンズこと、サカバンさん！"],
 ["lakeShore","岸では、ここおさん、／久保田咲桜さん、／タコタコスさんが応援",null,"岸では、ここおさん、くぼたしょうさん、タコタコスさんが応援！"],
 ["lakeIsle","小島に着くと…／オレンジ色に光る／大きな水晶！",null,"小島に着くと、そこには、オレンジ色に光る、大きな水晶！"],
 ["lakeIsle","そっと、さわった／そのとき…／小島がゆれた!?",null,"そっとさわった、そのとき。小島が、ゆれた！？"],
 ["turF","小島の正体は…／大きなカメの／背中だった！",null,"小島の正体は、なんと、大きなカメの、背中だった！"],
 ["turR","湖の底で動いた影も／このカメ！とっても／おとなしい！",null,"湖の底で動いた影も、このカメ！とっても、おとなしい！"],
 ["rcTop","そのころ地上では…／うめたて島の／引っこし！",null,"そのころ地上では、うめたて島の、引っこし！"],
 ["rcTop","1週間で建った家は／ぜんぶで60軒！",null,"1週間で建った家は、ぜんぶで、60軒！"],
 ["rcA","レベル順で1番の家は／タコタコスさん！",null,"レベル順で、1番の家は、タコタコスさん！"],
 ["rcA","2番AMKO32rb26さん、／3番りきやさん！",null,"2番は、エーエムケーオーさん。3番は、りきやさん！"],
 ["rcB","4番chun0327さん、／5番天宮鈴お姉様さん、／6番すら777さん！",null,"4番は、チュンさん。5番は、天宮鈴お姉様さん。6番は、すらさん！"],
 ["rcW","レベル順に60人が／住みはじめた！／番号はサイトで見てね",null,"レベル順に、60人が住みはじめた！自分の家の番号は、サイトで見てね。"],
 ["rcR","saka_zakanaさんの／アイデアで、みんなに／引っこしラーメン！",null,"サカザカナさんのアイデアで、みんなに、引っこしラーメン！"],
 ["flower","まーまーさんは／汽車ぞいの花で／アクセサリー屋さん！",null,"まーまーさんは、汽車ぞいの花で、アクセサリーを作った！"],
 ["market","探検家10人で／発見が10、／大工3人も働いた！",null,"探検家10人で、見つけた場所が10。大工3人も、働いた！"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["turF","A カメの背中で／湖の奥へ行く","A","エー、カメの背中にのって、湖の奥へ行く。"],
 ["farm","B 動物園をつくる／（島だけの動物も）","B","ビー、動物園をつくる。ナタオさんのアイデアで、島だけの動物も。"],
 ["train","C 線路をのばして／駅「みずうみ前」","C","シー、線路を地底湖までのばして、駅、みずうみ前をつくる。ゆぅちゃんねるさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["partyW","登録者あと31人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと31人で、クジラがやってくる！"],
 ["turW","そのとき、カメが／湖の奥を見て…／ひと声ないた!?",null,"そのとき、カメが、湖の奥を見て、ひと声、ないた。奥に、何かいる…？"]
];
window.EP = EP;
})();
