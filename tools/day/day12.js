// 12日目（2026-12-05）：A「浜辺に屋台通りをつくる」に決定（10票中8票）。chun0327さんのイカ焼き、a.san.0523さんの焼きそば。登録者150人で「花火大会」（oreoooooooo2026さん）
// 読みこみ順：day10.js → day11.js → day12.js（window.EP を順に上書き）。prepare のあと CS_NIGHT_WRAP() で夜の場面（cam.night）に花火を重ねる。
(function(){
const P11 = window.EP;
const EP = {
  day: 12, tag: '花火大会', island: 'はじまり島', subs: 225, evCount: 151, nextEvent: 200, nextEventName: '市場がひらく', evPrev: 150,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day12.mp4', heroAct: 'cheer',
  residents: [{"id": "ig:ren050554", "name": "ren_05"}, {"id": "ig:ik_0415", "name": "ik_0415"}, {"id": "ig:horse.6315152", "name": "horse.6315152"}, {"id": "ig:yy368313", "name": "yy368313"}, {"id": "ig:m_q1e.5", "name": "M."}, {"id": "ig:aist.ory751", "name": "aist.ory751"}, {"id": "yt:ビッパ色違い", "name": "ビッパ色違い"}, {"id": "ig:mizuki_tennis12", "name": "mizuki_tennis12"}, {"id": "yt:いと-f7v", "name": "いと"}, {"id": "ig:go20141224", "name": "go"}, {"id": "ig:kizuna._.potato", "name": "kizuna._.potato"}, {"id": "ig:sasukeeeeeee412", "name": "さすけ"}, {"id": "ig:tyhw__z09", "name": "Hayato"}, {"id": "yt:しゅんと-u5o", "name": "しゅんと"}, {"id": "yt:ゆきまろ-f9x", "name": "ゆきまろ"}, {"id": "yt:カフェオレ-b7z", "name": "カフェオレ"}, {"id": "yt:おにぎり-o6z", "name": "おにぎり"}, {"id": "ig:rin_rin2423", "name": "rin_rin2423"}, {"id": "ig:chun0327", "name": "chun0327"}, {"id": "ig:toma.k09", "name": "toma.k09"}, {"id": "ig:jennfer_3112", "name": "jennfer_3112"}, {"id": "ig:sz_nattouraionn", "name": "sz_nattouraionn"}, {"id": "ig:nn1k2n", "name": "nn1k2n"}, {"id": "ig:kure_0122", "name": "kure_0122"}, {"id": "ig:hamduck.gwa98", "name": "hamduck.gwa98"}, {"id": "ig:yuton_7359", "name": "yuton_7359"}, {"id": "ig:moka.fk0615", "name": "moka.fk0615"}, {"id": "ig:ry0t0_nk", "name": "ry0t0_nk"}, {"id": "ig:katorui1120", "name": "katorui1120"}, {"id": "ig:hamu_2152", "name": "hamu_2152"}, {"id": "ig:_koto1462", "name": "_koto1462"}, {"id": "ig:arata11_tr", "name": "arata11_tr"}, {"id": "ig:shunnnn5442", "name": "shunnnn5442"}, {"id": "ig:ha1u_u16", "name": "ha1u_u16"}, {"id": "ig:rui2121212121", "name": "rui2121212121"}, {"id": "ig:otouhu04", "name": "otouhu04"}, {"id": "ig:a.san.0523", "name": "a.san.0523"}, {"id": "ig:azu68512", "name": "azu68512"}, {"id": "yt:りきや-e6x", "name": "りきや"}, {"id": "yt:rururu3538", "name": "rururu3538"}, {"id": "yt:きゃめんライダー", "name": "きゃめんライダー"}, {"id": "yt:zhuyun-in3gn", "name": "zhuyun"}, {"id": "yt:afrika-like", "name": "Afrika-like"}, {"id": "yt:さかみ-t7o", "name": "さかみ"}, {"id": "ig:tstar348a", "name": "tstar348a"}, {"id": "yt:やませい-x2p", "name": "やませい"}, {"id": "yt:茂山雅", "name": "茂山雅"}, {"id": "yt:wan_kasu", "name": "wan_kasu"}, {"id": "yt:やおねこ", "name": "やおねこ"}, {"id": "ig:t9m_xar", "name": "t9m_xar"}, {"id": "yt:放火魔", "name": ""}, {"id": "yt:寿司0608-q5s", "name": "寿司"}, {"id": "yt:tigerten-e7b", "name": "TigerTen"}, {"id": "yt:かぐやかわいい", "name": "かぐやかわいい"}, {"id": "yt:復活の大将", "name": "復活の大将"}, {"id": "yt:だんご1515", "name": "だんご1515"}, {"id": "ig:sayaka94233", "name": "sayaka94233"}, {"id": "ig:wolf.ryu.127", "name": "wolf.ryu.127"}, {"id": "ig:aisiteru_matane", "name": "aisiteru_matane"}, {"id": "yt:天宮鈴お姉様", "name": "天宮鈴お姉様"}, {"id": "yt:tomo-m1w6d", "name": "tomo"}, {"id": "yt:久保田咲桜", "name": ""}, {"id": "yt:ここお-paok", "name": "ここお"}, {"id": "yt:麗奈-i9o", "name": "麗奈"}, {"id": "yt:まーまー-z1e", "name": "まーまー"}, {"id": "yt:タコタコス-e9n", "name": "タコタコス"}, {"id": "yt:パルマボール", "name": "パルマボール"}, {"id": "yt:namayat-z4v", "name": "NAMAYAT-z4v"}, {"id": "yt:やりますねぇあーん", "name": ""}, {"id": "ig:oreoooooooo2026", "name": "oreoooooooo2026"}, {"id": "ig:akira250806", "name": "akira250806"}, {"id": "yt:coladevil", "name": "colaDevil"}, {"id": "yt:amko32rb26", "name": "AMKO32rb26"}, {"id": "yt:オーストリア好き", "name": "オーストリア好き"}, {"id": "yt:sono-zr2dy", "name": "sono"}, {"id": "yt:bird929-くうちゃん", "name": "くうちゃん"}, {"id": "yt:ゆぅちゃんねる-e7y", "name": "ゆぅちゃんねる"}, {"id": "yt:旭米を信じし者-h8m", "name": "旭米を信じし者"}, {"id": "yt:いろはす-i7i", "name": "いろはす"}, {"id": "yt:ena-l2k", "name": "ENA"}],
  choices: [['A','🚤','もう一つの島'],['B','🐮','牧場を広げる'],['C','🗺️','島の地図']],
  cams: {}, actors: [], fires: []
};
EP.buildWorld = (opt) => {
  EP.actors.length = 0;
  const w = P11.buildWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  // 屋台通り：浜辺の東、石碑と新しい土地のあいだの板の通り
  const Z=-21.4, X0=5.2, X1=12.6, by=0.32;
  for(let k=0;k<=(X1-X0)/0.5;k++) S.box(X0+k*0.5,by-0.12,Z-0.4,0.48,0.14,2.6,k%2?'#B98249':'#A8723D');
  for(let x=X0+0.3;x<X1;x+=1.8) for(const dz of [-1.5,0.7]) S.box(x,-1.0,Z-0.4+dz,0.18,1.3,0.18,'#6B4423');
  const stalls=[[6.0,'#E2453C','#FFFFFF'],[7.9,'#F2B134','#FFFFFF'],[9.8,'#3B8ED0','#FFFFFF'],[11.7,'#D85FA8','#FFFFFF']];
  for(const [x,c1,c2] of stalls){
    S.box(x,by,Z,1.6,0.75,0.7,'#9C6B3C'); S.box(x,by+0.75,Z,1.7,0.06,0.8,'#7A4E2A');
    for(const [dx,dz] of [[-0.75,-0.35],[0.75,-0.35],[-0.75,0.45],[0.75,0.45]]) S.box(x+dx,by,Z+dz,0.08,1.75,0.08,'#6B4423');
    for(let k=0;k<5;k++) S.box(x-0.72+k*0.36,by+1.75,Z+0.05,0.36,0.1,1.25,k%2?c2:c1);
    S.box(x,by+1.5,Z-0.6,1.5,0.32,0.05,c1);
  }
  // イカ焼き（chun0327さん）：鉄板とイカ
  { const x=6.0; S.box(x,by+0.81,Z,1.2,0.05,0.55,'#444444'); for(const dx of [-0.35,0,0.35]){ S.box(x+dx,by+0.88,Z,0.18,0.06,0.42,'#E8B07A'); S.box(x+dx,by+0.88,Z-0.25,0.03,0.04,0.2,'#C98B4E'); } S.kind=3; S.box(x,by+0.9,Z+0.1,1.1,0.02,0.4,'#FF7A1A'); S.kind=0; }
  // 焼きそば（a.san.0523さん）：鉄板と麺・野菜
  { const x=7.9; S.box(x,by+0.81,Z,1.2,0.05,0.55,'#444444'); S.box(x,by+0.87,Z,0.8,0.06,0.35,'#C98B3A'); for(const [dx,c] of [[-0.25,'#4FAE43'],[0.05,'#FF8A3D'],[0.3,'#4FAE43']]) S.box(x+dx,by+0.92,Z+0.05,0.1,0.04,0.1,c); }
  // チョコバナナ（wolf.ryu.127さんが売り子）
  { const x=9.8; S.box(x,by+0.8,Z,1.0,0.12,0.4,'#C98B4E'); for(let k=0;k<6;k++){ S.box(x-0.4+k*0.16,by+0.9,Z,0.03,0.25,0.03,'#F4EBD8'); S.box(x-0.4+k*0.16,by+1.15,Z,0.09,0.3,0.09,'#5A2E1A'); S.box(x-0.4+k*0.16,by+1.3,Z,0.1,0.04,0.1,['#FF6B8A','#FFD23F','#7FD6FF'][k%3]); } }
  // りんご飴・フルーツ飴（yy368313さん・かぐやかわいいさんの案）
  { const x=11.7; S.box(x,by+0.8,Z,1.0,0.12,0.4,'#C98B4E'); for(let k=0;k<6;k++){ S.box(x-0.4+k*0.16,by+0.9,Z,0.03,0.3,0.03,'#F4EBD8'); S.ico(x-0.4+k*0.16,by+1.25,Z,0.09,k%2?'#E2453C':'#FF8AB0',2); } }
  // ちょうちんの線
  S.kind=3; for(let k=0;k<14;k++){ const x=X0+0.3+k*0.55; S.box(x,by+2.15-Math.sin((k%4)/4*Math.PI)*0.12,Z-0.75,0.2,0.26,0.2,['#FF5E5E','#FFD23F','#FF9A3D','#FF6B8A'][k%4]); } S.kind=0;
  for(const x of [X0+0.2,X1-0.2]) S.box(x,by,Z-0.75,0.1,2.3,0.1,'#6B4423');
  // 屋台の島民（その場所で働くすがた）
  const A=(id,name,x,z,yaw,act)=>EP.actors.push({ look: Island3D.lookFor(id, new Set()), pos:[x,null,z], yaw, act, name });
  A('ig:chun0327','chun0327',6.0,Z+0.75,Math.PI,'work');
  A('ig:a.san.0523','a.san.0523',7.9,Z+0.75,Math.PI,'work');
  A('ig:wolf.ryu.127','wolf.ryu.127',9.8,Z+0.75,Math.PI,'wave');
  A('yt:かぐやかわいい','かぐやかわいい',11.7,Z+0.75,Math.PI,'wave');
  const F=[-1.4,-23.4]; A('ig:oreoooooooo2026','oreoooooooo2026',F[0]-1.0,F[1]+0.2,1.2,'work');
  const T=(x,z,d=0.9)=>[x,h(x,z)+d,z];
  Object.assign(EP.cams, P11.cams, {
    street:  { pos:[8.8,2.5,-27.2], target:[8.8,1.0,Z], fov:46, orbit:0.12 },
    streetW: { pos:[2.5,6.5,-31], target:[8.5,0.8,-20.5], fov:48, orbit:0.1 },
    ika:     { pos:[5.4,1.9,-24.4], target:[6.0,1.1,Z], fov:40, dolly:0.1, tagDist:10, orbit:0.15 },
    yaki:    { pos:[8.5,1.9,-24.4], target:[7.9,1.1,Z], fov:40, dolly:0.1, tagDist:10, orbit:0.15 },
    sweets:  { pos:[10.7,2.0,-24.8], target:[10.7,1.1,Z], fov:44, dolly:0.08, tagDist:10 },
    fireN:   Object.assign({}, P11.cams.fire, { night:true }),
    fwSky:   { pos:[8.5,2.6,-22.5], target:[4,9,-42], fov:62, orbit:0.05, noTags:true, night:true },
    fwStreet:{ pos:[8.8,3.2,-30.5], target:[8.8,3.6,-19], fov:56, night:true, noTags:true },
    fwWide:  { pos:[-6,14,-44], target:[4,5,-18], fov:52, orbit:0.08, noTags:true, night:true },
  });
  return w;
};
// 夜の場面：暗くして花火を重ねる
window.CS_NIGHT_WRAP = () => {
  const ST = CS.STAGE; if (!ST || ST.__night) return; const orig = ST.frame.bind(ST); ST.__night = true;
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d');
  const R = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const COL = ['#FF5E7E','#FFD23F','#7FD6FF','#9CFF7A','#FF9A3D','#D98CFF','#FFFFFF'];
  ST.frame = (cam, p, t) => {
    const src = orig(cam, p, t); if (!cam || !cam.night) return src;
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(src, 0, 0);
    c.fillStyle = 'rgba(10,16,52,0.62)'; c.fillRect(0, 0, 1080, 1920);
    c.globalCompositeOperation = 'lighter';
    const P = 0.55, L = 1.7, n0 = Math.floor((t - L) / P);
    for (let n = n0; n <= Math.floor(t / P); n++) {
      const age = t - n * P; if (age < 0 || age > L) continue;
      const x = 120 + R(n) * 700, y = 330 + R(n + 9) * 520, col = COL[Math.floor(R(n + 3) * COL.length)], col2 = COL[Math.floor(R(n + 5) * COL.length)];
      const e = 1 - Math.pow(1 - Math.min(1, age / 0.9), 3), rad = (150 + R(n + 7) * 170) * e, a = Math.max(0, 1 - age / L);
      if (age < 0.12) { c.globalAlpha = 0.25 * (1 - age / 0.12); c.fillStyle = '#FFF4D6'; c.fillRect(0, 0, 1080, 1920); }
      const N = 34;
      for (let k = 0; k < N; k++) {
        const ang = k / N * Math.PI * 2 + R(n + 11), drop = age * age * 60;
        const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad + drop;
        c.globalAlpha = a; c.strokeStyle = k % 2 ? col : col2; c.lineWidth = 5;
        c.beginPath(); c.moveTo(x + Math.cos(ang) * rad * 0.72, y + Math.sin(ang) * rad * 0.72 + drop * 0.7); c.lineTo(px, py); c.stroke();
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(px, py, 4.5, 0, 7); c.fill();
      }
      c.globalAlpha = a * 0.5; const g = c.createRadialGradient(x, y, 0, x, y, rad * 0.6); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rad * 0.6, 0, 7); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    return cv;
  };
};
const L = (shot, sub, mode, vo) => [shot, sub, mode || null, vo];
EP.lines = [
  L('fwStreet','登録者150人！／今夜は花火大会！',null,'チャンネル登録が1人増えると、島民も1人増える島。ついに登録者150人！今夜は花火大会だ！'),
  L('top','でもその前に…／前回のお題は',null,'でもその前に。前回のお題は'),
  L('streetW','10票中8票で／A「浜辺に／屋台通りをつくる」',null,'10票中、8票で、エー、浜辺に屋台通りをつくる！'),
  L('street','Aに入れてくれた／chun0327さん、／ここおさん',null,'エーに入れてくれた、チュンさん、ここおさん'),
  L('street','天宮鈴お姉様さん、／yy368313さんも／ありがとう！',null,'天宮鈴お姉様さん、ワイワイさんも、ありがとう！'),
  L('beach','そして今日も／新しい島民が／流れ着いた',null,'そして今日も、新しい島民が流れ着いた。'),
  L('beach','ゆぅちゃんねるさん、／旭米を信じし者さん',null,'ゆうちゃんねるさん、あさひまいを信じし者さん'),
  L('beach','いろはすさん、／ENAさんも／仲間入り！',null,'いろはすさん、エナさんも、仲間入り！'),
  L('rooms','大工の／かぐやかわいいさんが／屋台を組み立てて…',null,'大工のかぐやかわいいさんが、屋台を組み立てて'),
  L('streetW','浜辺に屋台が／4つならんだ！',null,'浜辺に、屋台が4つならんだ！'),
  L('ika','chun0327さんの／アイデアで／イカ焼き屋さん',null,'チュンさんのアイデアで、イカ焼き屋さん。'),
  L('ika','桟橋で釣ったイカを／その場で焼くよ',null,'桟橋で釣ったイカを、その場で焼くよ。'),
  L('yaki','a.san.0523さんの／畑の野菜で／焼きそば屋さん',null,'エーさんの畑の野菜で、焼きそば屋さん。'),
  L('sweets','チョコバナナと／りんご飴の屋台も',null,'チョコバナナと、りんご飴の屋台も。'),
  L('sweets','売り子は／wolf.ryu.127さん',null,'売り子は、ウルフさん！'),
  L('desert','探検家の5人は／島をまわって／新しい場所を5つ',null,'探検家の5人は島をまわって、新しい場所を5つ見つけた。'),
  L('fish','漁師と大工も／しっかり働いた',null,'漁師と大工も、しっかり働いた。'),
  L('street','でも…日がしずむと／浜辺がざわざわ…',null,'でも、日がしずむと、浜辺がざわざわしはじめた。'),
  L('fireN','oreooooooo／2026さんが／筒に火をつけた！',null,'オレオさんが、花火の筒に火をつけた！'),
  L('fwSky','登録者150人の／「花火大会」！','hud','ユーチューブの登録者150人で、花火大会！'),
  L('fwSky','ドーン！／夜空に大きな花',null,'ドーン！夜空に、大きな花がさいた。'),
  L('fwStreet','屋台通りから／みんなで見上げた',null,'屋台通りから、みんなで見上げた。'),
  L('fwWide','見てくれたみんなで／上げた花火だよ',null,'見てくれたみんなで上げた、花火だよ。'),
  L('top','さて、次は／どうする？',null,'さて、次はどうする？'),
  L('top','次のお題／A・B・C／どれにする？','all','次のお題。エー、ビー、シー、どれにする？'),
  L('wide','A 海の向こうの／もう一つの島へ','A','エー、海の向こうの、もう一つの島をさがしに行く。天宮鈴お姉様さんのアイデア。'),
  L('pen','B 牧場を広げて／牛・ぶた・にわとり','B','ビー、牧場を広げて、牛やぶた、にわとりを育てる。オレオさんのアイデア。'),
  L('top','C 島の新しい／地図をつくる','C','シー、島の新しい地図をつくる。ここおさんのアイデア。'),
  L('wide','コメントで教えて！／1文字でOK','all','コメントで教えて。1文字でオッケー。しごとは、しごと、木こり、みたいに書いてね。'),
  L('fwWide','次は登録者200人で／「市場がひらく」！','hud','ユーチューブの登録者があと49人で、市場がひらく！'),
  L('fwStreet','はじまり島の夜は／まだ終わらない',null,'はじまり島の夜は、まだ終わらない。'),
];
window.EP = EP;
})();
