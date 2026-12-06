// 13日目（2026-12-06）：A「海の向こうの、もう一つの島をさがす」（天宮鈴お姉様さん案）に決定（8票中4票）。りきやさんの船、wolf.ryu.127さんの別荘の土台、kou_1123さんの学校
// 読みこみ順：day10.js → day11.js → day12.js → day13.js。prepare のあと CS_ISLE_WRAP() で新しい島（world:'isle'）の場面だけ島民を入れかえる。
(function(){
const P12 = window.EP;
const EP = {
  day: 13, tag: 'もう一つの島', island: 'はじまり島', subs: 229, evCount: 157, nextEvent: 200, nextEventName: '市場がひらく', evPrev: 150,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day13.mp4', heroAct: 'wave',
  residents: [{"id": "ig:ren050554", "name": "ren_05"}, {"id": "ig:ik_0415", "name": "ik_0415"}, {"id": "ig:horse.6315152", "name": "horse.6315152"}, {"id": "ig:yy368313", "name": "yy368313"}, {"id": "ig:m_q1e.5", "name": "M."}, {"id": "ig:aist.ory751", "name": "aist.ory751"}, {"id": "yt:ビッパ色違い", "name": "ビッパ色違い"}, {"id": "ig:mizuki_tennis12", "name": "mizuki_tennis12"}, {"id": "yt:いと-f7v", "name": "いと"}, {"id": "ig:go20141224", "name": "go"}, {"id": "ig:kizuna._.potato", "name": "kizuna._.potato"}, {"id": "ig:sasukeeeeeee412", "name": "さすけ"}, {"id": "ig:tyhw__z09", "name": "Hayato"}, {"id": "yt:しゅんと-u5o", "name": "しゅんと"}, {"id": "yt:ゆきまろ-f9x", "name": "ゆきまろ"}, {"id": "yt:カフェオレ-b7z", "name": "カフェオレ"}, {"id": "yt:おにぎり-o6z", "name": "おにぎり"}, {"id": "ig:rin_rin2423", "name": "rin_rin2423"}, {"id": "ig:chun0327", "name": "chun0327"}, {"id": "ig:toma.k09", "name": "toma.k09"}, {"id": "ig:jennfer_3112", "name": "jennfer_3112"}, {"id": "ig:sz_nattouraionn", "name": "sz_nattouraionn"}, {"id": "ig:nn1k2n", "name": "nn1k2n"}, {"id": "ig:kure_0122", "name": "kure_0122"}, {"id": "ig:hamduck.gwa98", "name": "hamduck.gwa98"}, {"id": "ig:yuton_7359", "name": "yuton_7359"}, {"id": "ig:moka.fk0615", "name": "moka.fk0615"}, {"id": "ig:ry0t0_nk", "name": "ry0t0_nk"}, {"id": "ig:katorui1120", "name": "katorui1120"}, {"id": "ig:hamu_2152", "name": "hamu_2152"}, {"id": "ig:_koto1462", "name": "_koto1462"}, {"id": "ig:arata11_tr", "name": "arata11_tr"}, {"id": "ig:shunnnn5442", "name": "shunnnn5442"}, {"id": "ig:ha1u_u16", "name": "ha1u_u16"}, {"id": "ig:rui2121212121", "name": "rui2121212121"}, {"id": "ig:otouhu04", "name": "otouhu04"}, {"id": "ig:a.san.0523", "name": "a.san.0523"}, {"id": "ig:azu68512", "name": "azu68512"}, {"id": "yt:りきや-e6x", "name": "りきや"}, {"id": "yt:rururu3538", "name": "rururu3538"}, {"id": "yt:きゃめんライダー", "name": "きゃめんライダー"}, {"id": "yt:zhuyun-in3gn", "name": "zhuyun"}, {"id": "yt:afrika-like", "name": "Afrika-like"}, {"id": "yt:さかみ-t7o", "name": "さかみ"}, {"id": "ig:tstar348a", "name": "tstar348a"}, {"id": "yt:やませい-x2p", "name": "やませい"}, {"id": "yt:茂山雅", "name": "茂山雅"}, {"id": "yt:wan_kasu", "name": "wan_kasu"}, {"id": "yt:やおねこ", "name": "やおねこ"}, {"id": "ig:t9m_xar", "name": "t9m_xar"}, {"id": "yt:放火魔", "name": ""}, {"id": "yt:寿司0608-q5s", "name": "寿司"}, {"id": "yt:tigerten-e7b", "name": "TigerTen"}, {"id": "yt:かぐやかわいい", "name": "かぐやかわいい"}, {"id": "yt:復活の大将", "name": "復活の大将"}, {"id": "yt:だんご1515", "name": "だんご1515"}, {"id": "ig:sayaka94233", "name": "sayaka94233"}, {"id": "ig:wolf.ryu.127", "name": "wolf.ryu.127"}, {"id": "ig:aisiteru_matane", "name": "aisiteru_matane"}, {"id": "yt:天宮鈴お姉様", "name": "天宮鈴お姉様"}, {"id": "yt:tomo-m1w6d", "name": "tomo"}, {"id": "yt:久保田咲桜", "name": ""}, {"id": "yt:ここお-paok", "name": "ここお"}, {"id": "yt:麗奈-i9o", "name": "麗奈"}, {"id": "yt:まーまー-z1e", "name": "まーまー"}, {"id": "yt:タコタコス-e9n", "name": "タコタコス"}, {"id": "yt:パルマボール", "name": "パルマボール"}, {"id": "yt:namayat-z4v", "name": "NAMAYAT-z4v"}, {"id": "yt:やりますねぇあーん", "name": ""}, {"id": "ig:oreoooooooo2026", "name": "oreoooooooo2026"}, {"id": "ig:akira250806", "name": "akira250806"}, {"id": "yt:coladevil", "name": "colaDevil"}, {"id": "yt:amko32rb26", "name": "AMKO32rb26"}, {"id": "yt:オーストリア好き", "name": "オーストリア好き"}, {"id": "yt:sono-zr2dy", "name": "sono"}, {"id": "yt:bird929-くうちゃん", "name": "くうちゃん"}, {"id": "yt:ゆぅちゃんねる-e7y", "name": "ゆぅちゃんねる"}, {"id": "yt:旭米を信じし者-h8m", "name": "旭米を信じし者"}, {"id": "yt:いろはす-i7i", "name": "いろはす"}, {"id": "yt:ena-l2k", "name": "ENA"}, {"id": "yt:ダークずし", "name": "ダークずし"}, {"id": "yt:kou_1123", "name": "kou_1123"}, {"id": "yt:tubaki1223", "name": "tubaki1223"}, {"id": "yt:ともちおチャンネル", "name": "ともちおチャンネル"}],
  choices: [['A','🗼','灯台をのぼる'],['B','🐮','牧場を広げる'],['C','🐠','水族館']],
  cams: {}, actors: [], fires: []
};
const LK=(id)=>Island3D.lookFor(id, new Set());
EP.buildWorld = (opt) => {
  const w = P12.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // りきやさんの探検の船（桟橋の先）
  const B=[-5.2,-29.0];
  S.box(B[0],-0.25,B[1],1.3,0.55,3.4,'#8A5428'); S.box(B[0],0.3,B[1],1.45,0.12,3.5,'#6B4423');
  S.box(B[0],0.3,B[1]+1.6,0.9,0.35,0.5,'#8A5428'); S.box(B[0],0.42,B[1]-0.6,0.9,0.5,0.9,'#B5743B'); S.box(B[0],0.92,B[1]-0.6,1.05,0.1,1.05,'#C0392B');
  S.cyl(B[0],0.42,B[1]+0.4,0.07,3.2,6,'#6B4423'); S.box(B[0],1.25,B[1]+0.42,0.06,1.9,1.4,'#FAF6EA'); S.box(B[0],3.55,B[1]+0.4,0.05,0.35,0.55,'#FF7A1A');
  // kou_1123さんの学校（青空教室：黒板・机・鐘）
  const K=[-4.6,-10.8], ky=h(K[0],K[1]);
  S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-K[0],cz-K[1])<3.4 && cy>ky+0.25); });
  S.box(K[0],ky,K[1],4.2,0.12,3.4,'#C9A06B');
  for(const [a,b] of [[-1.9,-1.5],[1.9,-1.5],[-1.9,1.5],[1.9,1.5]]) S.box(K[0]+a,ky,K[1]+b,0.18,2.2,0.18,'#8A5428');
  S.box(K[0],ky+2.2,K[1],4.6,0.16,3.8,'#3B8ED0'); S.box(K[0],ky+2.36,K[1],3.6,0.16,2.8,'#3B8ED0');
  S.box(K[0],ky+0.4,K[1]+1.45,2.6,1.2,0.1,'#2F5A3A'); S.box(K[0],ky+0.35,K[1]+1.45,2.8,0.08,0.18,'#8A5428');
  for(const [a,b] of [[-0.9,0.1],[0.9,0.1],[-0.9,-0.9],[0.9,-0.9]]){ S.box(K[0]+a,ky+0.12,K[1]+b,0.9,0.45,0.45,'#B5743B'); }
  S.box(K[0]+2.5,ky,K[1]-1.2,0.12,2.6,0.12,'#6B4423'); S.box(K[0]+2.5,ky+2.6,K[1]-1.2,0.6,0.1,0.12,'#6B4423'); S.cone(K[0]+2.5,ky+2.05,K[1]-1.2,0.25,0.4,8,'#F2B134');
  EP.actors.push({ look: LK('yt:kou_1123'), pos:[-3.0,null,-10.2], yaw:Math.PI, act:'wave', name:'kou_1123' });
  // 新しく流れ着いた島民（いかだ）
  const RA=[1.2,-25.2]; S.box(RA[0],0.02,RA[1],1.6,0.16,1.2,'#A0683A');
  EP.actors.push({ look: LK('yt:tubaki1223'), pos:[RA[0]-0.6,null,RA[1]+2.0], yaw:Math.PI*0.9, act:'walk', path:[[RA[0]-0.6,RA[1]+0.9],[RA[0]-0.6,RA[1]+3.2]], name:'tubaki1223' });
  EP.actors.push({ look: LK('yt:ダークずし'), pos:[RA[0]+0.6,null,RA[1]+2.2], yaw:Math.PI*1.1, act:'wave', name:'ダークずし' });
  // 漁師の sono さん（桟橋）
  EP.actors.push({ look: LK('yt:sono-zr2dy'), pos:[-8,0.55,-27.0], yaw:Math.PI, act:'work', name:'sono' });
  EP.actors.push({ look: LK('yt:りきや-e6x'), pos:[B[0]+1.4,null,B[1]+4.4], yaw:Math.PI, act:'work', name:'りきや' });
  Object.assign(EP.cams, P12.cams, {
    ship:   { pos:[2.3,3.8,-34.5], target:[B[0],0.9,B[1]], fov:42, orbit:0.16, tagDist:14 },
    shipC:  { pos:[-10.5,3.0,-34.5], target:[B[0],1.1,B[1]], fov:44, dolly:0.1, tagDist:10 },
    sea:    { pos:[1.5,5.0,-20.5], target:[-5.5,0.6,-31], fov:48, orbit:0.08, noTags:true },
    raft:   { pos:[5.4,5.2,-31.5], target:[RA[0],0.6,-23.6], fov:44, dolly:0.06, tagDist:12 },
    school: { pos:[1.5,ky+3.2,-16.5], target:[K[0],ky+0.9,-10.5], fov:46, orbit:0.16, tagDist:12 },
    schoolC:{ pos:[0.6,ky+1.6,-10.6], target:[K[0],ky+0.9,-10.0], fov:46, dolly:0.1, tagDist:9 },
    pier:   { pos:[-3.6,2.6,-23.5], target:[-8,0.8,-27], fov:44, orbit:0.12, tagDist:12 },
    isleW:  { world:'isle', pos:[17,13,-25], target:[0,1.5,-2], fov:44, orbit:0.12, isle:true },
    isleFar:{ world:'isle', pos:[3,1.6,-26], target:[0,1.6,0], fov:38, dolly:0.12, isle:true },
    isleBeach:{ world:'isle', pos:[1.5,3.4,-16], target:[-1.5,1.2,-8], fov:44, orbit:0.14, isle:true },
    tower:  { world:'isle', pos:[9,6,-14], target:[1,3.5,-3], fov:46, orbit:0.16, isle:true },
    towerTop:{ world:'isle', pos:[5,9.5,-9], target:[1,6.8,-3], fov:42, dolly:0.1, isle:true },
    villa:  { world:'isle', pos:[-0.5,4.5,-12.5], target:[-4.6,1.0,-5.4], fov:44, orbit:0.14, isle:true },
  });
  return w;
};
// もう一つの島（小さな森の島・真ん中に古い灯台）
EP.worlds = { isle: () => {
  const w = Island3D.dayOneWorld({ hero:false, trees:28, seed:23 }), S = w.S, h=(x,z)=>Math.max(0,w.hAt(x,z));
  const T=[1,-3], ty=h(T[0],T[1]);
  S.cyl(T[0],ty-0.2,T[1],1.2,0.6,10,'#9A9A92');
  for(let k=0;k<6;k++) S.cyl(T[0],ty+0.4+k*0.9,T[1],0.85-k*0.06,0.9,10,k%2?'#C0392B':'#F4F1E8');
  const top=ty+0.4+6*0.9; S.cyl(T[0],top,T[1],0.8,0.12,10,'#5A5A55');
  S.kind=3; S.ico(T[0],top+0.55,T[1],0.38,'#7FD6FF',1); S.kind=0;
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2; S.box(T[0]+Math.cos(a)*0.62,top+0.12,T[1]+Math.sin(a)*0.62,0.08,0.9,0.08,'#5A5A55');}
  S.cone(T[0],top+1.05,T[1],0.75,0.6,10,'#5A5A55');
  for(const [dx,dz] of [[-0.3,-0.2],[0.05,0.15],[0.35,-0.1]]) S.box(T[0]+dx,top+0.13,T[1]+dz-0.25,0.12,0.02,0.2,'#3B2A1E');
  S.box(T[0],ty+0.3,T[1]-0.86,0.5,0.9,0.08,'#6B4423');
  // wolf.ryu.127さんの別荘の土台と看板
  const V=[-4.6,-5.4], vy=h(V[0],V[1]);
  S.tris = S.tris.filter(t=>{ if(t[5]||t[4]===4) return true; const cx=(t[0][0]+t[1][0]+t[2][0])/3, cz=(t[0][2]+t[1][2]+t[2][2])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3; return !(Math.hypot(cx-V[0],cz-V[1])<2.4 && cy>vy+0.3); });
  S.box(V[0],vy,V[1],2.6,0.3,2.2,'#B8B2A6');
  for(const [a,b] of [[-1.1,-0.9],[1.1,-0.9],[-1.1,0.9],[1.1,0.9]]) S.box(V[0]+a,vy+0.3,V[1]+b,0.16,1.2,0.16,'#8A5428');
  S.box(V[0]+1.7,vy,V[1]-1.3,0.1,0.9,0.1,'#6B4423'); S.box(V[0]+1.7,vy+0.7,V[1]-1.34,0.9,0.45,0.06,'#E9C27A');
  // 歩いて測った地図の杭（ゆぅちゃんねるさん）
  for(let k=0;k<6;k++){const x=-3.0+k*0.9, z=-8.0+Math.sin(k)*0.4; S.box(x,h(x,z),z,0.08,0.5,0.08,'#C0392B');}
  return w;
} };
EP.isleChars = [
  { look: Island3D.HERO_LOOK, pos:[-2.0,null,-8.3], yaw:Math.PI*0.95, act:'cheer' },
  { look: LK('yt:天宮鈴お姉様'), pos:[-0.8,null,-8.0], yaw:Math.PI*1.1, act:'wave', name:'天宮鈴お姉様' },
  { look: LK('yt:kou_1123'), pos:[0.4,null,-7.6], yaw:Math.PI*1.2, act:'cheer', name:'kou_1123' },
  { look: LK('yt:ゆぅちゃんねる-e7y'), pos:[-3.0,null,-8.0], yaw:Math.PI*0.5, act:'walk', path:[[-3.0,-8.1],[1.5,-7.5]], speed:0.6, name:'ゆぅちゃんねる' },
  { look: LK('ig:wolf.ryu.127'), pos:[-2.4,null,-4.4], yaw:Math.PI*0.8, act:'work', name:'wolf.ryu.127' },
];
window.CS_ISLE_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__isle) return; ST.__isle = true; const R = ST.R;
  const n = R.chars.length; EP.isleChars.forEach(c => R.addCharacter(c)); const isle = R.chars.splice(n);
  const orig = ST.frame.bind(ST);
  ST.frame = (cam, p, t) => { if (!cam || !cam.isle) return orig(cam, p, t); const keep = R.chars, use = R.use; R.chars = isle; R.use = (k) => { use(k); R.cur = 'main'; }; try { return orig(cam, p, t); } finally { R.chars = keep; R.use = use; } };
};
const L = (shot, sub, mode, vo) => [shot, sub, mode || null, vo];
EP.lines = [["isleW", "海の向こうに／新しい島を／見つけた！", null, "チャンネル登録が1人増えると、島民も1人増える島。ついに、海の向こうに新しい島を見つけた！"], ["ship", "前回は8票中4票で／A「もう一つの島を／さがす」！", null, "前回のお題は、8票中4票で、エー、もう一つの島をさがす！"], ["streetW", "Aに入れてくれた／天宮鈴お姉様さん、／りきやさん", null, "エーに入れてくれた、天宮鈴お姉様さん、りきやさん"], ["street", "wolf.ryu.127さん、／kou_1123さんも／ありがとう！", null, "ウルフさん、こうさんも、ありがとう！"], ["raft", "そして今日も／新しい島民が／流れ着いた", null, "そして今日も、新しい島民が流れ着いた。"], ["raft", "tubaki1223さん、／ダークずしさん、／ようこそ！", null, "つばきさん、ダークずしさん、ようこそ！"], ["shipC", "大工のりきやさんが／探検の船を／作ってくれた", null, "大工のりきやさんが、探検の船を作ってくれた。"], ["ship", "オレンジの旗を立てて…／出発！", null, "オレンジの旗を立てて、出発！"], ["sea", "乗ったのは／探検家の3人と／主人公", null, "乗ったのは、探検家の3人と、主人公。"], ["sea", "でも…海の上で／何かが光った…", null, "でも、海の上で、何かがぴかっと光った。"], ["isleFar", "光の先に／島の影が！", null, "光の先に、島の影が見えた！"], ["isleBeach", "天宮鈴お姉様さん、／kou_1123さんが／上陸！", null, "天宮鈴お姉様さん、こうさんが、上陸！"], ["isleBeach", "ゆぅちゃんねるさんは／歩いて測って／地図にした", null, "ゆうちゃんねるさんは、島を歩いて測って、地図にした。"], ["tower", "島の真ん中に／古い灯台が…！", null, "島の真ん中に、古い灯台が立っていた！"], ["towerTop", "光っていたのは／はじまり島と同じ／青い石だ", null, "光っていたのは、はじまり島と同じ、青く光る石だ。"], ["villa", "wolf.ryu.127さんの／アイデアで／別荘の土台も！", null, "ウルフさんのアイデアで、別荘の土台もつくった！"], ["school", "はじまり島では／kou_1123さんの／アイデアで学校！", null, "はじまり島では、こうさんのアイデアで、学校ができた！"], ["schoolC", "黒板と鐘がある／青空教室だよ", null, "黒板と鐘がある、青空教室だよ。"], ["pier", "漁師のsonoさんは／食べ物を1つ", null, "漁師のそのさんは、食べ物を1つ。"], ["ship", "探検家3人は／新しい場所を／3つ見つけた", null, "探検家の3人は、新しい場所を3つ見つけた。"], ["towerTop", "でも…灯台の上に／小さな足あとが…", null, "でも、灯台のいちばん上に、小さな足あとが残っていた。"], ["top", "次のお題／A・B・C／どれにする？", "all", "次のお題。エー、ビー、シー、どれにする？"], ["tower", "A 灯台を／のぼってみる", "A", "エー、灯台をのぼって、足あとをしらべる。"], ["pen", "B 牧場を広げて／牛・ぶた・にわとり", "B", "ビー、牧場を広げて、動物をふやす。オレオさんのアイデア。"], ["fish", "C 水槽を大きな／水族館にする", "C", "シー、水槽を、水族館にする。そのさんのアイデア。"], ["wide", "コメントで教えて！／1文字でOK", "all", "コメントで、1文字で教えてね。しごと、木こり、のように、しごとも選べるよ。"], ["isleW", "次は登録者200人で／「市場がひらく」！", "hud", "ユーチューブの登録者があと43人で、市場がひらく！"], ["isleFar", "灯台の足あとは／だれのもの…？", null, "灯台の足あとは、いったい、だれのもの？"]];
window.EP = EP;
})();
