// 10日目（2026-12-03）：島の名前「はじまり島」に決定・しごと別の作業部屋（復活の大将さん案）・花火師の準備（oreoooooooo2026さん）
function day2Built(S,w){const I=Island3D,h=(x,z)=>Math.max(0,w.hAt(x,z));const PX=-8,Z0=-22.8,Z1=-28.2,len=Z0-Z1;
for(let k=0;k<=len/0.55;k++){S.box(PX,0.9,Z0-k*0.55,1.6,0.14,0.5,k%2?'#B98249':'#A8723D')}
for(let k=0;k<=4;k++){for(const dx of[-0.72,0.72])S.box(PX+dx,-1.2,Z0-k*len/4,0.2,2.3,0.2,'#6B4423')}
S.cyl(PX-0.45,1.04,Z1+0.9,0.22,0.32,8,'#8B5A2B');S.box(PX-0.1,1.04,Z1+1.3,0.45,0.12,0.16,'#A7C4D6');
const T=[-5.6,-20.6],ty=h(T[0],T[1]);S.box(T[0],ty,T[1],2,0.35,1.1,'#7A4E2A');S.box(T[0],ty+0.35,T[1],1.9,0.95,1,'#5EC8E8');S.box(T[0],ty+1.28,T[1],2,0.06,1.1,'#CFEFF8');
for(const[dx,dy,c]of[[-0.5,0.75,'#FF8A3D'],[0.2,0.95,'#FFD23F'],[0.55,0.6,'#FF5E7E']])S.box(T[0]+dx,ty+dy,T[1]-0.52,0.3,0.16,0.04,c);
const RK=[-0.6,-20.2],ry=h(RK[0],RK[1]);for(const dx of[-1,1])S.box(RK[0]+dx,ry,RK[1],0.12,1.5,0.12,'#6B4423');S.box(RK[0],ry+1.45,RK[1],2.2,0.08,0.08,'#7A4E2A');for(let k=0;k<5;k++)S.box(RK[0]-0.8+k*0.4,ry+0.95,RK[1],0.14,0.45,0.06,'#A7C4D6');
const F=[-6.8,-15.2],fy=h(F[0],F[1]);for(let k=0;k<4;k++){S.box(F[0]+k*0.75-1.1,fy-0.02,F[1],0.55,0.14,2.6,'#7A5232');for(let j=0;j<4;j++)S.box(F[0]+k*0.75-1.1,fy+0.12,F[1]-0.9+j*0.6,0.18,0.18,0.18,'#6CCB4A')}
const SH=[-11,-18.5],sy=h(SH[0],SH[1]);for(const[dx,dz]of[[-1,-0.8],[1,-0.8],[-1,0.8],[1,0.8]])S.box(SH[0]+dx,sy,SH[1]+dz,0.16,1.9,0.16,'#8B5A2B');S.box(SH[0],sy+1.85,SH[1]-0.8,2.2,0.14,0.16,'#7A4E2A');S.box(SH[0],sy+1.85,SH[1]+0.8,2.2,0.14,0.16,'#7A4E2A');
const WD=[-9.5,-2],wy=h(WD[0],WD[1]);for(let r=0;r<3;r++)for(let k=0;k<4-r;k++)S.box(WD[0]-0.6+k*0.38+r*0.19,wy+r*0.32,WD[1]-0.7,0.32,0.32,1.5,'#9C6B3C');
for(const[cx,cz]of[[-2.2,-23],[-2,-22.2],[-2.6,-23.5],[-1.6,-22.8]]){const cy=h(cx,cz);S.box(cx,cy+0.08,cz,0.32,0.26,0.38,'#FFD93B');S.box(cx,cy+0.3,cz-0.12,0.24,0.22,0.22,'#FFE45C');S.box(cx,cy+0.35,cz-0.26,0.08,0.06,0.08,'#FF8A1A')}}

function day3Built(S,w){const h=(x,z)=>Math.max(0,w.hAt(x,z));const H=[-11,-18.5],y=h(H[0],H[1]);
S.box(H[0],y-0.05,H[1],2.4,0.12,2.0,'#9C6B3C');
S.box(H[0],y,H[1]+0.8,2.1,1.85,0.1,'#C08A52');for(const dx of[-1,1])S.box(H[0]+dx,y,H[1],0.1,1.85,1.6,'#B57F48');
S.box(H[0]-0.68,y,H[1]-0.8,0.72,1.85,0.1,'#C08A52');S.box(H[0]+0.68,y,H[1]-0.8,0.72,1.85,0.1,'#C08A52');S.box(H[0],y+1.35,H[1]-0.8,0.66,0.5,0.1,'#C08A52');
S.box(H[0],y,H[1]-0.78,0.6,1.35,0.04,'#5A3A22');S.box(H[0]+0.62,y+0.9,H[1]-0.86,0.3,0.3,0.04,'#BFE6F5');
for(let k=0;k<6;k++)S.box(H[0],y+1.95+k*0.16,H[1],2.7,0.16,Math.max(0.2,2.3-k*0.42),k%2?'#B5562F':'#C4643A');
const C=[H[0]+1.7,H[1]-0.4],cy=h(C[0],C[1]);
for(const[dx,dz]of[[0,0],[0.7,0.05],[0.35,0.65]]){S.box(C[0]+dx,cy,C[1]+dz,0.6,0.5,0.6,'#A8723D');S.box(C[0]+dx,cy+0.5,C[1]+dz,0.62,0.05,0.62,'#7A4E2A')}
S.box(C[0],cy+0.55,C[1],0.4,0.12,0.16,'#A7C4D6');S.box(C[0]+0.7,cy+0.55,C[1]+0.05,0.16,0.16,0.16,'#6CCB4A');S.box(C[0]+0.85,cy+0.55,C[1]+0.1,0.16,0.16,0.16,'#FF8A3D');
for(const dz of[-0.6,0.7]){S.cyl(H[0]-1.6,h(H[0]-1.6,H[1]+dz),H[1]+dz,0.28,0.6,8,'#8B5A2B')}
const RF=[4.6,-25.6];for(let k=0;k<6;k++)S.box(RF[0]-1+k*0.4,-0.05,RF[1],0.36,0.28,2.2,k%2?'#9C6B3C':'#8B5A2B');S.box(RF[0],0.2,RF[1]+0.4,0.1,1.6,0.1,'#6B4423');S.box(RF[0]+0.35,0.95,RF[1]+0.4,0.6,0.7,0.04,'#F4EBD8');
S.box(2.8,h(2.8,-23),-23,0.5,0.35,0.4,'#7A4E2A');}
function day4Clear(S){const AR=[[-11,4,4.4],[3,-12,5.4],[0.5,-17.5,3.6]];S.tris=S.tris.filter(t=>{if(t[5]||t[4]===4)return true;const cx=(t[0][0]+t[1][0]+t[2][0])/3,cz=(t[0][2]+t[1][2]+t[2][2])/3;return !AR.some(a=>Math.hypot(cx-a[0],cz-a[1])<a[2])})}
function day4Built(S,w){const h=(x,z)=>Math.max(0,w.hAt(x,z));
const RU=[-11,4];
const ry=h(RU[0],RU[1])-0.3;S.box(RU[0],ry,RU[1]+0.6,5.6,0.45,4.2,'#9A968C');S.box(RU[0],ry+0.45,RU[1]+1.1,4.8,0.3,3,'#A9A59A');
for(const[dx,dz,ht]of[[-2.2,-0.9,2.6],[-2.2,1.2,1.4],[2.2,-0.9,2.2],[2.2,1.2,0.9],[-1.1,-1.5,0.6]]){S.box(RU[0]+dx,ry+0.4,RU[1]+dz,0.55,ht,0.55,'#B8B3A6');S.box(RU[0]+dx,ry+0.4+ht,RU[1]+dz,0.7,0.14,0.7,'#8E8A80');S.box(RU[0]+dx+0.05,ry+0.4,RU[1]+dz-0.29,0.4,ht*0.5,0.04,'#5E8C3A')}
const DZ=RU[1]+2.4;S.box(RU[0]-1.1,ry+0.7,DZ,0.6,2.4,0.7,'#A39E92');S.box(RU[0]+1.1,ry+0.7,DZ,0.6,2.4,0.7,'#A39E92');S.box(RU[0],ry+3.1,DZ,2.9,0.6,0.8,'#B8B3A6');
S.box(RU[0],ry+0.7,DZ+0.05,1.6,2.4,0.3,'#5C5850');S.box(RU[0],ry+1.6,DZ-0.12,0.6,0.6,0.04,'#7FD6FF');
for(let k=0;k<3;k++)S.box(RU[0],ry+0.1+k*0.2,RU[1]-1.6-k*0.0+k*-0.35,2.4,0.2,0.4,'#A9A59A');
for(const[dx,dz]of[[1.4,-0.2],[-0.6,0.4]])S.box(RU[0]+dx,ry+0.45,RU[1]+dz,0.9,0.25,0.5,'#8E8A80',0.6);
S.kind=3;for(const[dx,dz,s]of[[-3.2,0.2,1],[-3,1.2,0.8],[-3.5,-1.2,0.9],[3.1,1.8,0.8],[2.9,0.4,1.1],[-1.8,3.2,0.7]]){const x=RU[0]+dx,z=RU[1]+dz,y=h(x,z);S.cyl(x,y,z,0.06*s,0.3*s,5,'#D8FFF6');S.cone(x,y+0.26*s,z,0.26*s,0.2*s,7,'#5FF2E0')}
for(const[dx,dy,dz,s]of[[2.25,1.2,-1.2,0.28],[2.4,0.9,-1.0,0.2],[-2.45,1.6,-1.2,0.24]])S.ico(RU[0]+dx,ry+dy,RU[1]+dz,s,'#8F7CFF',3);S.kind=0;
const F=[3,-12],fy=2.47,L=8,W=5;S.box(F[0],fy-0.6,F[1],L+0.6,0.62,W+0.6,'#6B8F3E');S.box(F[0],fy,F[1],L,0.04,W,'#55B848');
for(let k=0;k<8;k++)S.box(F[0]-L/2+L/16+k*L/8,fy+0.01,F[1],L/8,0.035,W,k%2?'#4FAE43':'#5CC24E');
const ln=(x,z,sx,sz)=>S.box(x,fy+0.05,z,sx,0.02,sz,'#FFFFFF');ln(F[0],F[1]-W/2+0.06,L,0.1);ln(F[0],F[1]+W/2-0.06,L,0.1);ln(F[0]-L/2+0.06,F[1],0.1,W);ln(F[0]+L/2-0.06,F[1],0.1,W);ln(F[0],F[1],0.1,W);
for(let a=0;a<16;a++){const x0=F[0]+Math.cos(a/16*6.283)*0.9,z0=F[1]+Math.sin(a/16*6.283)*0.9;S.box(x0,fy+0.05,z0,0.18,0.02,0.18,'#FFFFFF')}
for(const sg of[-1,1]){const gx=F[0]+sg*(L/2-0.1);for(const dz of[-0.8,0.8])S.box(gx,fy,F[1]+dz,0.1,0.9,0.1,'#F4F4F4');S.box(gx,fy+0.88,F[1],0.1,0.1,1.7,'#F4F4F4');S.box(gx+sg*0.35,fy,F[1],0.04,0.85,1.6,'#DDE6EA');S.box(gx+sg*0.18,fy+0.84,F[1],0.4,0.03,1.6,'#DDE6EA')}
S.ico(F[0]+0.8,fy+0.14,F[1]+0.4,0.14,'#FFFFFF',4);S.ico(F[0]+0.8,fy+0.14,F[1]+0.4,0.06,'#222222',5);
for(const dx of[-2,0,2]){S.box(F[0]+dx,h(F[0]+dx,F[1]-W/2-0.9),F[1]-W/2-0.9,1.6,0.35,0.35,'#9C6B3C')}
const sx=F[0]-L/2-0.6,sz=F[1]-W/2-0.4;S.box(sx,h(sx,sz),sz,0.1,1.3,0.1,'#6B4423');S.box(sx,h(sx,sz)+1.0,sz-0.02,1.2,0.5,0.06,'#F4EBD8');
const P=[0.5,-17.5],py=h(P[0],P[1]);S.box(P[0],py-0.1,P[1],2.2,0.15,2.2,'#8B5A2B');for(const[dx,dz]of[[-0.9,-0.9],[0.9,-0.9],[-0.9,0.9],[0.9,0.9]])S.box(P[0]+dx,py,P[1]+dz,0.16,2.2,0.16,'#7A4E2A');
S.box(P[0],py+1.5,P[1],2.1,0.12,2.1,'#A8723D');for(const dz of[-1,1])S.box(P[0],py+1.62,P[1]+dz*1.0,2.1,0.35,0.06,'#E2453C');for(const dx of[-1,1])S.box(P[0]+dx*1.0,py+1.62,P[1],0.06,0.35,2.1,'#E2453C');
S.cyl(P[0],py+1.62,P[1],0.35,0.5,10,'#C4643A');S.cyl(P[0],py+2.1,P[1],0.3,0.03,10,'#F4EBD8');for(let k=0;k<4;k++)S.box(P[0],py+2.2+k*0.12,P[1],2.4-k*0.55,0.12,2.4-k*0.55,k%2?'#B5562F':'#C4643A');
const LC=['#FF5E5E','#FFD23F','#FF9A3D','#FF6B8A'];for(let k=0;k<10;k++){const a=k/10*6.283,x=P[0]+Math.cos(a)*3.1,z=P[1]+Math.sin(a)*2.6,y=h(x,z);S.box(x,y,z,0.1,2.0,0.1,'#6B4423');S.kind=3;S.box(x,y+1.55,z,0.32,0.4,0.32,LC[k%4]);S.kind=0;
 const a2=(k+1)/10*6.283,x2=P[0]+Math.cos(a2)*3.1,z2=P[1]+Math.sin(a2)*2.6;for(let j=1;j<4;j++){const u=j/4,fx=x+(x2-x)*u,fz=z+(z2-z)*u,fyy=Math.max(y,h(x2,z2))+1.95-Math.sin(u*3.14)*0.3;S.cone(fx,fyy-0.25,fz,0.12,0.25,3,LC[(k+j)%4])}}
}

window.EP = (function(){
const EP = {
  day: 10, tag: '島の名前が決定', island: 'はじまり島', subs: 198, evCount: 123, nextEvent: 150, nextEventName: '花火大会', evPrev: 100,
  hook: ['登録者が1人増えると','島民が1人増える！'], file: 'chiisanashima_day10.mp4', heroAct: 'cheer',
  residents: [{"id": "ig:ren050554", "name": "ren_05"}, {"id": "ig:ik_0415", "name": "ik_0415"}, {"id": "ig:horse.6315152", "name": "horse.6315152"}, {"id": "ig:yy368313", "name": "yy368313"}, {"id": "ig:m_q1e.5", "name": "M."}, {"id": "ig:aist.ory751", "name": "aist.ory751"}, {"id": "yt:ビッパ色違い", "name": "ビッパ色違い"}, {"id": "ig:mizuki_tennis12", "name": "mizuki_tennis12"}, {"id": "yt:いと-f7v", "name": "いと"}, {"id": "ig:go20141224", "name": "go"}, {"id": "ig:kizuna._.potato", "name": "kizuna._.potato"}, {"id": "ig:sasukeeeeeee412", "name": "さすけ"}, {"id": "ig:tyhw__z09", "name": "Hayato"}, {"id": "yt:しゅんと-u5o", "name": "しゅんと"}, {"id": "yt:ゆきまろ-f9x", "name": "ゆきまろ"}, {"id": "yt:カフェオレ-b7z", "name": "カフェオレ"}, {"id": "yt:おにぎり-o6z", "name": "おにぎり"}, {"id": "ig:rin_rin2423", "name": "rin_rin2423"}, {"id": "ig:chun0327", "name": "chun0327"}, {"id": "ig:toma.k09", "name": "toma.k09"}, {"id": "ig:jennfer_3112", "name": "jennfer_3112"}, {"id": "ig:sz_nattouraionn", "name": "sz_nattouraionn"}, {"id": "ig:nn1k2n", "name": "nn1k2n"}, {"id": "ig:kure_0122", "name": "kure_0122"}, {"id": "ig:hamduck.gwa98", "name": "hamduck.gwa98"}, {"id": "ig:yuton_7359", "name": "yuton_7359"}, {"id": "ig:moka.fk0615", "name": "moka.fk0615"}, {"id": "ig:ry0t0_nk", "name": "ry0t0_nk"}, {"id": "ig:katorui1120", "name": "katorui1120"}, {"id": "ig:hamu_2152", "name": "hamu_2152"}, {"id": "ig:_koto1462", "name": "_koto1462"}, {"id": "ig:arata11_tr", "name": "arata11_tr"}, {"id": "ig:shunnnn5442", "name": "shunnnn5442"}, {"id": "ig:ha1u_u16", "name": "ha1u_u16"}, {"id": "ig:rui2121212121", "name": "rui2121212121"}, {"id": "ig:otouhu04", "name": "otouhu04"}, {"id": "ig:a.san.0523", "name": "a.san.0523"}, {"id": "ig:azu68512", "name": "azu68512"}, {"id": "yt:りきや-e6x", "name": "りきや"}, {"id": "yt:rururu3538", "name": "rururu3538"}, {"id": "yt:きゃめんライダー", "name": "きゃめんライダー"}, {"id": "yt:zhuyun-in3gn", "name": "zhuyun"}, {"id": "yt:afrika-like", "name": "Afrika-like"}, {"id": "yt:さかみ-t7o", "name": "さかみ"}, {"id": "ig:tstar348a", "name": "tstar348a"}, {"id": "yt:やませい-x2p", "name": "やませい"}, {"id": "yt:茂山雅", "name": "茂山雅"}, {"id": "yt:wan_kasu", "name": "wan_kasu"}, {"id": "yt:やおねこ", "name": "やおねこ"}, {"id": "ig:t9m_xar", "name": "t9m_xar"}, {"id": "yt:放火魔", "name": ""}, {"id": "yt:寿司0608-q5s", "name": "寿司"}, {"id": "yt:tigerten-e7b", "name": "TigerTen"}, {"id": "yt:かぐやかわいい", "name": "かぐやかわいい"}, {"id": "yt:復活の大将", "name": "復活の大将"}, {"id": "yt:だんご1515", "name": "だんご1515"}, {"id": "ig:sayaka94233", "name": "sayaka94233"}, {"id": "ig:wolf.ryu.127", "name": "wolf.ryu.127"}, {"id": "ig:aisiteru_matane", "name": "aisiteru_matane"}, {"id": "yt:天宮鈴お姉様", "name": "天宮鈴お姉様"}, {"id": "yt:tomo-m1w6d", "name": "tomo"}, {"id": "yt:久保田咲桜", "name": ""}, {"id": "yt:ここお-paok", "name": "ここお"}, {"id": "yt:麗奈-i9o", "name": "麗奈"}, {"id": "yt:まーまー-z1e", "name": "まーまー"}, {"id": "yt:タコタコス-e9n", "name": "タコタコス"}, {"id": "yt:パルマボール", "name": "パルマボール"}, {"id": "yt:namayat-z4v", "name": "NAMAYAT-z4v"}, {"id": "yt:やりますねぇあーん", "name": ""}, {"id": "ig:oreoooooooo2026", "name": "oreoooooooo2026"}, {"id": "ig:akira250806", "name": "akira250806"}],
  choices: [['A','🚤','もう一つの島'],['B','⛰️','島を広げる'],['C','🏮','屋台通り']],
  cams: {}, actors: [], fires: []
};
EP.buildWorld = (opt) => {
  const w = Island3D.bigWorld(opt), S = w.S, h = (x,z) => Math.max(0, w.hAt(x,z));
  day2Built(S,w); day3Built(S,w); day4Clear(S); day4Built(S,w);
  // 名前の石碑（浜辺）
  const M=[2.8,-20.4], my=h(M[0],M[1]);
  S.box(M[0],my,M[1],2.4,0.5,1.2,'#9A9A92'); S.box(M[0],my+0.5,M[1],0.25,1.6,0.25,'#7A4E2A'); S.box(M[0]+1.6,my+0.5,M[1],0.25,1.6,0.25,'#7A4E2A');
  S.box(M[0]+0.8,my+1.55,M[1]-0.05,2.6,1.0,0.16,'#E9C27A'); S.box(M[0]+0.8,my+2.55,M[1]-0.05,2.9,0.18,0.3,'#8A5428');
  for(let k=0;k<5;k++) S.box(M[0]-0.3+k*0.55,my+1.75,M[1]-0.16,0.36,0.5,0.04,['#E2453C','#FF7A1A','#3BAF4A','#2F7FB5','#9B6BD6'][k]);
  // しごと別の作業部屋（3つ）
  const rooms=[[6,-18.5,'#3E8E41'],[9,-16.2,'#2F7FB5'],[11.6,-13.4,'#C0392B']];
  for(const [x,z,c] of rooms){const y=h(x,z); S.box(x,y,z,2.2,0.12,2.2,'#B5743B'); for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) S.box(x+a*0.95,y,z+b*0.95,0.16,1.5,0.16,'#8A5428');
    S.box(x,y+0.1,z+0.95,2.0,1.1,0.12,'#D8A86A'); S.box(x-0.95,y+0.1,z,0.12,1.1,2.0,'#D8A86A'); S.box(x,y+1.5,z,2.6,0.18,2.6,c); S.box(x,y+1.68,z,1.8,0.18,1.8,c);
    S.box(x+0.4,y+0.12,z+0.3,0.9,0.5,0.5,'#7A4E2A'); }
  const y0=h(6,-18.5); S.cyl(6.4,y0+0.62,-18.2,0.12,0.4,6,'#8B5A2B'); S.box(6.6,y0+0.62,-18.6,0.08,0.6,0.08,'#9AA3AA');
  const y1=h(9,-16.2); S.box(9.3,y1+0.62,-16,0.5,0.1,0.3,'#6E9FC9'); S.box(8.8,y1+0.62,-15.9,0.05,0.9,0.05,'#EEEEEE');
  const y2=h(11.6,-13.4); S.box(11.9,y2+0.62,-13.1,0.6,0.08,0.2,'#9C6B3C'); S.box(11.5,y2+0.62,-13.2,0.08,0.3,0.3,'#9AA3AA');
  // 花火の筒（準備中）
  const F=[-1.4,-23.4], fy=h(F[0],F[1]);
  for(let k=0;k<6;k++){const a=k*1.05; S.cyl(F[0]+Math.cos(a)*0.7,fy,F[1]+Math.sin(a)*0.7,0.13,0.7,8,['#C0392B','#2F7FB5','#F2B134'][k%3]);}
  S.box(F[0]+1.3,fy,F[1]+0.4,0.6,0.4,0.4,'#7A4E2A');
  EP.actors.push({ look: Island3D.lookFor('ig:oreoooooooo2026', new Set()), pos:[F[0]-1.0,null,F[1]+0.2], yaw:1.2, act:'work', name:'oreoooooooo2026' });
  // カメラ
  const T=(x,z,d=0.9)=>[x,h(x,z)+d,z];
  Object.assign(EP.cams, Island3D.BIG_CAMS, {
    beach: { pos:[-8.5,3.6,-30], target:[-3,1.5,-22], fov:42 },
    stone: { pos:[M[0]-1.5,my+2.6,M[1]-6.5], target:T(M[0]+0.8,M[1],1.3), fov:44, orbit:0.18 },
    stoneC:{ pos:[M[0]+0.2,my+2.0,M[1]-3.6], target:T(M[0]+0.8,M[1],1.6), fov:40, dolly:0.1 },
    stoneW:{ pos:[M[0]-6,my+6,M[1]-10], target:T(M[0],M[1],1), fov:46 },
    rooms: { pos:[2,7.5,-25.5], target:T(8.8,-16.2,0.6), fov:48, orbit:0.15 },
    roomC: { pos:[5,3.6,-21.5], target:T(7,-17.8,0.8), fov:44, dolly:0.1 },
    roomR: { pos:[15,4.5,-18], target:T(11,-14,0.8), fov:44 },
    fire:  { pos:[F[0]-1,fy+2.4,F[1]-5.2], target:T(F[0],F[1],0.6), fov:42, orbit:0.2 },
    fish:  { pos:[-14,4,-29], target:[-8,0.6,-24], fov:46 },
    town:  { pos:[-18,10,-30], target:[-6,1,-15], fov:50, orbit:0.1 },
    sky:   { pos:[-30,40,-55], target:[0,0,-5], fov:46, orbit:0.1, noTags:true },
  });
  return w;
};
const L = (shot, sub, mode, vo) => [shot, sub, mode || null, vo];
EP.lines = [
  L('stoneW','島の名前が／ついに決まった！',null,'チャンネル登録が1人増えると、島民も1人増える島。そしてついに、島の名前が決まった！'),
  L('stone','コメントの投票は／9票中7票で…',null,'コメントの投票は、9票中、7票で'),
  L('stoneC','C「はじまり島」に／決定！',null,'シー、はじまり島に決定！'),
  L('wide','全部ここから／始まった島。',null,'全部、ここから始まった島。'),
  L('beach','いかだで流れ着いた／あの日から、／もう10日目だ',null,'いかだで流れ着いたあの日から、もう10日目だ。'),
  L('stone','Cに入れてくれた／chun0327さん、／moka.fk0615さん',null,'シーに入れてくれた、チュンさん、モカさん'),
  L('stoneC','akira250806さん、／ありがとう！',null,'アキラさん、ありがとう！'),
  L('stoneW','a.san.0523さんの／「ここから島」も／おしかった！',null,'エーさんの、ここから島の案も、おしかった！'),
  L('town','「コメン島」や／「みなか島」の案も／ありがとう！',null,'コメン島や、みなか島の案もありがとう！'),
  L('stoneC','名前は、地底湖の／古い地図の／空っぽの欄に書いた',null,'名前は、地底湖の古い地図の、空っぽの欄に書きこんだ。'),
  L('rooms','そして、浜辺に／しごと別の作業部屋が／できた！',null,'そして浜辺に、しごと別の作業部屋ができた！'),
  L('roomC','復活の大将さんの／アイデアだよ',null,'復活の大将さんの、アイデアだよ。'),
  L('roomR','木こり・漁師・大工／それぞれの道具が／そろう部屋',null,'木こり、漁師、大工。それぞれの道具がそろう部屋。'),
  L('rooms','建てたのは／大工の4人。／麗奈さんも参加！',null,'建てたのは大工の4人。新しく来たレイナさんも参加！'),
  L('forest','木こりの／復活の大将さんが／木材を1つ',null,'木こりの、復活の大将さんが木材を1つ。'),
  L('fish','漁師の3人が／食べ物を3つ',null,'漁師の3人が、食べ物を3つ。'),
  L('desert','探検家2人と／畑係2人も／しっかり働いた',null,'探検家2人と、畑係2人も、しっかり働いた。'),
  L('beach','でも…浜辺に／見なれない筒が／ならんでいる',null,'でも、浜辺に、見なれない筒がならんでいる。'),
  L('fire','oreooooooo／2026さんが／花火の準備中！',null,'オレオさんが、花火の準備を始めていた！'),
  L('fire','登録者150人で／「花火大会」！','hud','ユーチューブの登録者が150人になると、花火大会！'),
  L('sky','あと27人で／夜空に花火が／上がる',null,'あと27人で、夜空に花火が上がる。'),
  L('top','さて、次は／どうする？',null,'さて、次はどうする？'),
  L('top','次のお題／A・B・C／どれにする？','all','次のお題。エー、ビー、シー、どれにする？'),
  L('beach','A 海の向こうの／もう一つの島へ','A','エー、海の向こうの、もう一つの島をさがしに行く。天宮鈴お姉様さんのアイデア。'),
  L('mountain','B 山の土で海を／うめて島を広げる','B','ビー、山の土で海をうめて、島を広げる。パルマボールさんのアイデア。'),
  L('beach','C 浜辺に／屋台通りをつくる','C','シー、浜辺に屋台通りをつくる。'),
  L('wide','コメントで教えて！／1文字でOK','all','コメントで教えて。1文字でオッケー。しごとは、しごと、木こり、みたいに書いてね。'),
  L('stoneW','はじまり島の／次の1ページは／きみが決める',null,'はじまり島の次の1ページは、きみが決める。'),
];
return EP; })();
