// 14日目（2026-12-07）：A「灯台をのぼって、足あとをしらべる」に決定（15票中11票）。足あとの正体は白い大きな鳥（巣とたまご3つ・青く光る石）。
// a.san.0523さんの「めずらしい食べ物」→ピンクの実の木、パルマボールさん・AMKO32rb26さんの「橋」→新しい島への橋づくりスタート。
// 読みこみ順：day10.js → day11.js → day12.js → day13.js → day14.js。prepare のあと CS_ISLE_WRAP() で新しい島（world:'isle'）の場面だけ島民を入れかえる。
(function(){
const P13 = window.EP;
const EP = {
  day: 14, tag: '灯台の鳥', island: 'はじまり島', subs: 243, evCount: 174, nextEvent: 200, nextEventName: '市場がひらく', evPrev: 150,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day14.mp4', heroAct: 'wave',
  residents: [{"id": "ig:ren050554", "name": "ren_05"}, {"id": "ig:ik_0415", "name": "ik_0415"}, {"id": "ig:horse.6315152", "name": "horse.6315152"}, {"id": "ig:yy368313", "name": "yy368313"}, {"id": "ig:m_q1e.5", "name": "M."}, {"id": "ig:aist.ory751", "name": "aist.ory751"}, {"id": "yt:ビッパ色違い", "name": "ビッパ色違い"}, {"id": "ig:mizuki_tennis12", "name": "mizuki_tennis12"}, {"id": "yt:いと-f7v", "name": "いと"}, {"id": "ig:go20141224", "name": "go"}, {"id": "ig:kizuna._.potato", "name": "kizuna._.potato"}, {"id": "ig:sasukeeeeeee412", "name": "さすけ"}, {"id": "ig:tyhw__z09", "name": "Hayato"}, {"id": "yt:しゅんと-u5o", "name": "しゅんと"}, {"id": "yt:ゆきまろ-f9x", "name": "ゆきまろ"}, {"id": "yt:カフェオレ-b7z", "name": "カフェオレ"}, {"id": "yt:おにぎり-o6z", "name": "おにぎり"}, {"id": "ig:rin_rin2423", "name": "rin_rin2423"}, {"id": "ig:chun0327", "name": "chun0327"}, {"id": "ig:toma.k09", "name": "toma.k09"}, {"id": "ig:jennfer_3112", "name": "jennfer_3112"}, {"id": "ig:sz_nattouraionn", "name": "sz_nattouraionn"}, {"id": "ig:nn1k2n", "name": "nn1k2n"}, {"id": "ig:kure_0122", "name": "kure_0122"}, {"id": "ig:hamduck.gwa98", "name": "hamduck.gwa98"}, {"id": "ig:yuton_7359", "name": "yuton_7359"}, {"id": "ig:moka.fk0615", "name": "moka.fk0615"}, {"id": "ig:ry0t0_nk", "name": "ry0t0_nk"}, {"id": "ig:katorui1120", "name": "katorui1120"}, {"id": "ig:hamu_2152", "name": "hamu_2152"}, {"id": "ig:_koto1462", "name": "_koto1462"}, {"id": "ig:arata11_tr", "name": "arata11_tr"}, {"id": "ig:shunnnn5442", "name": "shunnnn5442"}, {"id": "ig:ha1u_u16", "name": "ha1u_u16"}, {"id": "ig:rui2121212121", "name": "rui2121212121"}, {"id": "ig:otouhu04", "name": "otouhu04"}, {"id": "ig:a.san.0523", "name": "a.san.0523"}, {"id": "ig:azu68512", "name": "azu68512"}, {"id": "yt:りきや-e6x", "name": "りきや"}, {"id": "yt:rururu3538", "name": "rururu3538"}, {"id": "yt:きゃめんライダー", "name": "きゃめんライダー"}, {"id": "yt:zhuyun-in3gn", "name": "zhuyun"}, {"id": "yt:afrika-like", "name": "Afrika-like"}, {"id": "yt:さかみ-t7o", "name": "さかみ"}, {"id": "ig:tstar348a", "name": "tstar348a"}, {"id": "yt:やませい-x2p", "name": "やませい"}, {"id": "yt:茂山雅", "name": "茂山雅"}, {"id": "yt:wan_kasu", "name": "wan_kasu"}, {"id": "yt:やおねこ", "name": "やおねこ"}, {"id": "ig:t9m_xar", "name": "t9m_xar"}, {"id": "yt:放火魔", "name": ""}, {"id": "yt:寿司0608-q5s", "name": "寿司"}, {"id": "yt:tigerten-e7b", "name": "TigerTen"}, {"id": "yt:かぐやかわいい", "name": "かぐやかわいい"}, {"id": "yt:復活の大将", "name": "復活の大将"}, {"id": "yt:だんご1515", "name": "だんご1515"}, {"id": "ig:sayaka94233", "name": "sayaka94233"}, {"id": "ig:wolf.ryu.127", "name": "wolf.ryu.127"}, {"id": "ig:aisiteru_matane", "name": "aisiteru_matane"}, {"id": "yt:天宮鈴お姉様", "name": "天宮鈴お姉様"}, {"id": "yt:tomo-m1w6d", "name": "tomo"}, {"id": "yt:久保田咲桜", "name": ""}, {"id": "yt:ここお-paok", "name": "ここお"}, {"id": "yt:麗奈-i9o", "name": "麗奈"}, {"id": "yt:まーまー-z1e", "name": "まーまー"}, {"id": "yt:タコタコス-e9n", "name": "タコタコス"}, {"id": "yt:パルマボール", "name": "パルマボール"}, {"id": "yt:namayat-z4v", "name": "NAMAYAT-z4v"}, {"id": "yt:やりますねぇあーん", "name": ""}, {"id": "ig:oreoooooooo2026", "name": "oreoooooooo2026"}, {"id": "ig:akira250806", "name": "akira250806"}, {"id": "yt:coladevil", "name": "colaDevil"}, {"id": "yt:amko32rb26", "name": "AMKO32rb26"}, {"id": "yt:オーストリア好き", "name": "オーストリア好き"}, {"id": "yt:sono-zr2dy", "name": "sono"}, {"id": "yt:bird929-くうちゃん", "name": "くうちゃん"}, {"id": "yt:ゆぅちゃんねる-e7y", "name": "ゆぅちゃんねる"}, {"id": "yt:旭米を信じし者-h8m", "name": "旭米を信じし者"}, {"id": "yt:いろはす-i7i", "name": "いろはす"}, {"id": "yt:ena-l2k", "name": "ENA"}, {"id": "yt:ダークずし", "name": "ダークずし"}, {"id": "yt:kou_1123", "name": "kou_1123"}, {"id": "yt:tubaki1223", "name": "tubaki1223"}, {"id": "yt:ともちおチャンネル", "name": "ともちおチャンネル"}, {"id": "yt:moca2313", "name": "moca2313"}, {"id": "yt:すら777", "name": "すら777"}],
  choices: [['A','🐦','白い鳥を追う'],['B','🐠','水族館'],['C','🏫','学校の先生']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
const clearAround=(S,X,Z,r,y0)=>{ S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-X,cz-Z)<r && cy>y0+0.25); }); };
EP.buildWorld = (opt) => {
  const w = P13.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // パルマボールさん・AMKO32rb26さんの橋（新しい島へ・つくりはじめ）
  const BX=-2.4, Z0=-24.0, Z1=-29.6;
  for(let z=Z0; z>=Z1; z-=0.5) S.box(BX,0.95,z,1.5,0.13,0.45,(Math.round(z*2)%2)?'#B98249':'#A8723D');
  for(let z=Z0; z>=-35.2; z-=1.8){ for(const dx of [-0.7,0.7]) S.box(BX+dx,-1.4,z,0.22,2.5+(z<Z1?0.6:0),0.22,'#6B4423'); }
  for(const dx of [-0.75,0.75]) S.box(BX+dx,1.08,(Z0+Z1)/2,0.08,0.5,Z0-Z1,'#8A5428');
  S.box(BX+1.6,h(BX+1.6,-23.2),-23.2,1.2,0.35,0.6,'#9C6B3C'); S.box(BX+1.6,h(BX+1.6,-23.2)+0.35,-23.2,1.0,0.3,0.5,'#B5743B');
  S.box(BX+2.2,h(BX+2.2,-22.6),-22.6,0.12,1.1,0.12,'#6B4423'); S.box(BX+2.2,h(BX+2.2,-22.6)+0.75,-22.64,1.1,0.5,0.06,'#E9C27A');
  EP.actors.push({ look: LK('ig:ha1u_u16'), pos:[BX-0.3,1.08,-28.6], yaw:Math.PI, act:'work', name:'ha1u_u16' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2];
  EP.actors.push({ look: LK('yt:すら777'), pos:[RA[0]-0.6,null,RA[1]+2.0], yaw:Math.PI*0.9, act:'walk', path:[[RA[0]-0.6,RA[1]+0.9],[RA[0]-0.6,RA[1]+3.2]], name:'すら777' });
  EP.actors.push({ look: LK('yt:moca2313'), pos:[RA[0]+0.6,null,RA[1]+2.2], yaw:Math.PI*1.1, act:'wave', name:'moca2313' });
  // 漁師（桟橋）
  EP.actors.push({ look: LK('ig:moka.fk0615'), pos:[-8,0.95,-26.6], yaw:Math.PI, act:'work', name:'moka.fk0615' });
  EP.actors.push({ look: LK('ig:chun0327'), pos:[-7.4,0.95,-25.2], yaw:Math.PI*0.8, act:'wave', name:'chun0327' });
  EP.actors.push({ look: LK('yt:いろはす-i7i'), pos:[-8.5,0.95,-24.0], yaw:Math.PI*1.2, act:'work', name:'いろはす' });
  Object.assign(EP.cams, P13.cams, {
    bridge:  { pos:[4.0,4.4,-36.5], target:[BX,0.8,-28], fov:44, orbit:0.12, tagDist:13 },
    bridgeC: { pos:[2.2,3.2,-35.5], target:[BX,1.0,-28.4], fov:42, dolly:0.1, tagDist:11 },
    towerUp: { world:'isle', pos:[4.5,2.0,-8.5], target:[1,4.6,-3], fov:50, dolly:0.12, isle:true },
    nest:    { world:'isle', pos:[3.0,TOP+1.4,-7.2], target:[1,TOP+0.5,-4.2], fov:38, dolly:0.08, isle:true, noTags:true },
    nestW:   { world:'isle', pos:[6.5,TOP+3.0,-11.5], target:[1,TOP+0.3,-3.6], fov:44, orbit:0.14, isle:true },
    birdFly: { world:'isle', pos:[9.5,TOP+3.6,-23], target:[2,TOP-2.5,-5], fov:46, isle:true, noTags:true, dolly:0.05 },
    fruit:   { world:'isle', pos:[FR[0]+5.5,3.4,FR[1]-6.5], target:[FR[0],1.6,FR[1]], fov:44, orbit:0.14, isle:true },
    fruitC:  { world:'isle', pos:[FR[0]+3.4,2.4,FR[1]-5.0], target:[FR[0]+0.2,1.7,FR[1]-0.5], fov:44, dolly:0.1, isle:true, tagDist:9 },
    pier2:   { pos:[-12.8,3.8,-31.0], target:[-8,1.0,-25.5], fov:46, orbit:0.08, tagDist:12 },
    school2: { pos:[1.0,7.0,-18.0], target:[-4.6,1.0,-10.8], fov:46, orbit:0.1, tagDist:12 },
  });
  return w;
};
const TOP = 7.8, FR=[5.0,-6.5];
EP.worlds = { isle: () => {
  const w = P13.worlds.isle(), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
  const T=[1,-3], ty=h(T[0],T[1]), top=ty+0.4+6*0.9;
  EP.__isleTop = top;
  // てっぺんのふちを広げて、巣を置く
  S.cyl(T[0],top-0.02,T[1],1.45,0.1,12,'#6E6E66');
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2; if(Math.abs(a-Math.PI*1.5)<0.4) continue; S.box(T[0]+Math.cos(a)*1.38,top+0.08,T[1]+Math.sin(a)*1.38,0.07,0.55,0.07,'#5A5A55');}
  const N=[T[0]+0.15,T[1]-1.05];
  S.cyl(N[0],top+0.08,N[1],0.42,0.2,10,'#8A6A3C'); S.cyl(N[0],top+0.22,N[1],0.32,0.06,10,'#5E4426');
  for(const [dx,dz] of [[-0.12,0.05],[0.12,0.07],[0,-0.1]]) S.ico(N[0]+dx,top+0.32,N[1]+dz,0.09,'#CFEFFF',3);
  // 白い大きな鳥（巣のそば）
  const BD=[N[0]-0.55,N[1]+0.15];
  S.ico(BD[0],top+0.55,BD[1],0.3,'#FFFFFF',5); S.ico(BD[0]+0.05,top+0.95,BD[1]-0.2,0.17,'#FFFFFF',6);
  S.cone(BD[0]+0.05,top+0.9,BD[1]-0.38,0.06,0.18,5,'#FF9A2E');
  S.box(BD[0]+0.28,top+0.45,BD[1]+0.05,0.08,0.3,0.5,'#E8ECEF'); S.box(BD[0]-0.28,top+0.45,BD[1]+0.05,0.08,0.3,0.5,'#E8ECEF');
  S.box(BD[0]-0.08,top+0.12,BD[1],0.05,0.18,0.05,'#FF9A2E'); S.box(BD[0]+0.08,top+0.12,BD[1],0.05,0.18,0.05,'#FF9A2E');
  for(const [dx,dz] of [[0.06,-0.32],[0.14,-0.33]]) S.box(BD[0]+dx,top+0.98,BD[1]+dz,0.03,0.03,0.02,'#222');
  // 巣のまわりの青く光る石
  S.kind=3; for(let k=0;k<7;k++){const a=k/7*Math.PI*2+0.3; S.ico(N[0]+Math.cos(a)*0.62,top+0.14,N[1]+Math.sin(a)*0.5,0.07+0.02*(k%2),'#7FD6FF',k+10);} S.kind=0;
  // 足あと（ふちにつづく）
  for(let k=0;k<6;k++) S.box(T[0]-0.9+k*0.28,top+0.09,T[1]-0.7-k*0.06,0.1,0.02,0.16,'#3B2A1E');
  // 海の向こうへ飛んでいく、もう1羽
  const F=[7,top+2.6,-16];
  S.ico(F[0],F[1],F[2],0.3,'#FFFFFF',7); S.ico(F[0]+0.1,F[1]+0.12,F[2]-0.32,0.15,'#FFFFFF',8); S.cone(F[0]+0.12,F[1]+0.06,F[2]-0.5,0.05,0.16,5,'#FF9A2E');
  S.box(F[0]+0.75,F[1]+0.12,F[2],1.1,0.06,0.45,'#EEF2F4'); S.box(F[0]-0.75,F[1]+0.12,F[2],1.1,0.06,0.45,'#EEF2F4');
  // a.san.0523さんのアイデア：めずらしい食べ物（ピンクの実の木）
  const fy=h(FR[0],FR[1]); clearAround(S,FR[0],FR[1],2.2,fy);
  S.cyl(FR[0],fy,FR[1],0.2,1.4,6,'#7A4E2A');
  S.kind=1.5; S.ico(FR[0],fy+1.9,FR[1],0.95,'#3FA35B',31); S.kind=0;
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2; S.ico(FR[0]+Math.cos(a)*0.85,fy+1.6+(k%3)*0.25,FR[1]+Math.sin(a)*0.85,0.13,'#FF6FAE',40+k);}
  S.box(FR[0]+1.2,fy,FR[1]-0.8,0.7,0.35,0.5,'#B5743B'); for(let k=0;k<3;k++) S.ico(FR[0]+1.0+k*0.2,fy+0.45,FR[1]-0.8,0.11,'#FF6FAE',50+k);
  return w;
} };
EP.isleChars = [
  { look: Island3D.HERO_LOOK, pos:[-0.6,null,-6.6], yaw:Math.PI*0.95, act:'cheer' },
  { look: LK('yt:天宮鈴お姉様'), pos:[0.6,null,-6.9], yaw:Math.PI*1.1, act:'wave', name:'天宮鈴お姉様' },
  { look: LK('yt:ここお-paok'), pos:[1.8,null,-6.5], yaw:Math.PI*1.15, act:'cheer', name:'ここお' },
  { look: LK('yt:タコタコス-e9n'), pos:[-1.8,null,-7.4], yaw:Math.PI*0.85, act:'wave', name:'タコタコス' },
  { look: LK('yt:ゆぅちゃんねる-e7y'), pos:[-2.6,null,-8.4], yaw:Math.PI*0.5, act:'walk', path:[[-2.6,-8.4],[0.5,-8.8]], speed:0.6, name:'ゆぅちゃんねる' },
  { look: LK('ig:a.san.0523'), pos:[FR[0]-0.9,null,FR[1]-1.5], yaw:Math.PI*0.8, act:'work', name:'a.san.0523' },
  { look: LK('yt:パルマボール'), pos:[FR[0]+0.6,null,FR[1]-1.7], yaw:Math.PI*1.2, act:'cheer', name:'パルマボール' },
];
window.CS_ISLE_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__isle) return; ST.__isle = true; const R = ST.R;
  const n = R.chars.length; EP.isleChars.forEach(c => R.addCharacter(c)); const isle = R.chars.splice(n);
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { if (!cam || !cam.isle) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = isle; R.use = (k) => { use(k); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
};
EP.lines = [["nestW", "灯台のてっぺんの／足あとの正体が／わかった！", null, "チャンネル登録が1人増えると、島民も1人増える島。灯台の足あとの正体が、わかった！"], ["raft", "新しく流れ着いた／すら777さんと／moca2313さん！", null, "新しく流れ着いた、すらさん、もかさん、ようこそ！"], ["ship", "前回は15票中11票で／A「灯台をのぼって／足あとをしらべる」！", null, "前回のお題は、15票中11票で、エー、灯台をのぼって、足あとをしらべる！"], ["streetW", "Aに入れてくれた／ha1u_u16さん、／moka.fk0615さん", null, "エーに入れてくれた、ハルさん、モカさんたち、ありがとう！"], ["isleBeach", "探検家の天宮鈴お姉様さん、／ここおさん、タコタコスさん、／ゆぅちゃんねるさんと上陸！", null, "探検家の天宮鈴お姉様さん、ここおさん、タコタコスさん、ゆうちゃんねるさんと、新しい島に上陸！"], ["towerUp", "灯台のとびらを開けて／てっぺんまで／のぼっていく", null, "灯台のとびらを開けて、てっぺんまでのぼっていく。"], ["towerTop", "足あとは／灯台のふちに／つづいていた", null, "足あとは、灯台のふちにつづいていた。"], ["towerTop", "その先で…／何かが動いた!?", null, "そのとき、何かが動いた！"], ["nest", "足あとの正体は、／白い大きな鳥／だった！", null, "足あとの正体は、白い大きな鳥だった！"], ["nestW", "巣の中には／たまごが3つと／青く光る石", null, "巣の中には、たまごが3つと、青く光る石。"], ["nestW", "灯台の光は、鳥が／集めた青い石／だったんだ！", null, "灯台の光は、鳥が集めた、青い石だったんだ！"], ["isleW", "探検家の4人は／新しい場所を／4つ見つけた", null, "探検家の4人は、新しい場所を4つ見つけた。"], ["fruit", "a.san.0523さんの／アイデアで、めずらしい／食べ物をさがすと…", null, "エーさんのアイデアで、めずらしい食べ物をさがすと、"], ["fruitC", "ピンクの実が／なる木を発見！", null, "ピンクの実がなる木を、発見！"], ["fruitC", "畑係の2人が／たねを持ち帰って／作物が2つ増えた", null, "畑係の2人が、たねを持ち帰って、作物が2つ増えた。"], ["bridge", "はじまり島では、／パルマボールさんと／AMKO32rb26さんの案", null, "はじまり島では、パルマボールさんと、アムコさんのアイデアで、"], ["bridgeC", "新しい島への／橋づくりが／スタート！", null, "新しい島への、橋づくりがスタート！"], ["bridgeC", "大工のha1u_u16さんが／最初の柱を／立てた", null, "大工のハルさんが、最初の柱を立てた。"], ["pier2", "漁師の3人は／魚を3つ／とどけてくれた", null, "漁師のモカさん、チュンさん、いろはすさんは、魚を3つとどけてくれた。"], ["birdFly", "でも…もう1羽の鳥が／海の向こうへ／飛んでいった…", null, "でも、もう1羽の白い鳥が、海の向こうへ飛んでいった。"], ["top", "次のお題／A・B・C／どれにする？", "all", "次のお題。エー、ビー、シー、どれにする？"], ["birdFly", "A 白い鳥を追って／もっと遠くの海へ", "A", "エー、白い鳥を追って、もっと遠くの海へ。"], ["fish", "B 魚の水槽を／水族館にする", "B", "ビー、魚の水槽を、水族館にする。そのさんのアイデア。"], ["school2", "C 学校の先生を決めて／授業をひらく", "C", "シー、学校の先生を決めて、授業をひらく。りきやさんのアイデア。"], ["wide", "コメントで教えて！／1文字でOK／しごと：木こり もOK", "all", "コメントで、1文字で教えてね。しごと、木こり、と書けば、しごとも選べるよ。"], ["isleW", "登録者あと26人で／「市場がひらく」！", "hud", "ユーチューブの登録者があと26人で、市場がひらく！"], ["birdFly", "白い鳥は、／どこへ向かったの…？", null, "白い鳥は、いったい、どこへ向かったの？"]];
window.EP = EP;
})();
