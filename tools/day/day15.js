// 15日目（2026-12-08）：A「白い鳥を追って、もっと遠くの海へ」に決定（16票中12票）。白い鳥たちの岩の島を発見、巣から落ちたたまご（タコタコスさん案）を牧場で育てる、すら777さん案のトロッコの線路、大工モブさんたちで橋がのびる。終わりは沈んだ船のマスト。
// 読みこみ順（day14 はユーザーのフォルダの site_pending_day14.js）：day10.js → day11.js → day12.js → day13.js → day14.js → day15.js。prepare のあと CS_SETS_WRAP() で、別の島（cam.set:'isle'|'rock'）の場面だけ島民を入れかえる。
(function(){
const P14 = window.EP;
const EP = {
  day: 15, tag: '鳥たちの島', island: 'はじまり島', subs: 252, evCount: 183, nextEvent: 200, nextEventName: '市場がひらく', evPrev: 150,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day15.mp4', heroAct: 'wave',
  residents: [{"id": "ig:ren050554", "name": "ren_05"}, {"id": "ig:ik_0415", "name": "ik_0415"}, {"id": "ig:horse.6315152", "name": "horse.6315152"}, {"id": "ig:yy368313", "name": "yy368313"}, {"id": "ig:m_q1e.5", "name": "M."}, {"id": "ig:aist.ory751", "name": "aist.ory751"}, {"id": "yt:ビッパ色違い", "name": "ビッパ色違い"}, {"id": "ig:mizuki_tennis12", "name": "mizuki_tennis12"}, {"id": "yt:いと-f7v", "name": "いと"}, {"id": "ig:go20141224", "name": "go"}, {"id": "ig:kizuna._.potato", "name": "kizuna._.potato"}, {"id": "ig:sasukeeeeeee412", "name": "さすけ"}, {"id": "ig:tyhw__z09", "name": "Hayato"}, {"id": "yt:しゅんと-u5o", "name": "しゅんと"}, {"id": "yt:ゆきまろ-f9x", "name": "ゆきまろ"}, {"id": "yt:カフェオレ-b7z", "name": "カフェオレ"}, {"id": "yt:おにぎり-o6z", "name": "おにぎり"}, {"id": "ig:rin_rin2423", "name": "rin_rin2423"}, {"id": "ig:chun0327", "name": "chun0327"}, {"id": "ig:toma.k09", "name": "toma.k09"}, {"id": "ig:jennfer_3112", "name": "jennfer_3112"}, {"id": "ig:sz_nattouraionn", "name": "sz_nattouraionn"}, {"id": "ig:nn1k2n", "name": "nn1k2n"}, {"id": "ig:kure_0122", "name": "kure_0122"}, {"id": "ig:hamduck.gwa98", "name": "hamduck.gwa98"}, {"id": "ig:yuton_7359", "name": "yuton_7359"}, {"id": "ig:moka.fk0615", "name": "moka.fk0615"}, {"id": "ig:ry0t0_nk", "name": "ry0t0_nk"}, {"id": "ig:katorui1120", "name": "katorui1120"}, {"id": "ig:hamu_2152", "name": "hamu_2152"}, {"id": "ig:_koto1462", "name": "_koto1462"}, {"id": "ig:arata11_tr", "name": "arata11_tr"}, {"id": "ig:shunnnn5442", "name": "shunnnn5442"}, {"id": "ig:ha1u_u16", "name": "ha1u_u16"}, {"id": "ig:rui2121212121", "name": "rui2121212121"}, {"id": "ig:otouhu04", "name": "otouhu04"}, {"id": "ig:a.san.0523", "name": "a.san.0523"}, {"id": "ig:azu68512", "name": "azu68512"}, {"id": "yt:りきや-e6x", "name": "りきや"}, {"id": "yt:rururu3538", "name": "rururu3538"}, {"id": "yt:きゃめんライダー", "name": "きゃめんライダー"}, {"id": "yt:zhuyun-in3gn", "name": "zhuyun"}, {"id": "yt:afrika-like", "name": "Afrika-like"}, {"id": "yt:さかみ-t7o", "name": "さかみ"}, {"id": "ig:tstar348a", "name": "tstar348a"}, {"id": "yt:やませい-x2p", "name": "やませい"}, {"id": "yt:茂山雅", "name": "茂山雅"}, {"id": "yt:wan_kasu", "name": "wan_kasu"}, {"id": "yt:やおねこ", "name": "やおねこ"}, {"id": "ig:t9m_xar", "name": "t9m_xar"}, {"id": "yt:放火魔", "name": ""}, {"id": "yt:寿司0608-q5s", "name": "寿司"}, {"id": "yt:tigerten-e7b", "name": "TigerTen"}, {"id": "yt:かぐやかわいい", "name": "かぐやかわいい"}, {"id": "yt:復活の大将", "name": "復活の大将"}, {"id": "yt:だんご1515", "name": "だんご1515"}, {"id": "ig:sayaka94233", "name": "sayaka94233"}, {"id": "ig:wolf.ryu.127", "name": "wolf.ryu.127"}, {"id": "ig:aisiteru_matane", "name": "aisiteru_matane"}, {"id": "yt:天宮鈴お姉様", "name": "天宮鈴お姉様"}, {"id": "yt:tomo-m1w6d", "name": "tomo"}, {"id": "yt:久保田咲桜", "name": ""}, {"id": "yt:ここお-paok", "name": "ここお"}, {"id": "yt:麗奈-i9o", "name": "麗奈"}, {"id": "yt:まーまー-z1e", "name": "まーまー"}, {"id": "yt:タコタコス-e9n", "name": "タコタコス"}, {"id": "yt:パルマボール", "name": "パルマボール"}, {"id": "yt:namayat-z4v", "name": "NAMAYAT-z4v"}, {"id": "yt:やりますねぇあーん", "name": ""}, {"id": "ig:oreoooooooo2026", "name": "oreoooooooo2026"}, {"id": "ig:akira250806", "name": "akira250806"}, {"id": "yt:coladevil", "name": "colaDevil"}, {"id": "yt:amko32rb26", "name": "AMKO32rb26"}, {"id": "yt:オーストリア好き", "name": "オーストリア好き"}, {"id": "yt:sono-zr2dy", "name": "sono"}, {"id": "yt:bird929-くうちゃん", "name": "くうちゃん"}, {"id": "yt:ゆぅちゃんねる-e7y", "name": "ゆぅちゃんねる"}, {"id": "yt:旭米を信じし者-h8m", "name": "旭米を信じし者"}, {"id": "yt:いろはす-i7i", "name": "いろはす"}, {"id": "yt:ena-l2k", "name": "ENA"}, {"id": "yt:ダークずし", "name": "ダークずし"}, {"id": "yt:kou_1123", "name": "kou_1123"}, {"id": "yt:tubaki1223", "name": "tubaki1223"}, {"id": "yt:ともちおチャンネル", "name": "ともちおチャンネル"}, {"id": "yt:moca2313", "name": "moca2313"}, {"id": "yt:すら777", "name": "すら777"}, {"id": "yt:ものくん-j4v", "name": "ものくん"}, {"id": "yt:モブ-d5p", "name": "モブ"}, {"id": "yt:カニ-n9f", "name": "カニ"}, {"id": "yt:synkasyuto", "name": "synkasyuto"}, {"id": "yt:ベーコンch-j7o", "name": "ベーコンCH"}],
  choices: [['A','⚓','沈んだ船'],['B','🐠','水族館'],['C','🏫','学校の先生']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
const RX=10.2, RZ0=-21.0, RZ1=-11.0;
const EN=[6.0,-23.6];
EP.buildWorld = (opt) => {
  P14.actors.length = 0;
  const w = P14.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // 大工のモブさん・ともちおチャンネルさん・すら777さん：橋がのびた
  const BX=-2.4;
  for(let z=-30.1; z>=-33.6; z-=0.5) S.box(BX,0.95,z,1.5,0.13,0.45,(Math.round(z*2)%2)?'#B98249':'#A8723D');
  for(const dx of [-0.75,0.75]) S.box(BX+dx,1.08,-31.85,0.08,0.5,3.6,'#8A5428');
  EP.actors.push({ look: LK('yt:モブ-d5p'), pos:[BX+0.3,1.08,-33.2], yaw:Math.PI, act:'work', name:'モブ' });
  EP.actors.push({ look: LK('yt:ともちおチャンネル'), pos:[BX-0.35,1.08,-31.0], yaw:Math.PI*0.9, act:'work', name:'ともちおチャンネル' });
  // すら777さんのアイデア：トロッコの線路（浜辺から山へ・つくりはじめ）
  for(let z=RZ0-0.5; z<=RZ1+1.2; z+=0.8) clearAround(S,RX,z,1.8,h(RX,z)-0.4);
  for(let z=RZ0; z<=RZ1; z+=0.6){ const y=h(RX,z); S.box(RX,y+0.02,z,1.25,0.09,0.26,'#6B4423'); for(const dx of [-0.38,0.38]) S.box(RX+dx,y+0.11,z,0.09,0.09,0.62,'#8C8C8C'); }
  { const z=-19.2, y=h(RX,z)+0.2; S.box(RX,y,z,1.0,0.6,1.3,'#C0392B'); S.box(RX,y+0.6,z,1.1,0.08,1.4,'#7A1F1F'); for(const dx of [-0.5,0.5]) for(const dz of [-0.4,0.4]) S.cyl(RX+dx,y-0.12,z+dz,0.16,0.08,8,'#333333'); S.cone(RX,y+0.68,z,0.45,0.3,7,'#8A8A80'); }
  { const z=RZ1+0.6, y=h(RX,z); for(let k=0;k<3;k++) S.box(RX-0.2+k*0.2,y+0.05+k*0.1,z+0.4,1.4,0.1,0.26,'#6B4423'); }
  EP.actors.push({ look: LK('yt:すら777'), pos:[RX+1.3,null,-17.2], yaw:-Math.PI*0.5, act:'work', name:'すら777' });
  // タコタコスさんのアイデア：落ちたたまごを牧場で育てる（小さな小屋とわらの巣）
  { const y=Math.max(0.36,h(EN[0],EN[1])); S.box(EN[0],y,EN[1],2.0,0.08,1.7,'#E2C36A'); for(const [a,b] of [[-0.9,-0.75],[0.9,-0.75],[-0.9,0.75],[0.9,0.75]]) S.box(EN[0]+a,y,EN[1]+b,0.14,1.5,0.14,'#8A5428');
    S.box(EN[0],y+1.5,EN[1],2.3,0.14,2.0,'#C0392B'); S.box(EN[0],y+1.64,EN[1],1.6,0.12,1.4,'#C0392B'); S.box(EN[0],y,EN[1]+0.8,2.0,0.9,0.1,'#B5743B'); S.cyl(EN[0],y+0.06,EN[1],0.6,0.22,10,'#C9A24A'); S.ico(EN[0],y+0.6,EN[1],0.38,'#FFF8E7',12);
    S.box(EN[0]+1.4,y,EN[1]-0.9,0.1,1.0,0.1,'#6B4423'); S.box(EN[0]+1.4,y+0.75,EN[1]-0.94,0.9,0.45,0.06,'#E9C27A'); }
  EP.actors.push({ look: LK('yt:タコタコス-e9n'), pos:[EN[0]+1.5,null,EN[1]+0.2], yaw:-Math.PI*0.45, act:'cheer', name:'タコタコス' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:カニ-n9f'), pos:[RA[0]-0.7,null,RA[1]+2.0], yaw:Math.PI*0.9, act:'walk', path:[[RA[0]-0.7,RA[1]+0.9],[RA[0]-0.7,RA[1]+3.2]], name:'カニ' });
  EP.actors.push({ look: LK('yt:ベーコンch-j7o'), pos:[RA[0]+0.5,null,RA[1]+2.3], yaw:Math.PI*1.1, act:'wave', name:'ベーコンCH' });
  EP.actors.push({ look: LK('yt:synkasyuto'), pos:[RA[0]+1.5,null,RA[1]+1.6], yaw:Math.PI*1.2, act:'cheer', name:'synkasyuto' });
  Object.assign(EP.cams, P14.cams, {
    bridge3: { pos:[6.0,6.0,-42.5], target:[BX,1.0,-30.5], fov:40, orbit:0.1, tagDist:15 },
    rail:    { pos:[16.5,7.0,-25.5], target:[RX,0.8,-16.0], fov:44, orbit:0.08, tagDist:14 },
    railC:   { pos:[14.0,3.6,-22.5], target:[RX,0.8,-17.5], fov:44, dolly:0.1, tagDist:11 },
    egg:     { pos:[EN[0]+0.4,2.3,EN[1]-4.6], target:[EN[0]+0.2,0.9,EN[1]], fov:42, dolly:0.08, tagDist:8 },
  });
  return w;
};
const T=[1,-1];
EP.worlds = { isle: P14.worlds.isle, rock: () => {
  const w = Island3D.dayOneWorld({ hero:false, trees:7, seed:41 }), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
  const ty=h(T[0],T[1]); clearAround(S,T[0],T[1],3.2,ty-0.3);
  // 岩の塔（白い鳥のすみか）
  const R=[[2.3,0.6,'#8C8C86'],[1.8,2.1,'#9A9A92'],[1.4,3.4,'#8C8C86'],[1.05,4.6,'#A3A39B'],[0.75,5.6,'#9A9A92']];
  R.forEach(([r,y,c],i)=>S.ico(T[0]+(i%2?0.2:-0.15),ty+y,T[1]+(i%2?-0.1:0.15),r,c,60+i));
  // 巣と白い鳥
  const bird=(x,y,z,s,k)=>{ S.ico(x,y,z,0.22*s,'#FFFFFF',k); S.ico(x+0.03*s,y+0.24*s,z-0.14*s,0.12*s,'#FFFFFF',k+1); S.cone(x+0.03*s,y+0.22*s,z-0.28*s,0.04*s,0.12*s,5,'#FF9A2E'); };
  const ring=[[1.9,1.5],[1.5,2.9],[1.15,4.1],[0.85,5.2],[0.5,6.2]];
  let k=0; ring.forEach(([r,y],j)=>{ const n=4+j; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+j; const x=T[0]+Math.cos(a)*r, z=T[1]+Math.sin(a)*r;
    if(i%2===0){ S.cyl(x,ty+y-0.05,z,0.26,0.1,8,'#8A6A3C'); }
    bird(x,ty+y+0.12,z,1+0.15*(j%2),80+(k++)); } });
  // 空を飛ぶ鳥
  for(const [x,y,z] of [[-3,9,-4],[4,10,-6],[6,8.5,1],[-1,11,2],[2,9.5,-9]]){ S.ico(x,y,z,0.22,'#FFFFFF',90); S.box(x+0.5,y+0.05,z,0.8,0.05,0.3,'#F2F4F6'); S.box(x-0.5,y+0.05,z,0.8,0.05,0.3,'#F2F4F6'); }
  // 浜辺に落ちていたたまご
  const E=[2.6,-6.4]; clearAround(S,E[0],E[1],1.2,h(E[0],E[1])-0.3); { const y=h(E[0],E[1]); S.cyl(E[0],y,E[1],0.45,0.12,10,'#C9A24A'); S.ico(E[0],y+0.34,E[1],0.3,'#FFF8E7',12); }
  // 沈んだ船のマスト（島のそばの海）
  const W=[6.5,-12.5];
  S.box(W[0],-0.35,W[1],1.4,0.5,3.2,'#5E3B1E',0.5); S.box(W[0]+0.4,-0.1,W[1]+0.9,0.9,0.3,0.8,'#6B4423',0.5);
  S.cyl(W[0],-0.2,W[1],0.09,4.0,6,'#4A2E16'); S.box(W[0],2.9,W[1],1.8,0.08,0.08,'#4A2E16',0.5);
  S.box(W[0]+0.1,1.6,W[1],0.05,1.2,1.0,'#D8D2C0',0.5); S.box(W[0],3.6,W[1],0.05,0.3,0.5,'#3B3B3B');
  return w;
} };
EP.setChars = {
  isle: P14.isleChars,
  rock: [
    { look: Island3D.HERO_LOOK, pos:[-2.0,null,-8.4], yaw:Math.PI*0.95, act:'cheer' },
    { look: LK('yt:天宮鈴お姉様'), pos:[-0.2,null,-8.6], yaw:Math.PI*1.1, act:'wave', name:'天宮鈴お姉様' },
    { look: LK('yt:タコタコス-e9n'), pos:[3.6,null,-5.8], yaw:-Math.PI*0.35, act:'work', name:'タコタコス' },
    { look: LK('yt:まーまー-z1e'), pos:[0.9,null,-7.9], yaw:Math.PI*1.2, act:'cheer', name:'まーまー' },
    { look: LK('yt:ベーコンch-j7o'), pos:[-3.0,null,-7.6], yaw:Math.PI*0.5, act:'walk', path:[[-3.0,-7.6],[-0.2,-7.2]], speed:0.6, name:'ベーコンCH' },
  ],
};
Object.assign(EP.cams, {
  rockW:    { world:'rock', set:'rock', pos:[16,12,-22], target:[0,3.2,-1], fov:44, orbit:0.12 },
  rockFar:  { world:'rock', set:'rock', pos:[3,1.8,-27], target:[0,3.4,0], fov:38, dolly:0.12, noTags:true },
  rockBeach:{ world:'rock', set:'rock', pos:[1.8,3.4,-16], target:[-1.2,1.2,-8], fov:44, orbit:0.14 },
  birds:    { world:'rock', set:'rock', pos:[6.5,7.5,-9.5], target:[1,5.2,-1], fov:44, orbit:0.14, noTags:true },
  eggC:     { world:'rock', set:'rock', pos:[3.2,1.9,-10.0], target:[2.8,0.6,-6.4], fov:42, dolly:0.1, tagDist:8 },
  wreck:    { world:'rock', set:'rock', pos:[14,4.6,-23], target:[5.5,1.4,-10.5], fov:44, dolly:0.08, noTags:true },
});
window.CS_SETS_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__sets) return; ST.__sets = true; const R = ST.R; const sets = {};
  for (const k in EP.setChars) { const n = R.chars.length; EP.setChars[k].forEach(c => R.addCharacter(c)); sets[k] = R.chars.splice(n); }
  const an = new Set(EP.actors.map(a => a.name)), nRes = EP.residents.length; R.chars.forEach((c, i) => { if (i >= 1 && i <= nRes && an.has(c.name)) c.name = ''; });   // 同じ名前札が2つ出ないように
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { const k = cam && (cam.set || (cam.isle ? 'isle' : null)); if (!k || !sets[k]) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = sets[k]; R.use = (q) => { use(q); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
};
EP.lines = [["rockW", "白い鳥を追って／見つけたのは…／鳥たちの島！", null, "チャンネル登録が1人増えると、島民も1人増える島。白い鳥を追っていくと、鳥たちの島を見つけた！"], ["raft", "今日も流れ着いた／カニさん、ベーコンCHさん、／synkasyutoさん！", null, "今日も、カニさん、ベーコンさん、シンカシュートさんが流れ着いた。ようこそ！"], ["ship", "前回は16票中12票で／A「白い鳥を追って／もっと遠くの海へ」！", null, "前回のお題は、16票中12票で、エー、白い鳥を追って、もっと遠くの海へ！"], ["streetW", "Aに入れてくれた／タコタコスさん、／synkasyutoさん！", null, "エーに入れてくれた、タコタコスさん、シンカシュートさん、みんなありがとう！"], ["shipC", "船大工の／ともちおチャンネルさんが／船を手入れして…", null, "船大工のともちおさんが、船を手入れして、"], ["ship", "探検家の4人と／いざ出発！", null, "探検家の4人と、いざ出発！"], ["sea", "探検家は／天宮鈴お姉様さん、／まーまーさん", null, "探検家は、天宮鈴お姉様さん、まーまーさん、"], ["sea", "タコタコスさん、／ベーコンCHさん！", null, "タコタコスさん、ベーコンさん！"], ["rockFar", "白い鳥が、／霧の向こうの岩の島へ／おりていく…", null, "白い鳥が、霧の向こうの、岩の島へおりていく。"], ["rockBeach", "みんなで／上陸すると…", null, "みんなで上陸すると、"], ["birds", "岩の上は／白い鳥で／いっぱい！", null, "岩の上は、白い鳥でいっぱい！"], ["eggC", "でも浜辺に…／巣から落ちた／たまごが1つ", null, "でも、浜辺に、巣から落ちたたまごが1つ。"], ["eggC", "タコタコスさんの／アイデアで、／島で育てることに！", null, "タコタコスさんのアイデアで、はじまり島で育てることにした！"], ["egg", "牧場に、たまごの／あったかい小屋が／できた", null, "牧場に、たまごのための、あったかい小屋ができた。"], ["rail", "すら777さんのアイデアで／島を走るトロッコの／線路を作りはじめた！", null, "すらさんのアイデアで、島を走るトロッコの線路を、作りはじめた！"], ["bridge3", "初見の大工モブさんは／1000年こわれない／橋をめざして…", null, "初めて来た大工のモブさんは、千年こわれない橋をめざして、"], ["bridge3", "大工3人で／橋がぐんと／のびた！", null, "大工3人で、橋がぐんとのびた！"], ["pier2", "漁師のカニさんは魚を、／パルマボールさんは／作物をとどけてくれた", null, "漁師のカニさんは魚を、パルマボールさんは作物を、とどけてくれた。"], ["rockW", "探検家の4人は／新しい場所を／4つ見つけた", null, "探検家の4人は、新しい場所を4つ見つけた。"], ["wreck", "でも…島のそばの海に／古い船のマストが…!?", null, "でも、島のそばの海に、古い船のマストがつき出ていた！"], ["top", "次のお題／A・B・C／どれにする？", "all", "次のお題。エー、ビー、シー、どれにする？"], ["wreck", "A 沈んだ船に／もぐってしらべる", "A", "エー、沈んだ船に、もぐってしらべる。"], ["fish", "B 魚の水槽を／水族館にする", "B", "ビー、魚の水槽を、水族館にする。そのさんのアイデア。"], ["school2", "C 学校の先生を決めて／授業をひらく", "C", "シー、学校の先生を決めて、授業をひらく。りきやさんのアイデア。"], ["wide", "コメントで教えて！／1文字でOK／しごと：木こり もOK", "all", "コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"], ["rockW", "登録者あと17人で／「市場がひらく」！", "hud", "ユーチューブの登録者があと17人で、市場がひらく！"], ["wreck", "沈んだ船には、／何が眠っている…？", null, "沈んだ船には、いったい、何が眠っているの？"]];
window.EP = EP;
})();
