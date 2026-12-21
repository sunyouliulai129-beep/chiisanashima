// 18日目（2026-12-11）：A「鉄のとびらを開けてみる」に決定（9票中7票：YouTube7＋インスタ0。C2）。
// 天宮鈴お姉様さん案：探検家の発見をならべる「発見のへや」（はじまり島）。saka_zakanaさん案：地図の島に動物（ウサギ・ヤギ）。
// とびらの下は石の階段→むかしの鍛冶屋の部屋（金床・ハンマーを運び出した）。うめたて島は家14軒（登録者214）。
// 読みこみ順：day10〜15（raw main）→ day16（site_pending_day16.js）→ day17（site_pending_day17.js）→ day18.js。prepare のあと CS_SETS_WRAP()。
(function(){
const P17 = window.EP;
const RES = P17.residents.concat([{ id:'yt:クロムボ-d1y', name:'クロムボ' }].filter(r=>!P17.residents.some(q=>q.id===r.id)));
const EP = {
  day: 18, tag: '鉄のとびら', island: 'はじまり島', subs: 282, evCount: 214, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day18.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🕳️','地下の通路'],['B','🐐','動物園'],['C','🚂','汽車']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const MU=[-18,-15];  // 発見のへや（はじまり島・市場の西）
EP.buildWorld = (opt) => {
  const w = P17.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  P17.actors.length = 0;
  // 天宮鈴お姉様さんのアイデア：探検家の発見をならべる「発見のへや」
  const y = h(MU[0],MU[1]); clearAround(S,MU[0],MU[1],5.2,y-0.6);
  S.box(MU[0],y-0.1,MU[1],5.8,0.25,4.4,'#B98249');
  S.box(MU[0],y,MU[1]+2.05,5.8,3.2,0.2,'#D9B98A');
  for(const dx of [-2.8,2.8]) S.box(MU[0]+dx,y,MU[1],0.2,3.2,4.4,'#D9B98A');
  for(const dx of [-2.8,2.8]) S.box(MU[0]+dx,y,MU[1]-2.1,0.3,3.3,0.3,'#8A5428');
  S.box(MU[0],y+3.2,MU[1],6.4,0.25,5.0,'#7A4E2A'); S.box(MU[0],y+3.45,MU[1]+0.3,5.0,0.35,3.6,'#6B4423');
  S.box(MU[0],y+3.5,MU[1]-2.45,3.6,0.8,0.12,'#F3E2B3'); S.box(MU[0],y+3.75,MU[1]-2.53,2.6,0.14,0.05,'#7A4E2A');
  for(const dx of [-1.7,0,1.7]) S.box(MU[0]+dx,y,MU[1]+0.9,1.2,1.0,0.9,'#8A5428');
  S.kind=3; S.ico(MU[0]-1.7,y+1.3,MU[1]+0.9,0.3,'#5EC8FF',81); S.ico(MU[0]-1.4,y+1.15,MU[1]+0.6,0.15,'#8FE0FF',82); S.kind=0;
  S.box(MU[0],y+1.0,MU[1]+0.9,1.0,0.04,0.7,'#E8D9A8'); S.box(MU[0]+0.2,y+1.04,MU[1]+0.85,0.3,0.03,0.07,'#D7263D'); S.box(MU[0]+0.2,y+1.04,MU[1]+0.85,0.07,0.03,0.3,'#D7263D');
  for(const [dx,dz] of [[1.45,0.75],[1.7,1.0],[1.95,0.75],[1.7,0.8]]) S.cyl(MU[0]+dx,y+1.0,MU[1]+dz,0.14,0.07,8,'#F2C230');
  S.ico(MU[0]+1.7,y+1.3,MU[1]+1.15,0.2,'#5B6770',83);
  S.ico(MU[0]-2.2,y+0.3,MU[1]+1.5,0.28,'#FFFDF5',84);
  // 発見のへやの人たち（入口の外）
  EP.actors.push({ look: LK('yt:天宮鈴お姉様'), pos:[MU[0]-2.0,null,MU[1]-3.4], yaw:Math.PI, act:'wave', name:'天宮鈴お姉様' });
  EP.actors.push({ look: LK('yt:タコタコス-e9n'), pos:[MU[0]+2.2,null,MU[1]-3.3], yaw:0, act:'cheer', name:'タコタコス' });
  EP.actors.push({ look: LK('yt:ゆぅちゃんねる-e7y'), pos:[MU[0]+3.8,null,MU[1]-1.6], yaw:Math.PI*1.4, act:'work', name:'ゆぅちゃんねる' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:クロムボ-d1y'), pos:[RA[0]+0.2,null,RA[1]+2.2], yaw:Math.PI*1.0, act:'wave', name:'クロムボ' });
  // 市場で魚を売る漁師
  const M=P17.M; EP.actors.push({ look: LK('yt:ともちおチャンネル'), pos:[M[0]-2.6,null,M[1]-1.5], yaw:0, act:'work', name:'ともちおチャンネル' });
  Object.assign(EP.cams, P17.cams, {
    museum:  { pos:[MU[0]+4.5,y+6.0,MU[1]-12.5], target:[MU[0],y+1.6,MU[1]], fov:44, orbit:0.1, tagDist:16, clear:4.5 },
    museumC: { pos:[MU[0]+0.3,y+2.6,MU[1]-4.6], target:[MU[0],y+1.1,MU[1]+1.0], fov:48, dolly:0.08, noTags:true, clear:4.5 },
  });
  return w;
};
// 地図の島：開いた鉄のとびら・石の階段・青い光・金床・動物たち
const X=[0.5,-6.6], AN=[-3.6,-2.4];
EP.worlds = Object.assign({}, P17.worlds, {
  reclaim: () => Island3D.reclaimWorld({ houses: 14, hero: true }),
  xmap: () => {
    const w = P17.worlds.xmap(), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
    const xy=h(X[0],X[1]);
    // 開いた穴と石の階段
    S.box(X[0],xy+0.17,X[1],1.7,0.03,1.7,'#101316');
    for(let k=0;k<4;k++) S.box(X[0],xy+0.2,X[1]-0.55+k*0.34,1.1,0.02,0.2,['#8C8C84','#6E6E68','#55554F','#3D3D38'][k]);
    // 立てた鉄のとびら（奥がわ）
    S.box(X[0],xy+0.1,X[1]+1.05,1.9,1.9,0.12,'#4E555B'); S.box(X[0]+0.5,xy+0.9,X[1]+0.98,0.12,0.5,0.06,'#9AA3AA');
    // 中からの青い光
    S.kind=3; S.ico(X[0],xy+0.35,X[1]+0.25,0.16,'#7FD8FF',91); S.ico(X[0]-0.3,xy+0.3,X[1]+0.05,0.09,'#BFEFFF',92); S.ico(X[0]+0.3,xy+0.3,X[1]+0.4,0.08,'#BFEFFF',93); S.kind=0;
    // 運び出した金床とハンマー・火ばさみ
    const ax=X[0]+2.6, az=X[1]+2.6, ay=h(ax,az);
    S.box(ax,ay,az,0.35,0.45,0.35,'#6B4423'); S.box(ax,ay+0.45,az,0.75,0.22,0.36,'#3E454B'); S.box(ax+0.42,ay+0.5,az,0.18,0.1,0.14,'#3E454B');
    S.box(ax-0.2,ay+0.67,az,0.06,0.06,0.6,'#8A5428'); S.box(ax-0.2,ay+0.67,az-0.3,0.2,0.14,0.14,'#5B6770');
    S.box(ax+0.6,ay,az+0.7,0.05,0.05,0.7,'#5B6770');
    // saka zakanaさんのアイデア：島の動物たち（白いウサギ・ヤギ）
    const rab=(x,z,s)=>{ const y=h(x,z); S.ico(x,y+0.2*s,z,0.22*s,'#FFFFFF',95); S.ico(x,y+0.42*s,z-0.2*s,0.14*s,'#FFFFFF',96); for(const d of [-0.06,0.06]) S.box(x+d*s,y+0.5*s,z-0.2*s,0.05*s,0.24*s,0.05*s,'#FFFFFF'); S.ico(x,y+0.44*s,z-0.33*s,0.03*s,'#FF8FA3',97); };
    const goat=(x,z,c)=>{ const y=h(x,z); for(const [dx,dz] of [[-0.3,-0.15],[0.3,-0.15],[-0.3,0.15],[0.3,0.15]]) S.box(x+dx,y,z+dz,0.1,0.45,0.1,'#6B5A4A'); S.box(x,y+0.45,z,0.9,0.45,0.45,c); S.box(x-0.5,y+0.75,z,0.3,0.3,0.28,c); for(const d of [-0.08,0.08]) S.cone(x-0.55,y+1.05,z+d,0.05,0.22,4,'#8A7A66'); S.box(x-0.66,y+0.62,z,0.06,0.15,0.06,'#D8D0C0'); };
    clearAround(S,AN[0],AN[1],2.6,h(AN[0],AN[1])-0.4);
    rab(AN[0]+0.8,AN[1]-1.2,1); rab(AN[0]+1.3,AN[1]-0.6,0.8); rab(AN[0]-0.9,AN[1]-1.5,0.9);
    goat(AN[0]-0.6,AN[1]+0.3,'#F2EEE4'); goat(AN[0]+1.0,AN[1]+0.9,'#D9CBB2');
    return w;
  }
});
EP.setChars = Object.assign({}, P17.setChars, {
  xmap: [
    { look: Island3D.HERO_LOOK, pos:[X[0]-1.7,null,X[1]-0.6], yaw:Math.PI*0.6, act:'cheer' },
    { look: LK('yt:天宮鈴お姉様'), pos:[X[0]+1.4,null,X[1]-0.2], yaw:-Math.PI*0.5, act:'work', name:'天宮鈴お姉様' },
    { look: LK('yt:まーまー-z1e'), pos:[X[0]-1.2,null,X[1]+0.9], yaw:Math.PI*0.5, act:'work', name:'まーまー' },
    { look: LK('yt:久保田咲桜'), pos:[X[0]+1.3,null,X[1]+0.9], yaw:-Math.PI*0.5, act:'cheer', name:'久保田咲桜' },
    { look: LK('yt:ここお-paok'), pos:[X[0]+3.8,null,X[1]+3.4], yaw:Math.PI, act:'work', name:'ここお' },
    { look: LK('yt:saka_zakana'), pos:[AN[0]+2.4,null,AN[1]+0.4], yaw:Math.PI*0.2, act:'wave', name:'saka zakana' },
  ],
});
const XY = (()=>{ const w=Island3D.dayOneWorld({ hero:false, trees:14, seed:77 }); return { d:Math.max(0,w.hAt(X[0],X[1])), a:Math.max(0,w.hAt(AN[0],AN[1])), v:Math.max(0,w.hAt(X[0]+2.6,X[1]+2.6)) }; })();
Object.assign(EP.cams, P17.cams, {
  rcW:    { world:'reclaim', pos:[-5.25,14.85,-17.05], target:[-3.5,0,0], fov:44, orbit:0.1, noTags:true },
  rcSt:   { world:'reclaim', pos:[-11.35,3.4,-6.8], target:[-3.65,0.6,-0.4], fov:48, dolly:0.08, noTags:true },
  door:   { world:'xmap', set:'xmap', pos:[X[0]+2.2,XY.d+6.8,X[1]-9.0], target:[X[0],XY.d+0.6,X[1]+0.2], fov:44, orbit:0.1, tagDist:13 },
  hole:   { world:'xmap', set:'xmap', pos:[X[0]+0.7,XY.d+4.4,X[1]-3.6], target:[X[0],XY.d+0.1,X[1]+0.3], fov:46, dolly:0.1, noTags:true },
  anvil:  { world:'xmap', set:'xmap', pos:[X[0]+3.8,XY.v+2.6,X[1]-1.6], target:[X[0]+2.6,XY.v+0.6,X[1]+2.6], fov:44, dolly:0.08, tagDist:8 },
  animals:{ world:'xmap', set:'xmap', pos:[AN[0]+2.8,XY.a+2.6,AN[1]-5.6], target:[AN[0]+0.2,XY.a+0.4,AN[1]-0.6], fov:44, orbit:0.12, tagDist:9 },
});
EP.X = X; EP.MU = MU; EP.AN = AN;
window.CS_SETS_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__sets) return; ST.__sets = true; const R = ST.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  sets.reclaim = [];
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null) || (cam.world === 'reclaim' ? 'reclaim' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
  const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz; let t=((px-ax)*vx+(pz-az)*vz)/L; const tt=t; t=Math.max(0,Math.min(1,t)); return [Math.hypot(ax+vx*t-px, az+vz*t-pz),tt];};
  const f2=ST.frame;
  ST.frame=(cam,p,t)=>{ if(!cam||cam.set||cam.isle||cam.world) return f2(cam,p,t); const hid=[], ch=R.chars; if(ch.length>nRes){ for(let i=1;i<=nRes;i++){const c=ch[i]; if(!c||!c.pos) continue; const [d,tt]=segD(c.pos[0],c.pos[2],cam.pos[0],cam.pos[2],cam.target[0],cam.target[2]); const near=Math.hypot(c.pos[0]-cam.target[0],c.pos[2]-cam.target[2]); if((d<(cam.clear||2.0)&&tt<1.05)||near<(cam.clear||2.2)){hid.push([c,c.pos,c.path]); c.pos=[c.pos[0]+500,c.pos[1],c.pos[2]+500]; if(c.path) c.path=c.path.map(q=>[q[0]+500,q[1]+500]);} } } try{return f2(cam,p,t);} finally{hid.forEach(([c,pp,pa])=>{c.pos=pp; c.path=pa;});} };
};
EP.lines = [
 ["door","鉄のとびら…／ついに／開ける！",null,"チャンネル登録が1人増えると、島民も1人増える島。今日はついに、鉄のとびらを開ける！"],
 ["raft","今日も流れ着いた／クロムボさん！／ようこそ！",null,"今日は、クロムボさんが流れ着いた。ようこそ、はじまり島へ！"],
 ["xBeach","前回は9票中7票で／A「鉄のとびらを／開けてみる」！",null,"前回のお題は、9票中7票で、エー、鉄のとびらを、開けてみる！"],
 ["xW","Aに入れてくれた／おじさん45さん、成希さん、／ともちおチャンネルさん！",null,"エーに入れてくれた、おじさんよんじゅうごさん、なるきさん、ともちおさん、ありがとう！"],
 ["rcW","そのころ／うめたて島は…",null,"そのころ、うめたて島は、"],
 ["rcSt","登録者が3人ふえて／いま家が14軒！",null,"登録者が3人ふえて、いま、家が14軒！"],
 ["door","探検家の天宮鈴お姉様さん、／まーまーさん、／久保田咲桜さんが…",null,"探検家の、天宮鈴お姉様さん、まーまーさん、くぼたしょうさんが、"],
 ["door","せーの！／ギギギギ…",null,"せーのっ！ギギギギ…"],
 ["hole","とびらが開いた！／下には／石の階段…",null,"とびらが、開いた！下には、石の階段。"],
 ["hole","でも…／中から青い光が…!?",null,"でも、中から、青い光が…！"],
 ["anvil","おりていくと…／むかしの鍛冶屋の／部屋だった！",null,"おりていくと、そこは、むかしの鍛冶屋の部屋だった！"],
 ["anvil","鉄をたたく金床と／ハンマーを／運び出した！",null,"鉄をたたく金床と、ハンマーを、運び出した！"],
 ["iron","これで鉄の岩から／道具が／つくれる！",null,"これで、鉄の岩から、道具がつくれる！"],
 ["animals","そのとき…／草むらが／ガサガサ…",null,"そのとき、草むらが、ガサガサ…"],
 ["animals","saka zakanaさんの／アイデアどおり、／島に動物がいた！",null,"さかざかなさんのアイデアどおり、この島には、動物がいた！"],
 ["animals","白いウサギと／ヤギたち！",null,"白いウサギと、ヤギたち！"],
 ["museum","はじまり島では…／天宮鈴お姉様さんの／アイデアで…",null,"はじまり島では、天宮鈴お姉様さんのアイデアで、"],
 ["museum","探検家の発見を／ならべる／「発見のへや」！",null,"探検家の発見をならべる、発見のへやができた！"],
 ["museumC","青い石、古い地図、／金貨に鉄…／ぜんぶならべた！",null,"青い石、古い地図、金貨に鉄。ぜんぶ、ならべた！"],
 ["market","探検家3人で発見が3つ、／漁師1人で／魚が1つふえた",null,"探検家3人で発見が3つ、漁師1人で、魚が1つふえた。"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["hole","A 地下の通路の／奥へすすむ","A","エー、地下の通路の、奥へすすむ。"],
 ["animals","B 動物園をつくる","B","ビー、動物園をつくる。さかざかなさんと、カニさんのアイデア。"],
 ["rail","C 鉄で汽車をつくる","C","シー、鉄で汽車をつくる。すらさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["rcW","登録者1人で家が1軒。／12月16日に／レベル順に住める！",null,"登録者が1人ふえるごとに、うめたて島に家が1軒。12月16日に、レベルが高い島民から順番に住めるよ。"],
 ["market","登録者あと86人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと86人で、クジラがやってくる！"],
 ["hole","鍛冶屋の部屋の奥から…／風の音…？",null,"鍛冶屋の部屋の奥には、まだ通路が続いてる。風の音が…？"]
];
window.EP = EP;
})();
