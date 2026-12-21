// 20日目（2026-12-14）：A「地下の通路の、奥へすすむ」に決定（19票中18票：YouTube18＋インスタ0。B1）。
// おじさん45さん案：新しいランタン（発明家クロムボさんが手伝う）。AMKO32rb26さん案：青い石でトンネルを照らす。炭鉱夫ポメラニアンポメックスさんが青い石をほる。
// 通路の奥は天井に穴のあいた大きなほら穴と地底湖（風の音の正体は天井の穴の風）。湖のまん中の小島に光る何か。るくさんが駅の前にお店。うめたて島は家48軒（登録者248）。
// 読みこみ順：day10〜15（raw main）→ day16 → day17 → day18 → day19 → day20.js。prepare のあと CS_SETS_WRAP()。
(function(){
const P19 = window.EP;
const RES = P19.residents.concat([{ id:'yt:sakaban-p2g', name:'sakaban' },{ id:'yt:わーいわーいわーいわーい', name:'わーいわーいわーいわーい' }].filter(r=>!P19.residents.some(q=>q.id===r.id)));
const EP = {
  day: 20, tag: '地底湖', island: 'はじまり島', subs: 317, evCount: 248, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day20.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🛶','いかだで地底湖'],['B','🐐','動物園'],['C','🎉','パーティー']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const ST = P19.ST, RA=[1.2,-25.2];
const SH=[ST[0]+3.8, ST[1]+0.2];   // るくさんのお店（駅の東）
EP.buildWorld = (opt) => {
  P19.actors.length = 0; EP.actors.length = 0;
  const w = P19.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // るくさんのお店（小さな屋台：台・しましまの屋根・品物）
  { const [x,z]=SH, y=h(x,z); clearAround(S,x,z,1.8,y-0.4);
    S.box(x,y,z,1.8,0.9,0.8,'#B98249'); S.box(x,y+0.9,z,1.9,0.06,0.9,'#F3E2B3');
    for(const dx of [-0.85,0.85]) for(const dz of [-0.35,0.35]) S.box(x+dx,y+0.9,z+dz,0.08,1.2,0.08,'#6B4423');
    for(let k=0;k<5;k++) S.box(x-0.8+k*0.4,y+2.1,z,0.4,0.12,1.2,k%2?'#FFFFFF':'#E67E22');
    S.box(x,y+1.75,z-0.46,1.4,0.32,0.05,'#7A4E2A');
    for(const [dx,c] of [[-0.5,'#E74C3C'],[0,'#F2C230'],[0.5,'#27AE60']]) S.ico(x+dx,y+1.02,z-0.1,0.14,c,dx*10+40); }
  EP.actors.push({ look: LK('yt:るく-uvl'), pos:[SH[0],null,SH[1]+0.8], yaw:Math.PI, act:'wave', name:'るく' });
  EP.actors.push({ look: LK('yt:麻里江五十嵐'), pos:[SH[0]-0.6,null,SH[1]-1.3], yaw:0, act:'cheer', name:'麻里江五十嵐' });
  // 新しく流れ着いた島民（いかだ）
  EP.actors.push({ look: LK('yt:sakaban-p2g'), pos:[RA[0]+0.2,null,RA[1]+2.2], yaw:Math.PI, act:'wave', name:'sakaban' });
  EP.actors.push({ look: LK('yt:わーいわーいわーいわーい'), pos:[RA[0]+1.5,null,RA[1]+1.7], yaw:Math.PI*1.2, act:'cheer', name:'わーいわーいわーいわーい' });
  Object.assign(EP.cams, P19.cams, {
    shop:  { pos:[SH[0]+1.8,3.0,SH[1]-5.2], target:[SH[0]-0.3,1.2,SH[1]], fov:46, dolly:0.08, tagDist:10, clear:2.4 },
  });
  if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
  return w;
};
// 地下のほら穴（別の世界 'cave'）：まわりは高い岩のかべ、床、まん中に地底湖と小島。天井の穴から光。
const LAKE=[0,3.2];
const caveWorld = () => {
  const S = new Island3D.Scene();
  const hAt0 = Island3D.buildIsland(S, { radius: 12, seed: 23, grid: 70, plate: 1.25,
    heightFn: (x,z,n) => { const r=Math.hypot(x,z), wob=(n(x*0.4+3,z*0.4)-0.5)*1.6;
      if (r > 12.2+wob*0.4) return -2;
      if (r > 8.6+wob) return 0.6 + Math.min(6.5,(r-8.6-wob)*3.2) + (n(x*0.8,z*0.8)-0.5)*1.2;
      const lr=Math.hypot((x-LAKE[0])/4.6,(z-LAKE[1])/3.6); if (lr<1) return -0.7+lr*lr*1.25;
      return 0.6 + (n(x*0.6+9,z*0.6)-0.5)*0.25; },
    colorFn: (h,x,z,n) => { const v=n(x*0.9+2,z*0.9+5); if(h<0.2) return '#5B6B70'; if(h>1.3) return v<0.4?'#4A4542':v>0.7?'#5E5751':'#544E49'; return v<0.5?'#6E665C':'#776E62'; } });
  const hAt = (x,z) => { const r=Math.hypot(x,z), lr=Math.hypot((x-LAKE[0])/4.6,(z-LAKE[1])/3.6); if(r<8.6 && lr>=1) return 0.6; return Math.max(0,hAt0(x,z)); };
  // 入口（南のかべの通路と石の階段）
  S.box(0,0.6,-9.6,2.2,2.6,1.6,'#1A1A1C'); S.box(0,3.2,-9.4,3.0,0.5,1.8,'#3D3936');
  for(let k=0;k<4;k++) S.box(0,0.6+0.12*(3-k),-8.6+k*0.4,2.0,0.12,0.4,['#8C8C84','#7A7A72','#6E6E68','#62625C'][k]);
  // 青い石（かべぞいに光る結晶）
  S.kind=3;
  for(let k=0;k<26;k++){ const a=-Math.PI/2+(k-12.5)*0.24, r=8.3+(k%3)*0.2, x=Math.cos(a)*r, z=Math.sin(a)*r; if(z>6.5) continue;
    S.cone(x,0.55,z,0.28+(k%4)*0.06,0.9+(k%5)*0.25,5,k%2?'#5EC8FF':'#8FE0FF'); }
  // 通路ぞいにならべた青い石（AMKO32rb26さんの案）
  for(const s of [-1,1]) for(let k=0;k<5;k++) S.ico(s*1.6,0.75,-7.6+k*1.5,0.18,'#7FD8FF',60+k);
  // 天井の穴からの光の柱
  S.kind=0;
  // 新しいランタン（おじさん45さん・クロムボさん）
  for(const [x,z] of [[-2.4,-5.6],[2.4,-5.6],[-3.6,-0.8],[3.8,-0.6]]){ S.box(x,0.6,z,0.12,1.6,0.12,'#6B4423'); S.box(x,2.2,z,0.36,0.08,0.36,'#2B2B2B'); S.kind=3; S.ico(x,2.0,z,0.2,'#FFD866',70); S.kind=0; }
  // 地底湖のほとりの木の手すり（colaDevilさん）
  for(let k=0;k<9;k++){ const a=Math.PI*1.12+k*0.11, x=LAKE[0]+Math.cos(a)*5.2, z=LAKE[1]+Math.sin(a)*4.2; S.box(x,0.6,z,0.1,0.8,0.1,'#8A5428'); }
  for(let k=0;k<8;k++){ const a0=Math.PI*1.12+k*0.11, a1=a0+0.11, x0=LAKE[0]+Math.cos(a0)*5.2, z0=LAKE[1]+Math.sin(a0)*4.2, x1=LAKE[0]+Math.cos(a1)*5.2, z1=LAKE[1]+Math.sin(a1)*4.2;
    S.box((x0+x1)/2,1.32,(z0+z1)/2,Math.hypot(x1-x0,z1-z0)+0.1,0.08,0.1,'#B98249',-Math.atan2(z1-z0,x1-x0)); }
  // ポメラニアンポメックスさんが青い石をほる場所（ツルハシとトロッコ）
  S.box(6.0,0.6,-3.6,0.9,0.55,0.6,'#5B6770'); S.kind=3; S.ico(6.0,1.2,-3.6,0.22,'#8FE0FF',77); S.ico(6.25,1.15,-3.45,0.15,'#5EC8FF',78); S.kind=0;
  // レイツキさんのお弁当（木の台と包み）
  S.box(-4.6,0.6,-6.4,1.2,0.5,0.6,'#8A5428'); for(const [dx,c] of [[-0.35,'#E74C3C'],[0,'#2E86C1'],[0.35,'#27AE60']]) S.box(-4.6+dx,1.1,-6.4,0.28,0.16,0.28,c);
  // 湖のまん中の小島と、光る何か
  S.cyl(LAKE[0],-0.6,LAKE[1]+0.6,1.1,1.1,9,'#5E5751'); S.box(LAKE[0],0.5,LAKE[1]+0.6,0.6,0.5,0.6,'#8C8C84');
  S.kind=3; S.ico(LAKE[0],1.35,LAKE[1]+0.6,0.32,'#FFE38A',88); S.ico(LAKE[0],1.35,LAKE[1]+0.6,0.18,'#FFFFFF',89); S.kind=0;
  // 湖の底の大きな影（ひきの絵）
  S.kind=0; S.box(LAKE[0]+1.4,-0.55,LAKE[1]-0.6,2.6,0.05,0.9,'#2C4A56');
  return { S, hAt };
};
EP.worlds = Object.assign({}, P19.worlds, {
  reclaim: () => Island3D.reclaimWorld({ houses: 48, hero: true }),
  cave: caveWorld,
});
const caveChars = [
  { look: Island3D.HERO_LOOK, pos:[0.4,null,-6.8], yaw:Math.PI*0.5, act:'cheer' },
  { look: LK('yt:おじさん45'), pos:[-1.7,null,-5.9], yaw:Math.PI*0.3, act:'work', name:'おじさん45' },
  { look: LK('yt:クロムボ-d1y'), pos:[-2.9,null,-4.9], yaw:Math.PI*0.2, act:'work', name:'クロムボ' },
  { look: LK('yt:amko32rb26'), pos:[1.9,null,-7.2], yaw:-Math.PI*0.5, act:'work', name:'AMKO32rb26' },
  { look: LK('yt:ポメラニアンポメックス-c7t'), pos:[5.3,null,-4.1], yaw:-Math.PI*0.2, act:'work', name:'ポメラニアンポメックス' },
  { look: LK('yt:天宮鈴お姉様'), pos:[0.0,null,-2.4], yaw:Math.PI*0.5, act:'wave', name:'天宮鈴お姉様' },
  { look: LK('yt:まーまー-z1e'), pos:[1.6,null,-1.6], yaw:Math.PI*0.5, act:'cheer', name:'まーまー' },
  { look: LK('yt:ここお-paok'), pos:[-1.6,null,-1.5], yaw:Math.PI*0.5, act:'cheer', name:'ここお' },
  { look: LK('yt:久保田咲桜'), pos:[3.1,null,-0.9], yaw:Math.PI*0.6, act:'wave', name:'久保田咲桜' },
  { look: LK('yt:タコタコス-e9n'), pos:[-3.0,null,-0.6], yaw:Math.PI*0.4, act:'cheer', name:'タコタコス' },
  { look: LK('yt:それな-x4b'), pos:[0.8,null,-0.4], yaw:Math.PI*0.5, act:'work', name:'それな' },
  { look: LK('yt:sakaban-p2g'), pos:[-0.8,null,-0.3], yaw:Math.PI*0.5, act:'wave', name:'sakaban' },
  { look: LK('yt:coladevil'), pos:[-4.9,null,0.4], yaw:Math.PI*0.3, act:'work', name:'colaDevil' },
  { look: LK('yt:レイツキ'), pos:[-4.6,null,-7.2], yaw:Math.PI*0.5, act:'work', name:'レイツキ' },
];
EP.setChars = Object.assign({}, P19.setChars, { cave: caveChars });
const DARK = { skyTop:'#0B0F1A', skyBot:'#26303C' };
const rw = Island3D.reclaimWorld({ houses: 48, hero: true });
Object.assign(EP.cams, P19.cams);
Object.assign(EP.cams, {
  rcW:  Object.assign({ world:'reclaim', orbit:0.1, noTags:true }, rw.cams.wide),
  rcSt: Object.assign({ world:'reclaim', dolly:0.08, noTags:true }, rw.cams.street),
  caveW:   Object.assign({ world:'cave', set:'cave', pos:[0.5,11.5,-15.5], target:[0,0.8,0.8], fov:46, orbit:0.12, noTags:true }, DARK),
  caveIn:  Object.assign({ world:'cave', set:'cave', pos:[0.2,3.0,-4.2], target:[0,1.2,-9.2], fov:48, dolly:0.08, tagDist:9 }, DARK),
  caveLan: Object.assign({ world:'cave', set:'cave', pos:[-0.4,2.4,-2.4], target:[-2.2,1.2,-5.6], fov:46, dolly:0.08, tagDist:8 }, DARK),
  caveCr:  Object.assign({ world:'cave', set:'cave', pos:[3.4,2.0,-3.6], target:[1.6,0.9,-7.6], fov:46, dolly:0.1, tagDist:8 }, DARK),
  caveMine:Object.assign({ world:'cave', set:'cave', pos:[2.6,2.4,-1.6], target:[5.6,1.1,-3.8], fov:46, dolly:0.08, tagDist:8 }, DARK),
  caveEx:  Object.assign({ world:'cave', set:'cave', pos:[0.2,3.0,3.0], target:[0,1.0,-1.4], fov:50, orbit:0.1, tagDist:11 }, DARK),
  caveDeck:Object.assign({ world:'cave', set:'cave', pos:[-1.4,2.6,-3.2], target:[-4.4,1.0,0.6], fov:46, dolly:0.08, tagDist:9 }, DARK),
  caveIsle:Object.assign({ world:'cave', set:'cave', pos:[0.6,2.4,-2.2], target:[0,0.9,3.8], fov:44, dolly:0.12, tagDist:7 }, DARK),
});
if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
EP.PA = P19.PA; EP.ST = ST; EP.TZ = P19.TZ; EP.MU = P19.MU; EP.X = P19.X; EP.AN = P19.AN; EP.SH = SH;
window.CS_SETS_WRAP = () => {
  const STG = CS.STAGE; if (!STG || STG.__sets) return; STG.__sets = true; const R = STG.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  sets.reclaim = [];
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });
  const orig = STG.frame.bind(STG);
  STG.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null) || (cam.world === 'reclaim' ? 'reclaim' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
  const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz; let t=((px-ax)*vx+(pz-az)*vz)/L; const tt=t; t=Math.max(0,Math.min(1,t)); return [Math.hypot(ax+vx*t-px, az+vz*t-pz),tt];};
  const f2=STG.frame;
  STG.frame=(cam,p,t)=>{ if(!cam||cam.set||cam.isle||cam.world) return f2(cam,p,t); const hid=[], ch=R.chars; if(ch.length>nRes){ for(let i=1;i<=nRes;i++){const c=ch[i]; if(!c||!c.pos) continue; const [d,tt]=segD(c.pos[0],c.pos[2],cam.pos[0],cam.pos[2],cam.target[0],cam.target[2]); const near=Math.hypot(c.pos[0]-cam.target[0],c.pos[2]-cam.target[2]); if((d<(cam.clear||2.0)&&tt<1.05)||near<(cam.clear||2.2)){hid.push([c,c.pos,c.path]); c.pos=[c.pos[0]+500,c.pos[1],c.pos[2]+500]; if(c.path) c.path=c.path.map(q=>[q[0]+500,q[1]+500]);} } } try{return f2(cam,p,t);} finally{hid.forEach(([c,pp,pa])=>{c.pos=pp; c.path=pa;});} };
};
EP.lines = [
 ["caveW","地下の通路の奥に…／大きな地底湖！",null,"チャンネル登録が1人増えると、島民も1人増える島。地下の通路の奥に、大きな地底湖があった！"],
 ["raft","今日も流れ着いた／sakabanさん、／わーいわーいわーいわーいさん！",null,"今日は、サカバンさんと、わーいわーいわーいわーいさんが流れ着いた。ようこそ！"],
 ["hole","前回は19票中18票で／A「地下の通路の／奥へすすむ」！",null,"前回のお題は、19票中18票で、エー、地下の通路の、奥へすすむ！"],
 ["hole","Aに入れてくれた／麻里江五十嵐さん、／レイツキさん、それなさん！",null,"エーに入れてくれた、まりえいがらしさん、レイツキさん、それなさん、ありがとう！"],
 ["rcW","そのころ／うめたて島は…",null,"そのころ、うめたて島は、"],
 ["rcSt","前の回から21軒ふえて／いま家が48軒！",null,"前の回から21軒ふえて、いま、家が48軒！"],
 ["caveIn","石の階段をおりて…／まっくらな通路へ",null,"石の階段をおりて、まっくらな通路へ。"],
 ["caveLan","おじさん45さんの案で／発明家クロムボさんと／新しいランタン！",null,"おじさんよんじゅうごさんのアイデアで、発明家のクロムボさんと、新しいランタンを作った！"],
 ["caveCr","AMKO32rb26さんの／アイデアで…",null,"そして、エーエムケーオーさんのアイデアで、"],
 ["caveCr","かべに青い石を／ならべたら…／通路が明るく！",null,"かべに青い石をならべたら、通路が、青く光って明るくなった！"],
 ["caveMine","青い石をほるのは／炭鉱夫の／ポメラニアンポメックスさん",null,"青い石をほるのは、炭鉱夫の、ポメラニアンポメックスさん！"],
 ["caveW","通路の先は／天井に穴のあいた／大きなほら穴！",null,"通路の先は、天井に穴のあいた、大きなほら穴！風の音は、この穴からふきこむ風だった！"],
 ["caveEx","探検家は7人！／天宮鈴お姉様さん、／まーまーさん、ここおさん",null,"探検家は7人。天宮鈴お姉様さん、まーまーさん、ここおさん、"],
 ["caveEx","久保田咲桜さん、／タコタコスさん、／それなさん、sakabanさん！",null,"くぼたしょうさん、タコタコスさん、それなさん、サカバンさん！"],
 ["caveDeck","大工のcolaDevilさんは／湖のほとりに／木の手すり！",null,"大工のコーラデビルさんは、湖のほとりに、木の手すりを作った！料理人のレイツキさんは、みんなにお弁当！"],
 ["shop","地上では／るくさんが駅の前に／お店をひらいた！",null,"地上では、るくさんが、駅の前に、小さなお店をひらいた！"],
 ["market","探検家7人で発見が7つ、／大工3人と漁師1人も／働いた！",null,"探検家7人で、見つけた場所が7つ。大工3人と、漁師1人も、働いた！"],
 ["caveIsle","でも…／湖のまん中の小島に／光る何かが…",null,"でも、湖のまん中の小島に、光る何かが…！"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["caveIsle","A いかだで／地底湖をわたる","A","エー、いかだで地底湖をわたって、光る何かをたしかめる。"],
 ["farm","B 動物園をつくる","B","ビー、動物園をつくる。ふれあいコーナーつき。"],
 ["market","C 島のパーティーを／ひらく","C","シー、島のパーティーをひらく。わーいわーいわーいわーいさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["rcW","登録者1人で家が1軒。／12月16日に／レベル順に住める！",null,"登録者が1人ふえるごとに、うめたて島に家が1軒。12月16日に、レベルが高い島民から順番に住めるよ。"],
 ["train","登録者あと52人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと52人で、クジラがやってくる！"],
 ["caveIsle","そのとき…／湖の底で／大きな影が動いた…!?",null,"そのとき、湖の底で、大きな影が、動いた…？"]
];
window.EP = EP;
})();
// 録画のときに直したカメラ（Studio の localStorage cs_d20_cams にもある）と、ほら穴の島民の向き・大きさ：
// rcSt {world:'reclaim',pos:[-16.5,8.0,-13.5],target:[-5.5,0.6,-1.5],fov:46}、caveIn {pos:[0,7.5,-1.0],target:[0,0.8,-8.6],fov:44}、caveLan {pos:[0.8,5.5,-1.0],target:[-2.0,1.2,-5.4],fov:42}、
// caveCr {pos:[-0.4,5.0,-3.0],target:[1.6,0.9,-7.4],fov:44}、caveMine {pos:[3.0,3.2,-7.4],target:[5.6,1.1,-3.8]}、caveEx {pos:[0.3,3.6,-6.6],target:[0,1.0,-1.0],fov:50}、
// caveDeck {pos:[-0.6,3.4,3.2],target:[-4.6,1.0,-0.2]}、caveIsle {pos:[4.8,3.0,0.6],target:[0,0.8,3.8],fov:40}、shop {pos:[SH0-2.5,4.2,SH1-5.0],target:[SH0+0.2,1.2,SH1+0.2],clear:3.6}
// lines[2] は 'door'、lines[3] は 'tunnel' のカメラ。ほら穴の島民は scale 0.8、yaw は 0（-z向き＝カメラ向き）付近。麻里江五十嵐さんはお店の東（SH0+1.5, SH1-1.1）。
