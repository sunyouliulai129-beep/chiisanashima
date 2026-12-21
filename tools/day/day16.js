// 16日目（2026-12-09）：A「沈んだ船に、もぐってしらべる」に決定（13票中11票：YouTube11＋インスタ0）。沈んだ船の中で宝箱と古い地図を発見（りきやさんの予想どおり）。
// タコタコスさん案：船を直して探検家みんなで旅に出る→はじまり島の浜辺で修理中。AMKO32rb26さん案：トロッコの線路は山の中へ（トンネルの入口）。
// 読みこみ順：day10.js → … → day15.js → day16.js。prepare のあと CS_SETS_WRAP()（島民の入れかえと、カメラの前の島民をどかす処理）。
// 注意：S.box(x,y,z,…) の y は底の高さ。画面は左右が逆（+x が左）。
(function(){
const P15 = window.EP;
const extra = [{id:'yt:anchan2013',name:'Anchan2013'},{id:'yt:tadanodopagaki',name:'tadanodopagaki'},{id:'yt:ネオの遊び場',name:'ネオの遊び場'},{id:'yt:ポメラニアンポメックス-c7t',name:'ポメラニアンポメックス'}];
const have = new Set(P15.residents.map(r=>r.id));
const EP = {
  day: 16, tag: '沈んだ船', island: 'はじまり島', subs: 264, evCount: 195, nextEvent: 200, nextEventName: '市場がひらく', evPrev: 150,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day16.mp4', heroAct: 'cheer',
  residents: P15.residents.concat(extra.filter(r=>!have.has(r.id))),
  choices: [['A','⛵','地図の島へ'],['B','🐠','水族館'],['C','🏫','学校の先生']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const chest=(S,X,y,Z)=>{ S.box(X,y,Z,0.8,0.4,0.55,'#7A4E2A'); S.box(X,y+0.14,Z,0.84,0.08,0.59,'#E2B33C'); S.box(X,y+0.4,Z+0.3,0.8,0.45,0.08,'#7A4E2A'); S.box(X,y+0.4,Z+0.31,0.84,0.06,0.1,'#E2B33C'); S.box(X,y+0.4,Z,0.62,0.03,0.44,'#EADBB0'); S.box(X-0.12,y+0.43,Z+0.05,0.2,0.01,0.12,'#7FB36B'); S.box(X+0.14,y+0.43,Z-0.08,0.18,0.01,0.04,'#C0392B'); S.box(X+0.14,y+0.43,Z-0.08,0.04,0.01,0.18,'#C0392B'); };
const oldShip=(S,X,Y,Z)=>{   // S.box の y は底の高さ
  S.box(X,Y,Z,1.7,0.55,4.2,'#5E3B1E'); S.box(X,Y+0.5,Z,1.9,0.35,4.4,'#6B4423');
  S.box(X,Y+0.2,Z-2.4,1.1,0.6,0.7,'#5E3B1E'); S.box(X,Y+0.85,Z+1.3,1.3,0.6,1.1,'#7A5230'); S.box(X,Y+1.45,Z+1.3,1.4,0.1,1.2,'#4A2E16');
  for(const dx of [-0.96,0.96]) for(let k=0;k<5;k++) S.box(X+dx,Y+0.5,Z-1.6+k*0.8,0.06,0.3,0.5,k%2?'#B98249':'#8A5428');
  S.cyl(X,Y+0.85,Z-0.3,0.09,3.4,6,'#4A2E16'); S.box(X,Y+3.9,Z-0.3,1.8,0.08,0.08,'#4A2E16'); S.box(X+0.02,Y+2.3,Z-0.3,0.05,1.6,1.5,'#F4F0E4');
};
const RX=10.2, RS=[-13.5,-20.5], W=[6.5,-12.5], C=[-0.5,-7.0], CH=[RS[0]+2.8,RS[1]+0.2];
EP.RS=RS; EP.W=W; EP.C=C;   // 17日目以降で使う：修理中の船(RS)・岩の島の沈んだ船(W)・岩の島の宝箱(C)
EP.buildWorld = (opt) => {
  P15.actors.length = 0; EP.actors.length = 0;
  const w = P15.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // タコタコスさんのアイデア：沈んでいた船を浜辺で修理中（大工3人）
  clearAround(S,RS[0],RS[1],3.4,h(RS[0],RS[1])-0.5);
  const sy=h(RS[0],RS[1])+0.05;
  oldShip(S,RS[0],sy,RS[1]);
  for(const [dx,dz] of [[-1.5,-1.4],[1.5,-1.4],[-1.5,1.0],[1.5,1.0]]) S.box(RS[0]+dx,sy-0.2,RS[1]+dz,0.1,2.2,0.1,'#C9A24A');
  for(const dx of [-1.5,1.5]) S.box(RS[0]+dx,sy+1.3,RS[1]-0.2,0.08,0.08,2.6,'#C9A24A');
  { const x=RS[0]+2.6, z=RS[1]+2.2, y=h(x,z); S.box(x,y,z,1.2,0.3,0.6,'#B5743B'); S.box(x,y+0.3,z,1.0,0.1,0.5,'#D9A066'); }
  chest(S,CH[0],h(CH[0],CH[1]),CH[1]);
  EP.actors.push({ look: LK('yt:すら777'), pos:[RS[0]-0.6,sy+0.85,RS[1]-1.0], yaw:Math.PI*0.5, act:'work', name:'すら777' });
  EP.actors.push({ look: LK('yt:coladevil'), pos:[RS[0]+1.3,null,RS[1]-1.0], yaw:-Math.PI*0.5, act:'work', name:'colaDevil' });
  EP.actors.push({ look: LK('yt:りきや-e6x'), pos:[RS[0]+1.4,null,RS[1]+1.5], yaw:-Math.PI*0.6, act:'work', name:'りきや' });
  EP.actors.push({ look: LK('yt:タコタコス-e9n'), pos:[RS[0]+3.6,null,RS[1]+2.6], yaw:-Math.PI*0.7, act:'cheer', name:'タコタコス' });
  // AMKO32rb26さんのアイデア：トロッコの線路は山の中へ（トンネルの入口）
  for(let z=-10.4; z<=-6.2; z+=0.6){ clearAround(S,RX,z,1.8,h(RX,z)-0.4); const y=h(RX,z); S.box(RX,y+0.02,z,1.25,0.09,0.26,'#6B4423'); for(const dx of [-0.38,0.38]) S.box(RX+dx,y+0.11,z,0.09,0.09,0.62,'#8C8C8C'); }
  { const z=-5.6, y=h(RX,z); clearAround(S,RX,z,2.6,y-0.6);
    S.box(RX,y-0.3,z+0.6,3.6,2.6,1.5,'#7D7D76'); S.ico(RX-1.4,y+1.6,z+0.9,0.9,'#8C8C86',61); S.ico(RX+1.3,y+1.8,z+1.0,1.0,'#7D7D76',62);
    S.box(RX,y,z-0.18,1.5,1.55,0.1,'#1E1A16');
    for(const dx of [-0.9,0.9]) S.box(RX+dx,y,z-0.25,0.28,1.75,0.28,'#8A5428');
    S.box(RX,y+1.7,z-0.25,2.3,0.28,0.32,'#8A5428');
    const sx=RX+1.9, sz=z-1.4, s0=h(sx,sz); S.box(sx,s0,sz,0.1,1.2,0.1,'#6B4423'); S.box(sx,s0+0.8,sz-0.05,1.0,0.45,0.06,'#E9C27A'); }
  EP.actors.push({ look: LK('yt:amko32rb26'), pos:[RX+1.7,null,-7.0], yaw:-Math.PI*0.4, act:'work', name:'AMKO32rb26' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:anchan2013'), pos:[RA[0]-0.8,null,RA[1]+2.0], yaw:Math.PI*0.9, act:'walk', path:[[RA[0]-0.8,RA[1]+0.9],[RA[0]-0.8,RA[1]+3.2]], name:'Anchan2013' });
  EP.actors.push({ look: LK('yt:ネオの遊び場'), pos:[RA[0]+0.4,null,RA[1]+2.3], yaw:Math.PI*1.1, act:'wave', name:'ネオの遊び場' });
  EP.actors.push({ look: LK('yt:ポメラニアンポメックス-c7t'), pos:[RA[0]+1.5,null,RA[1]+1.7], yaw:Math.PI*1.2, act:'cheer', name:'ポメラニアンポメックス' });
  EP.actors.push({ look: LK('yt:パルマボール'), pos:[7.6,null,-22.4], yaw:-Math.PI*0.6, act:'wave', name:'パルマボール' });
  Object.assign(EP.cams, P15.cams, {
    repair:  { pos:[RS[0]+0.5,8.5,RS[1]-9.5], target:[RS[0]-0.4,0.9,RS[1]+0.3], fov:42, orbit:0.06, tagDist:15 },
    repairC: { pos:[RS[0]-2.5,6.0,RS[1]-8.5], target:[RS[0],1.0,RS[1]+0.5], fov:40, dolly:0.06, tagDist:12 },
    tunnel:  { pos:[16.0,6.0,-18.0], target:[RX,1.6,-7.0], fov:44, orbit:0.08, tagDist:13 },
    tunnelC: { pos:[RX-2.6,4.4,-14.2], target:[RX,1.2,-5.8], fov:42, dolly:0.08, tagDist:11 },
  });
  return w;
};
EP.worlds = { isle: P15.worlds.isle, rock: () => {
  const w = P15.worlds.rock(), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
  // もぐった場所の泡とロープ、引き上げた宝箱と古い地図
  for(const [dx,y,dz] of [[0.3,0.05,0.4],[-0.4,0.25,-0.2],[0.1,0.5,0.9],[0.6,0.15,-0.8],[-0.2,0.75,0.3]]) S.ico(W[0]+dx,y,W[1]+dz,0.1,'#EAF8FF',70);
  for(let k=0;k<9;k++){ const f=k/9, x=W[0]+(C[0]-W[0])*f, z=W[1]+(C[1]-W[1])*f; S.box(x, Math.max(0.02,h(x,z)+0.02), z, 0.08,0.08,0.8,'#C9A24A'); }
  const cy=h(C[0],C[1]); clearAround(S,C[0],C[1],1.2,cy-0.3); chest(S,C[0],cy,C[1]);
  S.kind=3; S.ico(C[0]-0.22,cy+0.47,C[1]-0.12,0.06,'#FFD54A',71); S.ico(C[0]+0.25,cy+0.47,C[1]+0.12,0.05,'#FFD54A',72); S.kind=0;
  return w;
} };
EP.setChars = {
  isle: P15.setChars.isle,
  rock: [
    { look: Island3D.HERO_LOOK, pos:[C[0]-1.2,null,C[1]-0.9], yaw:Math.PI*0.3, act:'cheer' },
    { look: LK('yt:天宮鈴お姉様'), pos:[W[0]-1.0,-0.55,W[1]+0.6], yaw:Math.PI*0.8, act:'wave', name:'天宮鈴お姉様' },
    { look: LK('yt:まーまー-z1e'), pos:[W[0]+1.1,-0.55,W[1]-0.4], yaw:Math.PI*1.2, act:'cheer', name:'まーまー' },
    { look: LK('yt:ゆぅちゃんねる-e7y'), pos:[W[0]+0.2,-0.6,W[1]-1.3], yaw:Math.PI, act:'wave', name:'ゆぅちゃんねる' },
    { look: LK('yt:タコタコス-e9n'), pos:[C[0]+1.3,null,C[1]+0.3], yaw:-Math.PI*0.4, act:'cheer', name:'タコタコス' },
    { look: LK('yt:久保田咲桜'), pos:[C[0]-1.6,null,C[1]+0.2], yaw:Math.PI*0.5, act:'work', name:'' },
  ],
};
Object.assign(EP.cams, {
  rockW2:  { world:'rock', set:'rock', pos:[18,11,-20], target:[2,2.6,-4], fov:44, orbit:0.12 },
  dive:    { world:'rock', set:'rock', pos:[W[0]+5.5,3.0,W[1]-6.5], target:[W[0]-0.2,0.3,W[1]], fov:42, orbit:0.1, tagDist:12 },
  bubbles: { world:'rock', set:'rock', pos:[W[0]-3.5,3.4,W[1]-4.0], target:[W[0]+0.2,-0.2,W[1]], fov:38, dolly:0.08, noTags:true },
  chestC:  { world:'rock', set:'rock', pos:[C[0]+2.2,2.6,C[1]-3.4], target:[C[0]-0.1,0.7,C[1]+0.1], fov:42, dolly:0.08, tagDist:8 },
  chestW:  { world:'rock', set:'rock', pos:[C[0]+4.5,3.2,C[1]-6.5], target:[C[0]+0.5,0.8,C[1]-1], fov:44, orbit:0.12, tagDist:10 },
});
window.CS_SETS_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__sets) return; ST.__sets = true; const R = ST.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
  // 本島の場面では、カメラと見せたい物のあいだに立つ島民（名前つきの actors 以外）を一時的にどかす
  const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz; let t=((px-ax)*vx+(pz-az)*vz)/L; const tt=t; t=Math.max(0,Math.min(1,t)); return [Math.hypot(ax+vx*t-px, az+vz*t-pz),tt];};
  const f2=ST.frame;
  ST.frame=(cam,p,t)=>{ if(!cam||cam.set||cam.isle||cam.world) return f2(cam,p,t); const hid=[], ch=R.chars; if(ch.length>nRes){ for(let i=1;i<=nRes;i++){const c=ch[i]; if(!c||!c.pos) continue; const [d,tt]=segD(c.pos[0],c.pos[2],cam.pos[0],cam.pos[2],cam.target[0],cam.target[2]); const near=Math.hypot(c.pos[0]-cam.target[0],c.pos[2]-cam.target[2]); if((d<2.0&&tt<1.05)||near<2.2){hid.push([c,c.pos,c.path]); c.pos=[c.pos[0]+500,c.pos[1],c.pos[2]+500]; if(c.path) c.path=c.path.map(q=>[q[0]+500,q[1]+500]);} } } try{return f2(cam,p,t);} finally{hid.forEach(([c,pp,pa])=>{c.pos=pp; c.path=pa;});} };
};
EP.lines = [
 ["chestC","沈んだ船に／もぐったら…／宝箱が出てきた！",null,"チャンネル登録が1人増えると、島民も1人増える島。沈んだ船にもぐったら、宝箱が出てきた！"],
 ["raft","今日も流れ着いた／Anchan2013さん、／ネオの遊び場さん",null,"今日も、アンちゃんさん、ネオの遊び場さん、"],
 ["raft","ポメラニアン／ポメックスさん！／ようこそ！",null,"ポメラニアンポメックスさんが流れ着いた。ようこそ！"],
 ["ship","前回は13票中11票で／A「沈んだ船に／もぐってしらべる」！",null,"前回のお題は、13票中11票で、エー、沈んだ船に、もぐってしらべる！"],
 ["streetW","Aに入れてくれた／colaDevilさん、／AMKO32rb26さん！",null,"エーに入れてくれた、コーラデビルさん、エーエムケーオーさん、みんなありがとう！"],
 ["rockW2","探検家5人で／もう一度／鳥たちの島へ",null,"探検家5人で、もう一度、鳥たちの島へ。"],
 ["dive","天宮鈴お姉様さん、／まーまーさん、／ゆぅちゃんねるさんが…",null,"天宮鈴お姉様さん、まーまーさん、ゆうちゃんねるさんが、"],
 ["dive","ロープを持って／海へ／ドボン！",null,"ロープを持って、海へドボン！"],
 ["bubbles","船の中は／まっくら…／でも何か光ってる",null,"船の中はまっくら。でも、何か光ってる。"],
 ["chestW","みんなでロープを引いて／宝箱を／引き上げた！",null,"みんなでロープを引いて、宝箱を引き上げた！"],
 ["chestC","りきやさんの／言ったとおり／中には古い地図！",null,"りきやさんの言ったとおり、中には、古い地図！"],
 ["chestC","地図には／知らない島に／赤いバツじるし",null,"地図には、知らない島に、赤いバツじるし。"],
 ["sea","沈んだ船もつないで／はじまり島まで／引っぱって帰った",null,"沈んだ船もつないで、はじまり島まで、引っぱって帰った。"],
 ["repair","タコタコスさんの／アイデアで、／この船を直すことに！",null,"タコタコスさんのアイデアで、この船を直すことにした！"],
 ["repairC","大工のすら777さん、／colaDevilさん、／りきやさんが修理中",null,"大工のすらさん、コーラデビルさん、りきやさんが、修理中。"],
 ["repairC","マストを立てて／帆を張れば…",null,"マストを立てて、帆を張れば、"],
 ["repair","探検家みんなで／旅に出られる！",null,"探検家みんなで、旅に出られる！"],
 ["tunnel","AMKO32rb26さんの／アイデアで、トロッコは／山の中へ！",null,"エーエムケーオーさんのアイデアで、トロッコの線路は、山の中へ！"],
 ["tunnelC","山のふもとに／トンネルの入口が／できた",null,"山のふもとに、トンネルの入口ができた。"],
 ["rockW2","探検家の5人は／新しい場所を／5つ見つけた",null,"探検家の5人は、新しい場所を5つ見つけた。"],
 ["rockFar","でも地図の島は…／海のずっと／向こう…!?",null,"でも、地図の島は、海のずっと向こう！"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["repair","A 直した船で／地図の島へ出発","A","エー、直した船で、地図の島へ出発。"],
 ["fish","B 魚の水槽を／水族館にする","B","ビー、魚の水槽を、水族館にする。そのさんのアイデア。"],
 ["school2","C 学校の先生を決めて／授業をひらく","C","シー、学校の先生を決めて、授業をひらく。りきやさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["tunnel","登録者あと5人で／「市場がひらく」！","hud","ユーチューブの登録者があと5人で、市場がひらく！"],
 ["chestC","バツじるしの島には／何が待っている…？",null,"バツじるしの島には、いったい、何が待っているの？"]
];
EP.ctaShot = 'rockW';   // prepare が足す『しょうかい』の場面は rockW で（prepare のあとで EP.lines の最後の shot を 'rockW' にする）
window.EP = EP;
})();
