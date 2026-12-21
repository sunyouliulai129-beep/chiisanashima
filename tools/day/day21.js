// 21日目（2026-12-15）：C「島のパーティーをひらく」に決定（14票中7票：YouTube14＋インスタ0。A6・B1）。わーいわーいわーいわーいさん案。
// natao3367さん案：みんなでピザ（石のかまど）。すら777さん案：一人一つずつ屋台。大工のともちおチャンネルさんがステージ。うめたて島は家51軒（登録者251）。
// 読みこみ順：day10〜15（raw main）→ day16 → day17 →（cs_d18_cams を __CAMFIX）day18 → day19 → day20 → day21.js。__CAMFIX = cs_d18_cams＋cs_d20_cams。prepare のあと CS_SETS_WRAP()。
(function(){
const P20 = window.EP;
const RES = P20.residents.concat([{ id:'yt:natao3367', name:'natao3367' },{ id:'yt:にっしー-y7v', name:'にっしー' }].filter(r=>!P20.residents.some(q=>q.id===r.id)));
const EP = {
  day: 21, tag: 'パーティー', island: 'はじまり島', subs: 320, evCount: 251, nextEvent: 300, nextEventName: 'クジラがやってくる', evPrev: 200,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day21.mp4', heroAct: 'cheer',
  residents: RES,
  choices: [['A','🛶','いかだで地底湖'],['B','🐐','動物園'],['C','🚉','駅みずうみ前']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const PT = window.__PT || [-11,-9];      // パーティー広場（市場のまん中の広場）
const RA = [1.2,-25.2];                  // いかだ
EP.buildWorld = (opt) => {
  P20.actors.length = 0; EP.actors.length = 0;
  const w = P20.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  const X=PT[0], Z=PT[1], y=h(X,Z);
  // ステージ（ともちおチャンネルさん）
  { const sz=Z+3.4; clearAround(S,X,sz,2.2,y-0.4);
    S.box(X,y,sz,3.4,0.45,2.0,'#B98249'); S.box(X,y+0.45,sz,3.5,0.06,2.1,'#D9A866');
    for(const dx of [-1.6,1.6]) S.box(X+dx,y+0.45,sz+0.9,0.14,2.4,0.14,'#6B4423');
    S.box(X,y+2.85,sz+0.9,3.5,0.5,0.12,'#E67E22'); S.box(X,y+2.95,sz+0.84,2.6,0.16,0.05,'#FFFFFF');
    S.kind=3; for(let k=0;k<7;k++) S.ico(X-1.5+k*0.5,y+2.75,sz+0.8,0.09,['#FF5E5E','#FFD84A','#5EC8FF','#7CE07C'][k%4],120+k); S.kind=0; }
  // 長いテーブルとピザ（natao3367さん）
  { const tz=Z-0.6; clearAround(S,X,tz,2.4,y-0.4);
    for(const dx of [-1.5,1.5]) for(const dz of [-0.35,0.35]) S.box(X+dx,y,tz+dz,0.1,0.7,0.1,'#6B4423');
    S.box(X,y+0.7,tz,3.6,0.1,1.0,'#C98F55'); S.box(X,y+0.8,tz,3.6,0.02,1.0,'#F4EAD5');
    for(const dx of [-1.1,0,1.1]){ S.cyl(X+dx,y+0.82,tz,0.36,0.05,10,'#E2B04A'); S.cyl(X+dx,y+0.86,tz,0.31,0.03,10,'#D6452F');
      for(const [a,b] of [[0.12,0.08],[-0.1,0.12],[0.02,-0.14],[-0.14,-0.06]]) S.cyl(X+dx+a,y+0.89,tz+b,0.05,0.02,6,'#F7E7A8'); }
    for(const dx of [-1.6,1.6]) S.box(X+dx,y,tz-0.95,0.9,0.4,0.35,'#8A5428'); }
  // 石のかまど
  { const ox=X-3.4, oz=Z-0.2; clearAround(S,ox,oz,1.6,y-0.4);
    S.box(ox,y,oz,1.5,0.5,1.5,'#8C8C84'); S.ico(ox,y+0.9,oz,0.8,'#A7A297',131); S.box(ox,y+0.55,oz-0.62,0.6,0.42,0.2,'#2B2B2B');
    S.kind=3; S.ico(ox,y+0.68,oz-0.55,0.17,'#FF9A3C',132); S.kind=0; S.cyl(ox+0.3,y+1.5,oz+0.2,0.1,0.6,6,'#6E6E68'); }
  // ちょうちんのひも（広場のまわり）
  { const P=[[X-4.2,Z-3.0],[X+2.6,Z-3.0],[X+2.6,Z+2.2],[X-4.2,Z+2.2]];
    for(const [px,pz] of P) S.box(px,h(px,pz),pz,0.12,2.6,0.12,'#6B4423');
    S.kind=3; for(let i=0;i<4;i++){ const [ax,az]=P[i], [bx,bz]=P[(i+1)%4]; for(let k=1;k<6;k++){ const t=k/6; S.ico(ax+(bx-ax)*t,y+2.45-Math.sin(t*Math.PI)*0.35,az+(bz-az)*t,0.1,['#FF5E5E','#FFD84A','#5EC8FF','#FF9AD5'][(i+k)%4],140+i*6+k); } } S.kind=0; }
  // 一人一つずつ屋台（すら777さん）：広場の南に小さな屋台を4つ
  const ST4=[]; for(let k=0;k<4;k++){ const sx=X-3.3+k*2.2, sz=Z-5.0; ST4.push([sx,sz]); const sy=h(sx,sz); clearAround(S,sx,sz,1.1,sy-0.4);
    const roof=['#E74C3C','#2E86C1','#27AE60','#F39C12'][k];
    S.box(sx,sy,sz,1.3,0.8,0.6,'#B98249'); for(const dx of [-0.6,0.6]) S.box(sx+dx,sy+0.8,sz+0.25,0.07,1.0,0.07,'#6B4423');
    for(let j=0;j<3;j++) S.box(sx-0.45+j*0.45,sy+1.8,sz,0.45,0.1,1.0,j%2?'#FFFFFF':roof);
    const goods=[['#F7E7A8','#D6452F'],['#7FB7E8','#B0D9F5'],['#E74C3C','#F2C230'],['#8E5A3C','#F4EAD5']][k];
    for(let j=0;j<3;j++) S.ico(sx-0.4+j*0.4,sy+0.92,sz-0.12,0.12,goods[j%2],150+k*3+j); }
  // 人たち
  EP.heroAt = [X+1.6, Z-2.0];
  EP.actors.push({ look: LK('yt:natao3367'), pos:[RA[0]+0.2,null,RA[1]+2.2], yaw:Math.PI, act:'wave', name:'natao3367' });
  EP.actors.push({ look: LK('yt:にっしー-y7v'), pos:[RA[0]+1.5,null,RA[1]+1.7], yaw:Math.PI*1.2, act:'cheer', name:'にっしー' });
  EP.actors.push({ look: LK('yt:わーいわーいわーいわーい'), pos:[X,y+0.51,Z+3.2], yaw:0, act:'cheer', name:'わーいわーいわーいわーい' });
  EP.actors.push({ look: LK('yt:ともちおチャンネル'), pos:[X-2.3,null,Z+2.8], yaw:Math.PI*0.5, act:'work', name:'ともちおチャンネル' });
  EP.actors.push({ look: LK('yt:natao3367'), pos:[X-1.1,null,Z-1.6], yaw:0, act:'cheer', name:'natao3367' });
  EP.actors.push({ look: LK('yt:久保田咲桜'), pos:[X+0.4,null,Z-1.6], yaw:0, act:'wave', name:'久保田咲桜' });
  EP.actors.push({ look: LK('yt:ゆぅちゃんねる-e7y'), pos:[X+1.0,null,Z+0.5], yaw:0, act:'cheer', name:'ゆぅちゃんねる' });
  EP.actors.push({ look: LK('yt:にっしー-y7v'), pos:[X-2.6,null,Z+0.9], yaw:0, act:'wave', name:'にっしー' });
  const sn=[['yt:すら777','すら777'],['yt:いろはす-i7i','いろはす'],['yt:成希-o4k','成希'],['yt:本間恒彦','本間恒彦']];
  ST4.forEach(([sx,sz],k)=>EP.actors.push({ look: LK(sn[k][0]), pos:[sx,null,sz+0.75], yaw:0, act:k%2?'wave':'cheer', name:sn[k][1] }));
  Object.assign(EP.cams, P20.cams, {
    partyW: { pos:[X-1.0,12.5,Z-12.5], target:[X-0.5,0.5,Z+0.5], fov:40, orbit:0.1, tagDist:16, clear:5.5 },
    stage:  { pos:[X+1.2,6.5,Z-5.0], target:[X,1.6,Z+3.0], fov:42, dolly:0.08, tagDist:9, clear:3.2 },
    pizza:  { pos:[X-1.4,9.5,Z-5.2], target:[X-1.6,0.8,Z-0.4], fov:38, dolly:0.08, tagDist:8, clear:3.2 },
    stalls: { pos:[X-0.5,6.0,Z-12.5], target:[X-0.6,0.8,Z-4.6], fov:50, orbit:0.08, tagDist:10, clear:3.4 },
  });
  if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
  if(window.__CAMFIX21) Object.assign(EP.cams, window.__CAMFIX21);
  return w;
};
EP.worlds = Object.assign({}, P20.worlds, { reclaim: () => Island3D.reclaimWorld({ houses: 51, hero: true }) });
EP.setChars = Object.assign({}, P20.setChars);
const rw = Island3D.reclaimWorld({ houses: 51, hero: true });
Object.assign(EP.cams, P20.cams, {
  rcW:  Object.assign({ world:'reclaim', orbit:0.1, noTags:true }, rw.cams.wide),
  rcTop: Object.assign({ world:'reclaim', orbit:0.06, noTags:true }, rw.cams.top || rw.cams.wide),
});
if(window.__CAMFIX) Object.assign(EP.cams, window.__CAMFIX);
EP.PA = P20.PA; EP.ST = P20.ST; EP.TZ = P20.TZ; EP.MU = P20.MU; EP.X = P20.X; EP.AN = P20.AN; EP.SH = P20.SH; EP.PT = PT;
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
 ["partyW","島のパーティーが／はじまった！",null,"チャンネル登録が1人増えると、島民も1人増える島。今日は、はじめての、島のパーティー！"],
 ["raft","今日も流れ着いた／natao3367さん、／にっしーさん！",null,"今日は、ナタオさんと、にっしーさんが流れ着いた。ようこそ！"],
 ["caveIsle","前回は14票中7票で／C「島のパーティーを／ひらく」！",null,"前回のお題は、14票中7票で、シー、島のパーティーをひらく！"],
 ["caveIsle","Aは6票！／たった1票差の／大接戦だった！",null,"エーは6票。たった1票差の、大接戦だった！"],
 ["partyW","Cに入れてくれた／久保田咲桜さん、／ゆぅちゃんねるさん！",null,"シーに入れてくれた、くぼたしょうさん、ゆぅちゃんねるさん、ありがとう！"],
 ["rcW","そのころ／うめたて島は…",null,"そのころ、うめたて島は、"],
 ["rcTop","前の回から3軒ふえて／いま家が51軒！",null,"前の回から3軒ふえて、いま、家が51軒！"],
 ["stage","言い出しっぺは／盛り上げ担当の／わーいわーいわーいわーいさん",null,"言い出しっぺは、盛り上げ担当の、わーいわーいわーいわーいさん！"],
 ["stage","大工の／ともちおチャンネルさんが／ステージを建てた！",null,"大工の、ともちおさんが、広場にステージを建てた！"],
 ["pizza","natao3367さんの／アイデアで…",null,"そして、ナタオさんのアイデアで、"],
 ["pizza","石のかまどで焼いた／ピザを、みんなで／食べた！",null,"石のかまどで焼いたピザを、みんなで食べた！"],
 ["stalls","すら777さんの／アイデアで／一人一つずつ屋台！",null,"すらさんのアイデアで、一人一つずつ、屋台を出した！"],
 ["stalls","いろはすさんは魚、／成希さん、本間恒彦さんも／お店をひらいた！",null,"いろはすさんは魚の屋台。なるきさん、ほんまつねひこさんも、お店をひらいた！"],
 ["partyW","探検家7人で発見が7つ、／大工2人と漁師1人も／働いた！",null,"探検家7人で、見つけた場所が7つ。大工2人と、漁師1人も、働いた！"],
 ["caveIsle","でも…／地底湖の小島では／まだ何かが光ってる…",null,"でも、地底湖の小島では、まだ、何かが光っている。"],
 ["top","次のお題／A・B・C／どれにする？","all","次のお題。エー、ビー、シー、どれにする？"],
 ["caveIsle","A いかだで／地底湖をわたる","A","エー、いかだで地底湖をわたって、光る何かをたしかめる。"],
 ["farm","B 動物園をつくる","B","ビー、動物園をつくる。ふれあいコーナーつき。"],
 ["train","C 線路をのばして／駅「みずうみ前」","C","シー、線路を地底湖までのばして、駅、みずうみ前をつくる。ゆぅちゃんねるさんのアイデア。"],
 ["wide","コメントで教えて！／1文字でOK／しごと：木こり もOK","all","コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"],
 ["rcW","あした12月16日、／うめたて島に／レベル順に引っこし！",null,"あした、12月16日は、うめたて島に、レベルが高い島民から順番に、引っこし！"],
 ["stage","登録者あと49人で／「クジラが／やってくる」！","hud","ユーチューブの登録者があと49人で、クジラがやってくる！"],
 ["caveIsle","そのとき…／小島の光が／オレンジ色に…!?",null,"そのとき、小島の光が、オレンジ色に、かわった…？"]
];
window.EP = EP;
})();
// prepare が最後に cta 行（友だちをしょうかい）を足すので、cs_d21 を実行しなおしたら同じ行を EP.lines に足してから encode する。
