// EXEMPLO COMPLETO (piloto de 14 s). Para um vídeo novo: troque grupos, ATUAÇÃO, objetos e CENA. O resto vem dos módulos.
const m=require('./motor.js'),{palco}=require('./palco.js'),{bigode,caramelo}=require('./bigode.js'),{sala,sofa,mundo:palcoMundo}=require('./cenario.js')
const {X,cl,ease,out,mix,G,A,P,E,R,L,V,rad,raios,estouro,poeira}=m,{sin,cos,PI,abs,min,max}=Math
// grupos = índice da primeira palavra de cada legenda; mudo = grupos cobertos pelo título
const p=palco({grupos:[0,2,4,7,9,11,18,20,22,24,26,28,30,33,35],ruim:/longe|gelatina|chão|botão/,mudo:[11]})
const {at,FIM,pose,chute,cara,mao,hit,tremor,boca,olho,mE,mD}=p
// ---------- ATUAÇÃO
cara(0,'riso','feliz');mao(0,'aberta')
// 1. se joga no sofá
pose(0,{lx:-120,ly:-335,rx:126,ry:-350,hy:-6,st:.05,tl:-.05,sb:-6,cz:1.1,cY:455},{snap:1})
const tS=at(3)+.03
pose(.2,{hy:26,st:-.07,ly:-150,ry:-150,lx:-120,rx:120,tl:.05});cara(.22,'sorriso')
pose(.4,{hy:-64,st:.09,ly:-300,ry:-310,lx:-140,rx:142,pa:62,tl:-.04,o:1.2,sb:-12,hn:-.5},{f:1.35});cara(.42,'riso','n')
pose(tS-.23,{hy:64},{g:4700,d:0});pose(tS,{st:-.13,hn:.8,inc:10,o:.6,sb:2},{d:.5});pose(tS+.09,{st:0,hn:0,cy:8});chute(tS,'so',620);chute(tS,'inc',420);chute(tS,'dy',-260);hit(tS,9)
cara(tS,'dente','zig');cara(tS+.22,'sorriso','feliz')
pose(tS+.1,{lx:-158,ly:-150,rx:160,ry:-146,hr:.07,tl:-.05,cz:1.2,cY:470});pose(tS+.2,{dt:1.1,dn:-.3})
// 2. o botão sofrendo
const tB=at(6),tV=at(9)
pose(at(5)-.05,{py:1,hn:.9,ht:0,hr:-.04,o:1,sb:4,bt:-.2,tl:.02});cara(at(5),'duvida')
pose(tB,{cz:1.95,cY:575,inc:20,o:1.2,sb:-8},{f:1.2});chute(tB+.1,'inc',260);cara(tB+.05,'o')
pose(at(7),{lx:-104,ly:-70,rx:106,ry:-66,bt:-.35,inc:26});chute(at(7)+.1,'inc',300);cara(at(8),'dente');pose(at(8),{st:.05,sb:-12,inc:32,dn:.6,cz:2.15},{f:1.1});chute(at(8)+.1,'inc',360)
pose(tV-.12,{inc:20,st:-.05,hy:70},{f:1.6})
// 3. voa longe
pose(tV,{inc:44,st:.13,hy:56,cz:1.14,cY:455,ht:.5,px:.9,py:-1,hn:-1,o:1.4,sb:-18,bt:-.1,lx:-168,ly:-190,rx:170,ry:-205,hr:.1,dt:.2,dn:-1},{f:1.5});cara(tV,'grito');chute(tV,'inc',700);chute(tV,'dy',-520);hit(tV,11)
mE.push([tV,'aberta']);mD.push([tV,'aberta'])
const tQ=tV+.34;pose(tQ,{ht:.95,px:1.2,py:-.9,dt:1.6},{f:1.2});chute(tQ,'qd',5.2);hit(tQ,5)
pose(tQ+.26,{ht:-.8,px:-1.1,py:.2,hr:-.09,hn:.1,dt:-1.3,dn:.2},{f:1.2});cara(tQ+.27,'o')
const tC=tQ+.34;pose(tC,{px:0,py:.1,ht:0,hn:.2,hr:.05,lx:-44,ly:-26,rx:42,ry:-20,o:1,sb:2,bt:-.45,sa:.4,inc:22,st:-.03,ve:.5},{f:1.1});cara(tC+.02,'triste');mE.push([tC+.05,'punho']);mD.push([tC+.05,'punho'])

// 4. decide: levanta bravo, fundo laranja
const tD=at(11)
pose(tD-.2,{hy:74,st:-.07,bt:.2,px:0,tl:.06});cara(tD-.16,'dente')
pose(tD-.06,{hy:-34,st:.08,pa:46,tl:0,lx:-92,ly:-205,rx:92,ry:-212,bt:.48,sb:8,sa:0,hn:.2,hr:0,ve:.2,inc:6,cz:.9,cY:396,dt:0,dn:-.4},{f:1.2});pose(tD+.12,{hy:0,st:0});chute(tD+.1,'dy',-240);hit(tD,5)
const REPS=[] // agachamentos: [inicio, duração, fundo]
const rep=(t,d,h=82,q={})=>{REPS.push([t,d]);const f=min(1.45,.62/d);pose(t-.05,{hy:-7,st:.025},{f:1.2});pose(t,{hy:h,st:-.05,tl:q.tl||0,pa:60,hn:.45,lx:-30,ly:-128,rx:32,ry:-134,sb:8,bt:.45},{f});pose(t+d*.5,{hy:q.alto||-8,st:.05,hn:-.15,lx:-66,ly:-74,rx:66,ry:-76,sb:2},{f:f*1.05})}
{let t=at(12)+.02,d=.46;while(t+d<at(17)+.27){rep(t,d);cara(t+.02,'dente');cara(t+d*.5,'seria');t+=d;d*=.95}}
pose(at(17)+.28,{hy:0,st:.07,lx:-128,ly:-360,rx:130,ry:-372,o:1,sb:-10,bt:-.1,hn:-.5},{f:1.2});cara(at(17)+.28,'riso','feliz')
// 5. dia 1: do 5 ao 8, a perna vira gelatina
const t1=at(18)-.1
pose(t1,{cz:1.14,cY:470,dt:.9,dn:0,o:1,hn:0,ve:.35},{f:1.1})
const R1=[];{let t=t1+.06;for(const d of[.4,.46]){R1.push(t+d*.5);rep(t,d,84);cara(t,'dente');cara(t+d*.5,'ofega');t+=d}}
pose(at(20)-.04,{ve:.7,cz:1.3,cY:455});{const t=at(20)-.06;R1.push(at(21)+.42);rep(t,1.0,92,{tl:.05});cara(t+.05,'dente','zig');pose(t+.42,{gel:.22,tl:-.07,hr:.1,hy:62},{f:.7});pose(t+.62,{tl:.06,hr:-.08,hy:34},{f:.8});pose(at(21)+.34,{hy:-4,st:.06,tl:0,hr:0,gel:.1,lx:-86,ly:-206,rx:88,ry:-200},{f:.9});cara(at(21)+.4,'riso','feliz')}
const tG=at(22);pose(tG-.06,{gel:.75,py:1,hn:.8,o:1.35,sb:-14,bt:-.3,hy:10,cz:1.2,cY:490,dn:.6,dt:.8});cara(tG-.02,'o')
pose(at(23),{gel:1,pa:56,lx:-160,ly:-150,rx:156,ry:-218,tl:.13,hr:-.15,hy:20,hx:-14},{f:.9});cara(at(23)+.12,'grito');mE.push([tG,'aberta']);mD.push([tG,'aberta'])
pose(at(23)+.26,{tl:-.15,hr:.17,hx:16,ly:-226,ry:-140,hy:30,px:.8},{f:.9});pose(at(24)+.14,{tl:.13,hr:-.12,hx:-12,ly:-150,ry:-225,hy:42,px:-.8},{f:.9});cara(at(24)+.1,'dente','zig')
pose(at(25),{tl:-.08,hx:4,hy:52,lx:-120,ly:-330,rx:120,ry:-330,hn:-.5,px:0,py:-.6,cz:1.34,cY:440});cara(at(25)+.1,'grito')
const tF=at(25)+.5;pose(tF-.36,{hy:640,lx:-110,ly:-400,rx:112,ry:-410,st:.12},{g:5200,d:0});hit(tF-.02,13);chute(tF,'dy',-760);pose(tF,{dt:1.2,dn:1,cY:520,cz:1.2});chute(tF,'qd',-3)
// 6. dia 2: o celular
const t2=at(26)-.04
pose(t2-.02,{hx:0,hy:330,tl:0,st:.1,lx:-60,ly:-60,rx:92,ry:-118,gel:0,ve:0,inc:6,hr:0,ht:0,px:0,py:0,hn:0,o:.7,sb:3,bt:-.25,sa:0,pa:40,cz:1.14,cY:470,qd:0,dt:.6,dn:0},{snap:1});olho.push([t2-.02,'n']);boca.push([t2-.02,'torta']);mE.push([t2,'punho']);mD.push([t2,'pinca'])
pose(t2,{hy:4,st:.0},{f:.9,z:1.5});pose(t2+.24,{tl:.06,hr:.06,lx:-84,ly:-50,rx:94,ry:-118,px:.5,py:.5,dor:.8});cara(t2+.3,'dente','zig');pose(t2+.46,{tl:-.02,hr:-.05,o:.75});cara(t2+.5,'seria');pose(at(27),{px:.8,py:.8,hn:.5,ht:.35,dor:0,hr:.06})
cara(at(27)+.22,'sorriso');
// celular: pontos de contato [t, x, y] no mundo; entre eles, parábola
const tc=at(28)+.02,FON=[[tc,352,424],[tc+.2,206,440],[tc+.4,344,426],[at(32)+.08,282,800],[at(32)+.28,272,802],[at(32)+.38,270,802]],ALT=[44,50,70,46,9]
pose(tc-.12,{ry:-96,hy:10});pose(tc,{ry:-140,o:1.4,sb:-16,bt:-.2,ht:.1,hn:-.3,py:-.4,px:.3,hy:0},{f:1.5});cara(tc+.02,'o');mD.push([tc,'aberta']);mE.push([tc,'aberta'])
pose(tc+.11,{lx:-64,ly:-104,tl:-.07,hr:-.1,ht:-.5,px:-.9},{f:1.5,d:.3});pose(tc+.21,{ly:-142},{f:1.5,d:.3});cara(tc+.2,'dente')
pose(tc+.3,{rx:76,ry:-118,tl:.09,hr:.1,ht:.5,px:.9},{f:1.5,d:.3});pose(tc+.42,{rx:92,ry:-206,lx:-110,ly:-200},{f:1.5,d:.3});cara(tc+.4,'grito')
const tH=at(32)+.08;pose(tH-.3,{ht:-.05,px:0,py:1,hn:1,lx:-96,ly:-176,rx:96,ry:-180,tl:0,hr:0,dt:1,dn:.4});pose(tH,{st:-.08,hy:14,py:1.1,hn:1,cz:1.16,cY:492,sb:-18},{d:.4,f:1.2});pose(tH+.12,{st:0,hy:0});chute(tH,'dy',-330);hit(tH,8);cara(tH+.02,'dente','zig');cara(tH+.26,'triste')
pose(tH+.26,{sb:-4,bt:-.5,lx:-80,ly:-40,rx:80,ry:-36,dt:1.2,dn:1});mE.push([tH+.3,'punho']);mD.push([tH+.3,'punho'])
// tenta pegar, dói, desiste
const tE=at(33)-.26;pose(tE,{hy:40,tl:.1,lx:-34,ly:26,rx:20,ry:44,cy:26,gel:.16,bt:.3,sb:6},{f:.85});mD.push([tE,'aberta']);cara(tE,'seria');pose(tE+.24,{dor:1,ve:.5,ry:58,hy:46});cara(tE+.26,'dente','zig');hit(tE+.27,3)
const tX=at(34)-.02;pose(tX,{hy:-8,st:.08,cy:0,tl:0,lx:-74,ly:-34,rx:74,ry:-30,gel:0,ve:.2,hn:-.2,py:0,o:1.1},{f:1.2});cara(tX+.06,'o');pose(tX+.14,{hy:0,st:0,dor:0,o:.6,bt:-.1,sb:2,px:0,hn:0,cz:1.2,cY:472,sa:.5,ve:0});cara(tX+.16,'seria')
pose(at(35),{px:-.9,ht:-.3,dt:-.2});pose(at(35)+.16,{px:0,ht:0,dn:-.5})
const tL=at(36)-.05;pose(tL,{lx:-142,ly:-158,rx:144,ry:-164,st:-.04,cy:14,hr:.13,o:1,sb:-12,sa:.2},{ant:.1});mE.push([tL,'aberta']);mD.push([tL,'aberta']);cara(tL+.02,'riso','feliz')
pose(tL+.42,{lx:-88,ly:-52,rx:88,ry:-52,cy:0,st:.02,hr:-.06,ht:.6,px:1,py:-.6,cz:1.18,cY:470,dt:0,dn:.8});mE.push([tL+.46,'punho']);mD.push([tL+.46,'punho']);cara(tL+.46,'assobio')
pose(tL+.62,{pr:1},{});pose(tL+.94,{px:-.2,py:1.1,ht:0,hn:.8,o:1.15,sb:-8});cara(tL+.96,'seria');pose(tL+1.2,{px:1,py:-.7,ht:.65,hn:-.3,sb:2});cara(tL+1.22,'assobio');pose(tL+.82,{pr:0});pose(tL+.72,{hr:.07});pose(tL+1.0,{hr:-.05})
// ---------- OBJETOS
function fone(x,y,r,t,deit){G(x,y,1,r,()=>{if(deit){P('M-44 9L-30 -13L46 -13L34 9Z','#20202e');P('M-44 9L34 9L46 -13L46 -7L34 15L-44 15Z','#11111b');P('M-34 5L-25 -9L36 -9L28 5Z','#8fe3ff');E(2,-2,5+sin(t*8),3,'#fff');return}X.c.scale(1.3,1.3);R(-17,-31,34,62,'#20202e',7);R(-13,-26,26,50,V(-26,24,'#8fe3ff','#4b8fe8'),3);E(0,-8+2*sin(t*8),5,5,'#fff')})}
function ondeFone(t,le){if(t<tc){const f=k=>le(k,t);return[270+f('hx')+f('rx')-4,560+f('hy')+f('ry')-36,.12+.05*sin(t*5)+f('hr')*.5]}
 for(let i=0;i<FON.length-1;i++){const a=FON[i],b=FON[i+1];if(t<b[0]){const u=(t-a[0])/(b[0]-a[0]),k=i>2;return[mix(a[1],b[1],u),mix(a[2],b[2],u)-ALT[i]*4*u*(1-u),k?.12*sin(u*PI)*(i===3?1:.3):(t-tc)*12.2,k]}}
 const z=t>tL-.2?3.5*sin(t*90)*(sin(t*9)>.2):0;return[270+z,802,z*.012,1]}
// ---------- CENA
function cena(t,le){const dia=t>=t2-.06?1:0,lar=t<t1+.2&&t>tD-.1,[sx,sy]=tremor(t),mundo=f=>palcoMundo(le,t,f)
 X.c.save();X.c.translate(270+sx,480+sy);X.c.scale(1.02,1.02);X.c.translate(-270,-480);sala(le,t,dia?'tarde':'dia')
 if(t<tD+.3)mundo(()=>sofa(le,t))
 const r1=t<t1?out((t-tD+.08)/.3)*780:780*(1-ease((t-t1+.06)/.26))
 const cao=()=>mundo(()=>caramelo(106,748,.8,le,t,{lingua:t>tL,abana:t>tL-.1?21:t>tF&&t<t2?4:11}))
 if(!lar||r1<700)cao()
 if(lar&&r1>1){X.c.save();X.c.beginPath();X.c.arc(270,430,r1,0,PI*2);X.c.clip();R(-30,-30,600,1020,V(0,960,'#f2873a','#ffcf6e','#d9552f'));const ba=1+.1*max(0,-le('by',t)/30);raios(270,430,'#fff3c0',20,t*.55,.6*ba);E(270,430,330,330,rad(270,430,330,'#fff6c8bb','#fff6c800'));R(-30,718,600,300,'#b1452a77');X.c.restore();const an=14*(1-cl((t-tD)/.3))+(t>t1-.06?9:0);if(an>.3)E(270,430,r1,r1,'#fff8dccc',an)}
 mundo(()=>{
  if(t>tS)for(const j of[-1,1])G(270+j*70,690,j,0,()=>poeira(0,0,(t-tS)/.45,'#f3cfc0'),1)
  const v=bigode(le,t,{boca,olho,mE,mD,cos:(v,bx,by)=>{ // botão / prendedor na bermuda
   if(t<tV){const k=cl((t-tB)/.4),tr=k*2.6*sin(t*95);G(bx*.7+tr,14+by*.4+v.inc*.12,1+.12*k,0,()=>{E(0,0,10,10,'#f5e3b0');E(0,0,10,10,'#a98a4a',2.5);for(const i of[-1,1])E(i*3,0,1.7,1.7,'#7a6130');if(k>.2)for(const i of[-1,1])L(i*12,0,i*(20+5*k),-3,'#e9fff4',2.5)})}
   else G(bx*.6,12+by*.5,1,.2+.05*sin(t*7),()=>{P('M-12 -18L0 8L12 -18Z','#f7f2e6');R(-5,-14,10,24,'#ffc93c',3);L(-5,-3,5,-3,'#c98f12',2.5)})}})
  if(t>t2-.05)fone(...(q=>[q[0],q[1],q[2],t,q[3]])(ondeFone(t,le)))
  if(t>tH)estouro(278,800,(t-tH)/.3,60,10,'#fff4d7')
  if(t>tF){for(const j of[-1,1])G(270,760,j,0,()=>poeira(-30,0,(t-tF)/.7,'#e7c3a4'),1)}
  // suor
  if((t>at(13)&&t<tF)||(t>tE+.2&&t<tL))for(let i=0;i<6;i++){const u=(t*1.25+i*.37)%1,s=i%2?1:-1;A(1-u,()=>G(270+v.hx+v.cx+s*(84+46*u),300+v.hy+v.cy-40*u+120*u*u-i*9,1,s*-.6,()=>P('M0 -11Q9 3 0 9Q-9 3 0 -11Z','#bfeaff')))}
  if(t>tL+.46)for(let i=0;i<2;i++){const u=((t-tL-.46)*.9+i*.5)%1;A(sin(PI*u),()=>G(336+50*u+10*sin(t*6+i),286-70*u,.8,.2*sin(t*5),()=>{E(0,0,8,6.5,'#fff');L(7,-1,7,-30,'#fff',3.5);L(7,-30,17,-25,'#fff',4)}))}})
 // botão voando: lente, quadro, ventilador, chão
 if(t>=tV&&t<tV+1.25){const u=t-tV,b=[[0,270,610,1.2],[.15,330,395,7.5],[.34,432,268,1.5],[.6,70,560,1.6],[.8,130,745,1.5],[.95,168,748,1.4],[1.25,196,748,1.4]],H=[40,10,90,10,26,0];let i=b.findIndex(q=>q[0]>u)-1;if(i<0)i=b.length-2;const p=b[i],q=b[i+1],w=(u-p[0])/(q[0]-p[0]);G(mix(p[1],q[1],w),mix(p[2],q[2],w)-H[i]*4*w*(1-w),mix(p[3],q[3],w),u*21,()=>{E(0,0,10,10,'#f5e3b0');E(0,0,10,10,'#a98a4a',2.4);for(const i of[-1,1])E(i*3,0,1.7,1.7,'#7a6130')});estouro(432,268,(u-.34)/.3,46,9);estouro(70,560,(u-.6)/.28,34,8)}
 X.c.restore()
 if(t>tV&&t<tV+.1)R(0,0,540,960,`rgba(255,250,230,${.55*(1-(t-tV)/.1)})`)
 if(dia){const u=cl((t-t2+.06)/.28);if(u<1)R(0,0,540,960,`rgba(255,236,200,${.9*(1-u)**2})`)}
}
function sobre(t,le){if(t>tD-.1)p.titulo(t,[[11,'100',0,162,76,'#ffdf42'],[12,'AGACHAMENTOS',0,220,44,'#ffffff',.5],[13,'POR DIA',-86,262,34,'#ffffff'],[15,'30 DIAS',86,262,34,'#ffdf42']],t1-.12,-le('by',t)*.35)
 p.pilula(t,{ini:t1,sai:tF,nome:'DIA',num:1,reps:R1,de:5,total:100,ruim:at(22)});p.pilula(t,{ini:t2-.1,nome:'DIA',num:2})}
const F=p.liga({cena,sobre,rapido:t=>(t>tV&&t<tV+.7)||(t>tc&&t<tH)})
// tempos usados por som.py
module.exports={marcas:{tS,tB,tV,tQ,tC,tD,t1,tG,tF,t2,tc,tH,tE,tX,tL},HIT:p.HIT,REPS,R1,N:p.N}
if(require.main===module)F.cli()
