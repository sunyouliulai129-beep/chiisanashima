// 17日目（2026-12-11）：A「直した船で、地図の島へ出発」に決定（13票中11票：YouTube11＋インスタ0）。登録者200人のイベント「市場がひらく」。
// saka_zakanaさん案：市場にラーメンの屋台。ゆぅちゃんねるさん案：地図の島で鉄を見つけて持ち帰る（トロッコの橋に使う）。
// 地図の島（world 'xmap'）：バツじるしの下に鉄のとびら。うめたて島（world 'reclaim'）は家11軒。
// 読みこみ順：day10.js → … → day16.js（site_pending_day16.js）→ day17.js。prepare のあと CS_SETS_WRAP()、しょうかいの場面は xW。
// Studio では raw.githubusercontent から fetch して nonce つき script（TrustedTypes createScript）で実行（<script src> は nosniff で止まる）。
// 注意：この版のアプリでは preview_start が今のタブを置きかえることがある。録画中は別のタブを開かない。
(function(){
const P16 = window.EP;
const RES = window.__RES17 || P16.residents;
const EP = {
  day: 17, tag: '地図の島', island: 'はじまり島', subs: 279, evCount: 211, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day17.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🚪','鉄のとびら'],['B','🦁','動物園'],['C','🚂','汽車']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const sail=(S,X,Y,Z)=>{ S.box(X+0.03,Y+1.5,Z-0.3,0.05,2.4,2.2,'#FFFDF5'); S.box(X+0.06,Y+2.4,Z-0.3,0.03,0.35,2.25,'#E8553A'); S.box(X,Y+4.3,Z-0.3,0.04,0.4,0.7,'#E8553A'); };
const stall=(S,x,y,z,roof,stripe,goods)=>{
  for(const [dx,dz] of [[-0.8,-0.5],[0.8,-0.5],[-0.8,0.5],[0.8,0.5]]) S.box(x+dx,y,z+dz,0.1,1.7,0.1,'#8A5428');
  S.box(x,y,z-0.35,1.7,0.75,0.5,'#B5743B'); S.box(x,y+0.75,z-0.35,1.8,0.08,0.6,'#D9A066');
  S.box(x,y+1.7,z,1.9,0.14,1.3,roof); for(let k=0;k<3;k++) S.box(x-0.6+k*0.6,y+1.72,z,0.3,0.14,1.32,stripe);
  goods.forEach((c,i)=>S.ico(x-0.55+i*0.37,y+0.92,z-0.38,0.13,c,40+i));
};
const M=[-11,-9];   // 市場の広場（はじまり島の東の草原）
EP.M = M;
EP.buildWorld = (opt) => {
  P16.actors.length = 0; EP.actors.length = 0;
  const w = P16.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // 直った船（帆を張った）
  const RS = P16.RS, sy = h(RS[0],RS[1])+0.05; sail(S,RS[0],sy,RS[1]);
  // 登録者200人のイベント：市場がひらく
  const y0 = h(M[0],M[1]); clearAround(S,M[0],M[1],5.2,y0-0.6);
  S.box(M[0],y0-0.02,M[1],8.6,0.06,8.6,'#E3C58C');
  for(const [cx,cz] of [[M[0]-0.5,M[1]-7.0],[M[0]-0.5,M[1]-8.8]]) clearAround(S,cx,cz,1.9,h(cx,cz)-0.6);
  const G=[['#C0392B','#FFFFFF',['#FF8A3D','#FF8A3D','#7FB36B','#FFD54A']],['#2E86C1','#FFFFFF',['#9FD3F5','#BFE6FA','#9FD3F5','#BFE6FA']],['#27AE60','#F7DC6F',['#7FB36B','#E74C3C','#F39C12','#7FB36B']],['#8E44AD','#F5EEF8',['#F5B7B1','#FADBD8','#F5B7B1','#FADBD8']]];
  const SP=[[-2.6,-2.4,0],[2.6,-2.4,0],[-2.6,2.4,Math.PI],[2.6,2.4,Math.PI]];
  SP.forEach(([dx,dz],i)=>{ const x=M[0]+dx, z=M[1]+dz; stall(S,x,h(x,z),z,G[i][0],G[i][1],G[i][2]); });
  // saka_zakanaさんのアイデア：ラーメンの屋台（赤ちょうちん・湯気）
  { const x=M[0], z=M[1]+3.0, y=h(x,z); stall(S,x,y,z,'#B03A2E','#922B21',['#F7F2E0','#F7F2E0','#F7F2E0']);
    S.kind=3; S.ico(x-0.85,y+1.45,z-0.7,0.18,'#FF5A3C',51); S.ico(x+0.85,y+1.45,z-0.7,0.18,'#FF5A3C',52); S.kind=0;
    S.cyl(x+0.45,y+0.83,z-0.3,0.25,0.35,8,'#9A9A92'); for(const [dy,dx] of [[1.35,0.4],[1.6,0.5],[1.85,0.42]]) S.ico(x+dx,y+dy,z-0.3,0.14,'#FFFFFF',53); }
  // 市場の入口の旗
  for(const dx of [-1.4,1.4]){ const x=M[0]+dx, z=M[1]-4.2, y=h(x,z); S.box(x,y,z,0.14,3.0,0.14,'#8A5428'); }
  { const z=M[1]-4.2, y=h(M[0],z); S.box(M[0],y+2.6,z,3.0,0.5,0.12,'#FF8A3D'); for(let k=0;k<6;k++) S.cone(M[0]-1.25+k*0.5,y+2.35,z,0.16,0.3,3,k%2?'#FFD54A':'#2E86C1'); }
  // 地図の島から持ち帰る鉄（浜辺の船のそば）
  { const x=RS[0]+2.4, z=RS[1]-2.4, y=h(x,z); for(const [dx,dz,s] of [[0,0,0.32],[0.5,0.2,0.26],[0.2,0.55,0.24]]) S.ico(x+dx,y+0.2,z+dz,s,'#5B6770',63); }
  // 市場の人たち
  EP.actors.push({ look: LK('yt:saka_zakana'), pos:[M[0]+0.2,null,M[1]+2.2], yaw:0, act:'work', name:'saka_zakana' });
  EP.actors.push({ look: LK('yt:おじさん45'), pos:[M[0]+1.5,null,M[1]+1.7], yaw:Math.PI*1.1, act:'cheer', name:'おじさん45' });
  EP.actors.push({ look: LK('yt:moca2313'), pos:[M[0]+2.6,null,M[1]-1.5], yaw:0, act:'work', name:'moca2313' });
  EP.actors.push({ look: LK('yt:ともちおチャンネル'), pos:[M[0]-2.6,null,M[1]-1.5], yaw:0, act:'work', name:'ともちおチャンネル' });
  EP.actors.push({ look: LK('yt:synkasyuto'), pos:[M[0]-2.5,null,M[1]+1.4], yaw:Math.PI, act:'work', name:'synkasyuto' });
  EP.actors.push({ look: LK('yt:いろはす-i7i'), pos:[M[0]+1.3,null,M[1]-0.6], yaw:Math.PI*0.6, act:'walk', path:[[M[0]+1.3,M[1]-0.6],[M[0]+1.3,M[1]+1.0]], speed:0.5, name:'いろはす' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:成希-o4k'), pos:[RA[0]-0.8,null,RA[1]+2.0], yaw:Math.PI*0.9, act:'wave', name:'成希' });
  EP.actors.push({ look: LK('yt:djボール'), pos:[RA[0]+0.4,null,RA[1]+2.4], yaw:Math.PI*1.1, act:'cheer', name:'DJボール' });
  EP.actors.push({ look: LK('yt:miudayo2011'), pos:[RA[0]+1.5,null,RA[1]+1.6], yaw:Math.PI*1.2, act:'walk', path:[[RA[0]+1.5,RA[1]+0.8],[RA[0]+1.5,RA[1]+2.8]], name:'miudayo2011' });
  // 船を直した大工
  EP.actors.push({ look: LK('yt:すら777'), pos:[RS[0]+1.4,null,RS[1]-1.3], yaw:-Math.PI*0.5, act:'cheer', name:'すら777' });
  EP.actors.push({ look: LK('yt:coladevil'), pos:[RS[0]+1.5,null,RS[1]+1.4], yaw:-Math.PI*0.6, act:'wave', name:'colaDevil' });
  Object.assign(EP.cams, P16.cams, {
    sail:    { pos:[RS[0]+6.5,5.2,RS[1]-8.5], target:[RS[0],2.4,RS[1]], fov:44, orbit:0.08, tagDist:14 },
    market:  { pos:[M[0]-0.5,10.5,M[1]-10.5], target:[M[0],0.8,M[1]], fov:44, orbit:0.12, tagDist:16 },
    marketC: { pos:[M[0]+4.6,3.6,M[1]-6.6], target:[M[0]+0.6,0.9,M[1]-0.6], fov:44, dolly:0.08, tagDist:11 },
    ramen:   { pos:[M[0]-1.4,3.2,M[1]-2.6], target:[M[0]+0.1,1.1,M[1]+3.0], fov:42, dolly:0.08, tagDist:8 },
  });
  return w;
};
// 地図の島（バツじるしの島）
const X=[0.5,-6.6], IR=[4.6,-0.4], SH=[-3.2,-12.6];
EP.X = X;
EP.worlds = Object.assign({}, P16.worlds, {
  reclaim: () => Island3D.reclaimWorld({ houses: 11, hero: true }),
  xmap: () => {
    const w = Island3D.dayOneWorld({ hero:false, trees:14, seed:77 }), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
    // 赤いバツじるし（浜辺）と、その下の鉄のとびら
    const xy=h(X[0],X[1]); clearAround(S,X[0],X[1],2.4,xy-0.3);
    S.box(X[0],xy-0.05,X[1],2.2,0.12,2.2,'#4E555B');
    for(const [dx,dz] of [[-0.85,-0.85],[0.85,-0.85],[-0.85,0.85],[0.85,0.85]]) S.ico(X[0]+dx,xy+0.08,X[1]+dz,0.08,'#9AA3AA',64);
    S.box(X[0]+0.45,xy+0.08,X[1],0.12,0.08,0.7,'#9AA3AA');
    for(let k=-6;k<=6;k++){ S.box(X[0]+k*0.19,xy+0.1,X[1]+k*0.19,0.36,0.06,0.36,'#D7263D'); S.box(X[0]+k*0.19,xy+0.1,X[1]-k*0.19,0.36,0.06,0.36,'#D7263D'); }
    // 掘ったあとの砂の山とスコップ
    S.ico(X[0]-2.0,xy+0.1,X[1]+0.6,0.6,'#E8D394',65); S.ico(X[0]+1.9,xy+0.1,X[1]-0.8,0.5,'#E8D394',66);
    S.box(X[0]-1.5,xy,X[1]-1.3,0.06,1.0,0.06,'#8A5428'); S.box(X[0]-1.5,xy,X[1]-1.3,0.22,0.3,0.05,'#9AA3AA');
    // ゆぅちゃんねるさんのアイデア：鉄の岩（黒っぽい岩に銀色のすじ）
    const iy=h(IR[0],IR[1]); clearAround(S,IR[0],IR[1],2.0,iy-0.3);
    S.ico(IR[0],iy+0.5,IR[1],1.1,'#4A5259',67); S.ico(IR[0]+0.9,iy+0.3,IR[1]-0.6,0.7,'#5B6770',68); S.ico(IR[0]-0.8,iy+0.25,IR[1]+0.5,0.6,'#4A5259',69);
    S.kind=3; for(const [dx,dy,dz] of [[0.3,1.0,-0.7],[-0.4,0.8,-0.6],[0.9,0.6,-1.0],[-0.9,0.5,0.0]]) S.ico(IR[0]+dx,iy+dy,IR[1]+dz,0.12,'#D5DEE5',70); S.kind=0;
    for(const [dx,dz] of [[-1.4,-1.6],[-0.9,-1.9]]) S.box(IR[0]+dx,h(IR[0]+dx,IR[1]+dz),IR[1]+dz,0.5,0.35,0.4,'#8A5428');
    // 着いた船（直した船）
    S.box(SH[0],-0.25,SH[1],1.7,0.55,4.2,'#5E3B1E'); S.box(SH[0],0.25,SH[1],1.9,0.35,4.4,'#6B4423'); S.box(SH[0],0.6,SH[1]+1.3,1.3,0.6,1.1,'#7A5230');
    S.cyl(SH[0],0.6,SH[1]-0.3,0.09,3.4,6,'#4A2E16'); sail(S,SH[0],-0.25,SH[1]);
    return w;
  }
});
EP.setChars = Object.assign({}, P16.setChars, {
  xmap: [
    { look: Island3D.HERO_LOOK, pos:[X[0]-1.6,null,X[1]+1.4], yaw:Math.PI*0.9, act:'cheer' },
    { look: LK('yt:天宮鈴お姉様'), pos:[X[0]+1.7,null,X[1]+1.0], yaw:Math.PI*1.1, act:'work', name:'天宮鈴お姉様' },
    { look: LK('yt:まーまー-z1e'), pos:[X[0],null,X[1]+2.3], yaw:Math.PI, act:'wave', name:'まーまー' },
    { look: LK('yt:久保田咲桜'), pos:[X[0]+2.6,null,X[1]-0.2], yaw:-Math.PI*0.5, act:'cheer', name:'久保田咲桜' },
    { look: LK('yt:ここお-paok'), pos:[X[0]-2.6,null,X[1]], yaw:Math.PI*0.5, act:'work', name:'ここお' },
    { look: LK('yt:ゆぅちゃんねる-e7y'), pos:[IR[0]+0.4,null,IR[1]-1.7], yaw:Math.PI*0.9, act:'work', name:'ゆぅちゃんねる' },
    { look: LK('yt:タコタコス-e9n'), pos:[IR[0]-1.9,null,IR[1]-1.0], yaw:Math.PI*0.4, act:'cheer', name:'タコタコス' },
  ],
});
const IRY = (()=>{ const w=Island3D.dayOneWorld({ hero:false, trees:14, seed:77 }); return Math.max(0,w.hAt(IR[0],IR[1])); })();
Object.assign(EP.cams, {
  xFar:   { world:'xmap', set:'xmap', pos:[-4,2.4,-31], target:[0,2.4,0], fov:38, dolly:0.12, noTags:true },
  xW:     { world:'xmap', set:'xmap', pos:[15,12,-21], target:[1,1.6,-3], fov:44, orbit:0.12 },
  xBeach: { world:'xmap', set:'xmap', pos:[X[0]+3.6,4.6,X[1]-8.5], target:[X[0],0.6,X[1]], fov:44, orbit:0.12, tagDist:14 },
  xMark:  { world:'xmap', set:'xmap', pos:[X[0]+1.6,6.8,X[1]-5.2], target:[X[0],0.2,X[1]], fov:44, dolly:0.08, tagDist:9 },
  iron:   { world:'xmap', set:'xmap', pos:[IR[0]-4.6,IRY+3.6,IR[1]-7.6], target:[IR[0]-0.4,IRY+0.6,IR[1]-0.4], fov:42, orbit:0.1, tagDist:10 },
  xShip:  { world:'xmap', set:'xmap', pos:[SH[0]+6.0,3.4,SH[1]-6.5], target:[SH[0],1.0,SH[1]+1.0], fov:44, orbit:0.1, noTags:true },
  rcW:    { world:'reclaim', pos:[-5.25,14.85,-17.05], target:[-3.5,0,0], fov:44, orbit:0.1, noTags:true },
  rcSt:   { world:'reclaim', pos:[-11.35,3.4,-6.8], target:[-3.65,0.6,-0.4], fov:48, dolly:0.08, noTags:true },
});
window.CS_SETS_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__sets) return; ST.__sets = true; const R = ST.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  sets.reclaim = [];
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null) || (cam.world === 'reclaim' ? 'reclaim' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
  const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz; let t=((px-ax)*vx+(pz-az)*vz)/L; const tt=t; t=Math.max(0,Math.min(1,t)); return [Math.hypot(ax+vx*t-px, az+vz*t-pz),tt];};
  const f2=ST.frame;
  ST.frame=(cam,p,t)=>{ if(!cam||cam.set||cam.isle||cam.world) return f2(cam,p,t); const hid=[], ch=R.chars; if(ch.length>nRes){ for(let i=1;i<=nRes;i++){const c=ch[i]; if(!c||!c.pos) continue; const [d,tt]=segD(c.pos[0],c.pos[2],cam.pos[0],cam.pos[2],cam.target[0],cam.target[2]); const near=Math.hypot(c.pos[0]-cam.target[0],c.pos[2]-cam.target[2]); if((d<2.0&&tt<1.05)||near<2.2){hid.push([c,c.pos,c.path]); c.pos=[c.pos[0]+500,c.pos[1],c.pos[2]+500]; if(c.path) c.path=c.path.map(q=>[q[0]+500,q[1]+500]);} } } try{return f2(cam,p,t);} finally{hid.forEach(([c,pp,pa])=>{c.pos=pp; c.path=pa;});} };
};
EP.lines = [
 ["xFar","直した船で…／ついに地図の島に／着いた！",null,"チャンネル登録が1人増えると、島民も1人増える島。直した船で、ついに地図の島に着いた！"],
 ["raft","今日も流れ着いた／成希さん、DJボールさん、／miudayo2011さん！",null,"今日も、なるきさん、ディージェーボールさん、みうだよさんが流れ着いた。ようこそ！"],
 ["sail","前回は13票中11票で／A「直した船で／地図の島へ出発」！",null,"前回のお題は、13票中11票で、エー、直した船で、地図の島へ出発！"],
 ["sail","Aに入れてくれた／成希さん、いろはすさん、／ともちおチャンネルさん！",null,"エーに入れてくれた、なるきさん、いろはすさん、ともちおさん、みんなありがとう！"],
 ["market","その前に…登録者が／200人をこえて／市場がひらいた！",null,"その前に、大ニュース！ユーチューブの登録者が200人をこえて、島に市場がひらいた！"],
 ["marketC","魚に野菜に果物…／お店が4つ／ならんだ！",null,"魚に、野菜に、果物。お店が4つならんだ！"],
 ["ramen","saka_zakanaさんの／アイデアで、／ラーメンの屋台も！",null,"さかざかなさんのアイデアで、ラーメンの屋台も、オープン！"],
 ["rcW","そして／うめたて島は…",null,"そして、うめたて島は、"],
 ["rcSt","登録者が11人ふえて／いま家が11軒！",null,"登録者が11人ふえて、いま、家が11軒！"],
 ["rcW","まーまーさんの予想は／27軒。12月16日まで／いくつ建つ？",null,"まーまーさんの予想は27軒。12月16日まで、いくつ建つかな？"],
 ["sail","さあ、出発！／大工のすら777さんと／colaDevilさんが…",null,"さあ、出発！大工のすらさんと、コーラデビルさんが、"],
 ["sail","帆を張って／船が完成！",null,"帆を張って、船が完成！"],
 ["sea","探検家6人を乗せて／海へ！",null,"探検家6人を乗せて、海へ！"],
 ["xW","地図のとおりに進むと…／緑の島が／見えてきた",null,"地図のとおりに進むと、緑の島が見えてきた。"],
 ["xShip","船をとめて、／みんなで上陸！",null,"船をとめて、みんなで上陸！"],
 ["iron","ゆぅちゃんねるさんの／アイデアで、／鉄をさがすと…",null,"ゆうちゃんねるさんのアイデアで、鉄をさがすと、"],
 ["iron","黒い岩に／銀色のすじ！／鉄の岩だ！",null,"黒い岩に、銀色のすじ。鉄の岩だ！"],
 ["iron","鉄を船につんで、／トロッコの橋に／使うことに！",null,"鉄を船につんで、トロッコの橋に使うことにした！"],
 ["xBeach","そして浜辺に…／赤いバツじるし！",null,"そして、浜辺に、赤いバツじるし！"],
 ["xBeach","探検家の天宮鈴お姉様さん、／ここおさん、／久保田咲桜さんが掘ると…",null,"探検家の、天宮鈴お姉様さん、ここおさん、久保田咲桜さんが掘ると、"],
 ["xMark","カチン！／砂の下から…／鉄のとびら!?",null,"カチン！砂の下から、鉄のとびら！"],
 ["market","漁師2人で魚が2つ、／畑係1人で作物が1つ／ふえた",null,"漁師2人で魚が2つ、畑係1人で、作物が1つふえた。"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["xMark","A 鉄のとびらを／開けてみる","A","エー、鉄のとびらを、開けてみる。"],
 ["pier2","B 動物園をつくる","B","ビー、動物園をつくる。カニさんのアイデア。"],
 ["rail","C 鉄で汽車をつくる","C","シー、鉄で汽車をつくる。すらさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["market","登録者あと89人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと89人で、クジラがやってくる！"],
 ["xMark","鉄のとびらの下には／何が…？",null,"鉄のとびらの下には、いったい、何があるの？"]
];
window.EP = EP;
})();
