// 19日目（2026-12-12）：C「鉄で汽車をつくる」に決定（13票中8票：YouTube8＋インスタ0。A3・B2）。すら777さん案。
// 鍛冶屋の金床で鉄をたたき、大工（すら777・colaDevil・おじさん45）で小さな蒸気機関車が完成。浜辺に駅。トロッコの線路を走ってトンネルの入口まで。
// タコタコスさん案：地図の島のウサギとヤギを、はじまり島の牧場へ（本間恒彦さんの『ふれあい』も少し）。AMKO32rb26さん案（いいね最多）：発見のへやに「はくぶつかん」の看板。うめたて島は家27軒（登録者227）。
// 読みこみ順：day10〜15（raw main）→ day16 → day17 → day18 → day19.js。prepare のあと CS_SETS_WRAP()。
(function(){
const P18 = window.EP;
const RES = P18.residents.concat([{ id:'yt:るく-uvl', name:'るく' }].filter(r=>!P18.residents.some(q=>q.id===r.id)));
const EP = {
  day: 19, tag: '汽車', island: 'はじまり島', subs: 296, evCount: 227, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day19.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🕳️','地下の通路'],['B','🐐','動物園'],['C','🚤','船にモーター']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const RX=10.2, TZ=-12.5;           // 汽車（線路の上・+z が山のトンネル）
const ST=[RX,-20.2];               // 浜辺の駅
const PA=[9.9,-26.2];              // 牧場（11日目にうめた土地・ひつじの柵の中）
const MU=P18.MU;                   // 発見のへや→はくぶつかん
// 小さな蒸気機関車（+z向き）。S.box の y は底の高さ
const loco=(S,X,Y,Z)=>{
  for(const dz of [-0.9,-0.2,0.5]) for(const dx of [-0.5,0.5]) { S.box(X+dx,Y-0.02,Z+dz,0.1,0.52,0.34,'#C0392B'); S.box(X+dx,Y+0.07,Z+dz,0.1,0.34,0.52,'#C0392B'); S.box(X+dx*1.12,Y+0.17,Z+dz,0.04,0.14,0.14,'#2B2B2B'); }
  S.box(X,Y+0.25,Z,1.0,0.18,2.9,'#2B2B2B');                       // 台
  for(let k=0;k<5;k++) S.box(X,Y+0.43+k*0.02,Z+0.55,0.8-0.02*k,0.13,1.7,'#1F2326');  // ボイラー
  S.box(X,Y+0.43,Z+0.55,0.86,0.72,1.6,'#24292D');
  for(const dz of [0.0,0.6,1.2]) S.box(X,Y+0.43,Z+dz,0.9,0.76,0.08,'#D4A53A');           // 金の帯
  S.box(X,Y+0.43,Z+1.42,0.8,0.7,0.06,'#3A3F44'); S.cyl(X,Y+0.68,Z+1.47,0.12,0.06,8,'#F6E7A0');   // 前とライト
  S.cyl(X,Y+1.15,Z+1.05,0.13,0.55,8,'#1F2326'); S.cyl(X,Y+1.62,Z+1.05,0.2,0.12,8,'#1F2326');    // えんとつ
  S.cyl(X,Y+1.15,Z+0.35,0.15,0.18,8,'#D4A53A');
  S.box(X,Y+0.43,Z-0.95,1.0,1.15,0.9,'#B03A2E'); S.box(X,Y+1.58,Z-0.95,1.15,0.1,1.05,'#2B2B2B');   // 運転室
  for(const dx of [-0.51,0.51]) S.box(X+dx,Y+0.95,Z-0.95,0.03,0.4,0.5,'#BFE6FF');
  S.box(X,Y+0.36,Z+1.55,1.0,0.12,0.3,'#C0392B');                      // 前のバンパー
  S.kind=3; for(const [dy,dz,r] of [[1.95,1.05,0.2],[2.25,0.9,0.25],[2.6,0.65,0.3],[2.95,0.35,0.34]]) S.ico(X,Y+dy,Z+dz,r,'#F4F4F2',101); S.kind=0;  // けむり
};
// 客車（トロッコに屋根）
const coach=(S,X,Y,Z,c)=>{
  for(const dz of [-0.5,0.5]) for(const dx of [-0.45,0.45]) { S.box(X+dx,Y-0.02,Z+dz,0.08,0.42,0.26,'#2B2B2B'); S.box(X+dx,Y+0.06,Z+dz,0.08,0.26,0.42,'#2B2B2B'); }
  S.box(X,Y+0.25,Z,1.0,0.55,1.7,c); S.box(X,Y+0.8,Z,1.0,0.06,1.7,'#F3E2B3');
  for(const dx of [-0.42,0.42]) for(const dz of [-0.7,0.7]) S.box(X+dx,Y+0.8,Z+dz,0.07,0.6,0.07,'#6B4423');
  S.box(X,Y+1.4,Z,1.15,0.08,1.9,'#7A1F1F');
};
EP.buildWorld = (opt) => {
  P18.actors.length = 0; EP.actors.length = 0;
  const w = P18.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // 前の回の赤いトロッコ（z=-19.2）のあたりを片づけて、線路を駅までのばす
  // 浜辺の駅（ホームと屋根と看板）
  { const sx=ST[0]+1.25, sz=ST[1], y=h(sx,sz); clearAround(S,sx,sz,1.6,y-0.4);
    S.box(sx,y,sz,1.2,0.35,2.8,'#B98249'); for(const dz of [-1.1,1.1]) S.box(sx+0.35,y+0.35,sz+dz,0.12,1.6,0.12,'#8A5428');
    S.box(sx,y+1.95,sz,1.6,0.12,3.0,'#C0392B'); S.box(sx+0.55,y+1.35,sz,0.06,0.5,1.6,'#F3E2B3'); S.box(sx+0.53,y+1.5,sz,0.05,0.1,1.2,'#7A4E2A'); }
  // すら777さんのアイデア：鉄で汽車（機関車＋客車2両）
  const ty=h(RX,TZ)+0.12; clearAround(S,RX,TZ-1.6,3.4,ty-0.5);
  loco(S,RX,ty,TZ); coach(S,RX,h(RX,TZ-2.2)+0.12,TZ-2.2,'#2E86C1'); coach(S,RX,h(RX,TZ-4.2)+0.12,TZ-4.2,'#27AE60');
  // タコタコスさんのアイデア：地図の島のウサギとヤギを、うめた土地の牧場（ひつじのいる所）へ
  { const G=0.42;
    const rab=(x,z,s)=>{ const y=G; S.ico(x,y+0.2*s,z,0.22*s,'#FFFFFF',95); S.ico(x,y+0.42*s,z-0.2*s,0.14*s,'#FFFFFF',96); for(const d of [-0.06,0.06]) S.box(x+d*s,y+0.5*s,z-0.2*s,0.05*s,0.24*s,0.05*s,'#FFFFFF'); S.ico(x,y+0.44*s,z-0.33*s,0.03*s,'#FF8FA3',97); };
    const goat=(x,z,c)=>{ const y=G; for(const [dx,dz] of [[-0.3,-0.15],[0.3,-0.15],[-0.3,0.15],[0.3,0.15]]) S.box(x+dx,y,z+dz,0.1,0.45,0.1,'#6B5A4A'); S.box(x,y+0.45,z,0.9,0.45,0.45,c); S.box(x-0.5,y+0.75,z,0.3,0.3,0.28,c); for(const d of [-0.08,0.08]) S.cone(x-0.55,y+1.05,z+d,0.05,0.22,4,'#8A7A66'); S.box(x-0.66,y+0.62,z,0.06,0.15,0.06,'#D8D0C0'); };
    rab(PA[0]+0.9,PA[1]-0.9,1.1); rab(PA[0]-1.3,PA[1]-1.0,1.0); rab(PA[0]+0.2,PA[1]-1.7,0.9); rab(PA[0]+1.6,PA[1]+0.3,0.8);
    goat(PA[0]-0.4,PA[1]-0.4,'#F2EEE4'); goat(PA[0]+0.9,PA[1]+1.6,'#D9CBB2');
    S.box(PA[0]-1.4,G,PA[1]+1.2,0.9,0.3,0.4,'#8A5428'); S.box(PA[0]-1.4,G+0.3,PA[1]+1.2,0.8,0.08,0.3,'#E2C36A'); }
  // AMKO32rb26さんのアイデア：発見のへや→「はくぶつかん」（大きな看板と旗）
  { const y=h(MU[0],MU[1]); S.box(MU[0],y+3.9,MU[1]-2.5,4.4,0.9,0.12,'#F3E2B3'); S.box(MU[0],y+4.1,MU[1]-2.58,3.4,0.14,0.05,'#C0392B'); S.box(MU[0],y+4.45,MU[1]-2.58,2.6,0.12,0.05,'#7A4E2A');
    for(const dx of [-2.9,2.9]){ S.box(MU[0]+dx,y,MU[1]-2.6,0.1,4.8,0.1,'#6B4423'); S.box(MU[0]+dx+(dx>0?0.35:-0.35),y+4.3,MU[1]-2.6,0.6,0.4,0.04,dx>0?'#2E86C1':'#F2C230'); } }
  // 人たち
  EP.actors.push({ look: LK('yt:すら777'), pos:[RX+0.0,ty+0.43,TZ-0.95], yaw:0, act:'cheer', name:'すら777' });
  EP.actors.push({ look: LK('yt:coladevil'), pos:[RX-1.4,null,TZ+0.6], yaw:Math.PI*0.5, act:'work', name:'colaDevil' });
  EP.actors.push({ look: LK('yt:おじさん45'), pos:[RX+1.5,null,TZ-0.2], yaw:-Math.PI*0.5, act:'work', name:'おじさん45' });
  EP.actors.push({ look: LK('yt:ゆぅちゃんねる-e7y'), pos:[RX+0.0,h(RX,TZ-2.2)+0.37,TZ-2.2], yaw:0, act:'wave', name:'ゆぅちゃんねる' });
  EP.actors.push({ look: LK('yt:ともちおチャンネル'), pos:[RX+0.0,h(RX,TZ-4.2)+0.37,TZ-4.2], yaw:0, act:'cheer', name:'ともちおチャンネル' });
  EP.actors.push({ look: LK('yt:タコタコス-e9n'), pos:[PA[0]-0.6,0.42,PA[1]-1.9], yaw:Math.PI*0.1, act:'cheer', name:'タコタコス' });
  EP.actors.push({ look: LK('yt:本間恒彦'), pos:[PA[0]+1.5,0.42,PA[1]-1.4], yaw:Math.PI*0.75, act:'wave', name:'本間恒彦' });
  EP.actors.push({ look: LK('yt:amko32rb26'), pos:[MU[0]+1.6,null,MU[1]-3.6], yaw:0, act:'cheer', name:'AMKO32rb26' });
  EP.actors.push({ look: LK('yt:sorasora-f7r'), pos:[ST[0]+1.3,h(ST[0]+1.25,ST[1])+0.35,ST[1]+0.6], yaw:Math.PI*0.5, act:'wave', name:'Sorasora' });
  EP.actors.push({ look: LK('yt:成希-o4k'), pos:[ST[0]+1.2,h(ST[0]+1.25,ST[1])+0.35,ST[1]-0.6], yaw:Math.PI*0.5, act:'cheer', name:'成希' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:るく-uvl'), pos:[RA[0]+0.2,null,RA[1]+2.2], yaw:Math.PI*1.0, act:'wave', name:'るく' });
  Object.assign(EP.cams, P18.cams, {
    train:   { pos:[RX-5.5,5.2,TZ+6.5], target:[RX,ty+0.9,TZ-1.2], fov:44, orbit:0.1, tagDist:12, clear:3.0 },
    trainC:  { pos:[RX-2.4,ty+1.6,TZ+3.4], target:[RX,ty+0.9,TZ+0.2], fov:46, dolly:0.08, tagDist:7, clear:2.5 },
    trainL:  { pos:[RX+6.5,4.0,TZ-3.0], target:[RX,ty+0.8,TZ-1.6], fov:44, orbit:0.08, tagDist:12, clear:3.0 },
    station: { pos:[ST[0]+5.5,3.6,ST[1]-5.5], target:[ST[0]+0.8,1.0,ST[1]+0.6], fov:44, dolly:0.08, tagDist:10, clear:2.5 },
    railRun: { pos:[RX+3.0,9.0,-30.0], target:[RX,1.0,-12.0], fov:42, orbit:0.06, tagDist:20 },
    farm:    { pos:[PA[0]-2.0,4.2,PA[1]-6.8], target:[PA[0],0.7,PA[1]-0.2], fov:44, orbit:0.1, tagDist:10, clear:3.2 },
    farmC:   { pos:[PA[0]+2.6,2.0,PA[1]-4.4], target:[PA[0]+0.5,0.8,PA[1]-0.9], fov:46, dolly:0.08, tagDist:7, clear:2.6 },
    museum2: { pos:[MU[0]+3.5,6.5,MU[1]-12.0], target:[MU[0],3.0,MU[1]], fov:44, orbit:0.08, tagDist:16, clear:4.5 },
  });
  if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
  return w;
};
EP.worlds = Object.assign({}, P18.worlds, { reclaim: () => Island3D.reclaimWorld({ houses: 27, hero: true }) });
EP.setChars = Object.assign({}, P18.setChars);
Object.assign(EP.cams, P18.cams); if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
EP.PA = PA; EP.ST = ST; EP.TZ = TZ; EP.MU = MU; EP.X = P18.X; EP.AN = P18.AN;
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
 ["train","鉄の汽車が／ついに／走った！",null,"チャンネル登録が1人増えると、島民も1人増える島。鉄の汽車が、ついに走った！"],
 ["raft","今日も流れ着いた／るくさん！／ようこそ！",null,"今日は、るくさんが流れ着いた。ようこそ、はじまり島へ！"],
 ["hole","前回は13票中8票で／C「鉄で汽車を／つくる」！",null,"前回のお題は、13票中8票で、シー、鉄で汽車をつくる！"],
 ["railRun","Cに入れてくれた／AMKO32rb26さん、／まーまーさん、るくさん！",null,"シーに入れてくれた、エーエムケーオーさん、まーまーさん、るくさん、ありがとう！"],
 ["rcW","そのころ／うめたて島は…",null,"そのころ、うめたて島は、"],
 ["rcSt","きのうから13軒ふえて／いま家が27軒！",null,"きのうから13軒ふえて、いま、家が27軒！"],
 ["anvil","まずは鍛冶屋の金床で…／カンカンカン！",null,"まずは、鍛冶屋の金床で、鉄をたたく。カンカンカン！"],
 ["trainL","大工の／colaDevilさん、／おじさん45さんが…",null,"大工のコーラデビルさん、おじさんよんじゅうごさんが、"],
 ["trainC","鉄の車輪と／ボイラーを／組み立てた！",null,"鉄の車輪とボイラーを、組み立てた！"],
 ["trainC","運転するのは／すら777さん！",null,"運転するのは、すらさん！鉄道会社の、はじめての運転手！"],
 ["train","客車には／ゆぅちゃんねるさんと／ともちおチャンネルさん",null,"客車には、ゆぅちゃんねるさんと、ともちおさん。"],
 ["station","浜辺には／小さな駅も／できた！",null,"浜辺には、小さな駅もできた！"],
 ["station","ホームで待つのは／Sorasoraさんと／成希さん",null,"ホームで待つのは、ソラソラさんと、なるきさん。"],
 ["railRun","ポッポー！／浜辺から／山のトンネルまで！",null,"ポッポー！浜辺から、山のトンネルまで、走る！"],
 ["tunnelC","でも…／トンネルの奥は／まだまっくら…",null,"でも、トンネルの奥は、まだまっくら。"],
 ["animals","タコタコスさんの／アイデアで…",null,"そして、タコタコスさんのアイデアで、"],
 ["farm","地図の島のウサギと／ヤギを、ひつじの／牧場につれてきた！",null,"地図の島のウサギとヤギを、ひつじの牧場に、つれてきた！"],
 ["farmC","本間恒彦さんは／さっそく／ふれあい中！",null,"ほんまつねひこさんは、さっそく、ふれあい中！"],
 ["museum2","いいね最多の／AMKO32rb26さんの／アイデアで…",null,"いいねがいちばん多かった、エーエムケーオーさんのアイデアで、"],
 ["museum2","発見のへやが／「はくぶつかん」に／なった！",null,"発見のへやが、はくぶつかんに、なった！"],
 ["market","探検家5人で発見が5つ、／大工3人と漁師1人も／働いた！",null,"探検家5人で発見が5つ。大工3人と漁師1人も、働いた！"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["hole","A 地下の通路の／奥へすすむ","A","エー、地下の通路の、奥へすすむ。風の音の正体は？"],
 ["farm","B 動物園をつくる","B","ビー、動物園をつくる。ふれあいコーナーつき。"],
 ["repair","C 船にモーターを／つける","C","シー、船にモーターをつける。コーラデビルさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["rcW","登録者1人で家が1軒。／12月16日に／レベル順に住める！",null,"登録者が1人ふえるごとに、うめたて島に家が1軒。12月16日に、レベルが高い島民から順番に住めるよ。"],
 ["market","登録者あと73人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと73人で、クジラがやってくる！"],
 ["tunnel","汽車の音で…／トンネルの奥から／何かが光った…？",null,"そのとき、汽車の音にこたえるように、トンネルの奥で、何かが光った…？"]
];
window.EP = EP;
})();
