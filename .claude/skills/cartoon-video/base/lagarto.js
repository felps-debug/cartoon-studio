// Monstro-de-gila. lagarto() = corpo inteiro de lado com o rosto virado para nós; rosto() = cabeça sozinha, para close.
// o = {olho:0..1.3 abertura, px,py olhar, boca:'sorriso'|'riso'|'arroto'|'reta', lingua:0..1, baba:0..1.4, bo:bochecha inflada 0..1, gira, sono}
const m=require('./motor.js'),{X,cl,mix,ease,G,A,P,E,R,L,V,clip,lit,sombra,make,semente,rnd}=m,{sin,cos,PI,max,min,abs}=Math
const PR='#37303f',PE='#241f2c',LA='#f58b3a',LE='#d9682a',CL='#ffb877',ESC='#1b1622'
// textura de bolinhas, a marca do bicho
const CONTAS=(()=>{const o=X.c;X.c=make();X.c.canvas;semente(5);for(let j=0;j<100;j++)for(let i=0;i<56;i++){const x=i*10+(j%2)*5,y=j*8.7;E(x+.8,y+1,4.1,4.1,'#00000026');E(x,y,3.7,3.7,'#ffffff16');E(x-1,y-1.2,1.4,1.2,'#ffffff3a')}const r=X.c.canvas;X.c=o;return r})()
const contas=(x,y,s=1)=>X.c.drawImage(CONTAS,x,y,540*s,960*s)
const pisca=t=>{const q=(t+.4)%3.1;return q<.62?1-sin(PI*q/.62)**.7:1} // lenta, de quem tomou sol demais
const CAB='M-92 6C-98 -34 -60 -62 -30 -66C-10 -70 10 -70 30 -66C60 -62 98 -34 92 6C90 44 48 64 0 64C-48 64 -90 44 -92 6Z'
function gota(x,y,k,t){if(k<=0)return;const r=3+10*k,h=8+30*k,w=1.6*sin(t*5)*k;A(.95,()=>{E(x,y-2,4,4,'#a5ecf5');P(`M${x-3} ${y-3}Q${x-2} ${y+h*.35} ${x-r+w} ${y+h}A${r} ${r} 0 0 0 ${x+r+w} ${y+h}Q${x+2} ${y+h*.35} ${x+3} ${y-3}Z`,'#a5ecf5');E(x+w,y+h,r,r,'#a5ecf5');E(x+w+r*.15,y+h+r*.2,r*.7,r*.65,'#7fd6e8');E(x+w-r*.35,y+h-r*.25,r*.28,r*.36,'#ffffff')})}
function rosto(t,o={}){const bo=o.bo||0,ab=(o.olho??.62)*pisca(t+(o.sono||0)),px=o.px||0,py=o.py||0,b=o.boca||'sorriso'
 const li=o.lingua||0
 P(CAB,PR);clip(CAB,()=>{
  P('M-110 -80L-40 -80Q-84 -20 -60 70L-110 80Z',PE)
  // manchas laranja no alto e nas bochechas, focinho claro para a boca aparecer
  P('M-34 -72Q-40 -44 -14 -40Q4 -34 20 -42Q42 -46 34 -74Z',LA);E(-70,-36,17,14,LA);E(72,-36,17,14,LA);E(-2,-26,9,7,LA)
  P('M-100 14Q-74 -4 -46 12Q-20 22 0 20Q20 22 46 12Q74 -4 100 14L96 80L-96 80Z',LA);P('M-100 40Q-60 64 0 62Q60 64 100 40L96 90L-96 90Z',LE)
  contas(-110,-80)})
 for(const j of[-1,1]){E(j*(72+7*bo),27,17+9*bo,13+11*bo,LA);E(j*(72+7*bo),28,13+7*bo,9+8*bo,'#ff7561aa')}
 for(const j of[-1,1]){E(j*13,6,4.2,3.4,ESC)}
 // olhos saltados com pálpebra
 for(const j of[-1,1])G(j*47,-17,1,0,()=>{E(0,0,27,26,PE);const c='M-22 0A22 22 0 1 0 22 0A22 22 0 1 0 -22 0Z';P(c,'#fff6dc');clip(c,()=>{E(px*9,2+py*8,13,14,ESC);E(px*9+4,-3+py*8,4.6,5,'#fff');E(px*9-5,8+py*8,2.4,2.4,'#ffffffaa')
   const y=-24+46*(1-cl(ab/1.1));P(`M-30 -30L30 -30L30 ${y+j*-2.5}Q0 ${y+6} -30 ${y+j*2.5}Z`,LA);P(`M-30 ${y+j*2.5}Q0 ${y+6} 30 ${y+j*-2.5}`,LE,4.5);const z=24-9*(1-cl(ab/.8));P(`M-30 ${z+6}Q0 ${z-5} 30 ${z+6}L30 40L-30 40Z`,LA);if(ab<.2)P('M-24 9Q0 20 24 9',ESC,4.5)})})
 // língua bifurcada
 if(li>.02){const h=46*li,w=5*sin(t*26)*li;P(`M0 36Q${w*.4} ${36+h*.6} ${w} ${36+h}`,'#e2476b',7);P(`M${w} ${35+h}L${w-8} ${49+h}M${w} ${35+h}L${w+8} ${49+h}`,'#e2476b',4.5)}
 if(b==='sorriso')P('M-62 24Q-52 38 -30 39Q0 46 30 39Q52 38 62 24',ESC,5.5)
 if(b==='reta')P('M-56 34Q0 40 56 34',ESC,5.5)
 if(b==='riso'){const d='M-60 25Q0 42 60 25Q50 61 0 61Q-50 61 -60 25Z';P(d,ESC);clip(d,()=>{E(0,62,28,14,'#e2476b')})}
 if(b==='arroto'){const q=1+.12*sin(t*40);E(0,42,17*q,14*q,ESC);E(0,49,9,5,'#e2476b')}
 if(b==='sorriso'||b==='riso')for(const j of[-1,1])P(`M${j*58} 19Q${j*68} 20 ${j*67} 28`,ESC,4)
 gota(57,34,o.baba||0,t)}
const CORPO='M-118 -46C-112 -86 -56 -104 0 -102C56 -102 108 -90 116 -56C118 -34 92 -17 40 -15C-20 -11 -104 -12 -118 -46Z'
function pata(x,y,dir,esc,t){const a=esc?PE:PR;G(x,y,1,0,()=>{P(`M-24 -46Q-25 -10 ${dir*8-16} 0L${dir*8+18} 0Q25 -12 24 -46Q0 -62 -24 -46Z`,a);if(!esc){E(0,-32,13,11,LA);E(dir*3,-10,8,5,LA)}for(let i=0;i<4;i++){const u=dir*8-13+i*10;E(u,0,6.5,5.5,esc?PE:LA);P(`M${u+dir*3} -1L${u+dir*10} 4`,'#f7e4c2',3)}})}
function lagarto(x,y,s,t,o={}){const r=sin(t*1.7),an=o.anda||0;if(o.sombra!==0)sombra(x-20*s,y+2,1.5*s,1.6)
 lit(()=>G(x,y,s,0,()=>{
  // rabo grosso, com anéis
  const p=[];for(let i=0;i<=46;i++){const u=i/46;p.push([-92-132*u,-34+18*u-30*u*u*(.6+.4*sin(t*1.1))+5*sin(t*1.3-u*4)*u,30*(1-u*.62)*(u>.9?1-(u-.9)*4:1)])}
  for(let i=46;i>=0;i--){const[a,b,q]=p[i];E(a,b,q,q,Math.floor(i/7)%2?LA:PR)}
  for(let i=44;i>=0;i-=2){const[a,b,q]=p[i];for(let k=-1;k<=1;k++)E(a,b+k*q*.55,2.6,2.6,'#ffffff30')}
  for(const[q,d,k]of[[-62,-1,0],[64,1,1]])pata(q,-4-4*max(0,sin(t*9+k*PI))*an,d,1,t)
  G(0,0,1+.008*r,0,()=>{P(CORPO,PR);clip(CORPO,()=>{P('M-130 -26Q0 8 130 -30L130 20L-130 20Z',PE)
   for(const d of['M-96 -100Q-110 -60 -84 -44Q-66 -34 -58 -58Q-50 -84 -62 -104Z','M-40 -104Q-50 -70 -28 -60Q-34 -34 -12 -32Q12 -32 8 -58Q18 -84 4 -104Z','M30 -104Q22 -74 40 -62Q34 -38 56 -36Q76 -38 70 -64Q80 -90 66 -104Z'])P(d,LA)
   E(-40,-20,13,9,LA);E(26,-16,15,9,LA);E(-92,-20,12,9,LA);contas(-130,-110)})},1+.03*r)
  pata(-84,0-5*max(0,sin(t*9+PI))*an,-1,0,t);pata(52,0-5*max(0,sin(t*9))*an,1,0,t)
  G(112+(o.hx||0),-86+3*r+(o.hy||0),.9,(o.gira||0)+.025*sin(t*1.1),()=>rosto(t,o))}))}
// peito e patas da frente atrás da cabeça, para o close (centro da cabeça em 0,0, mesma escala do rosto)
const PEITO='M-70 10C-112 40 -128 120 -122 260L122 260C128 120 112 40 70 10Z'
function peito(t){const r=1+.015*sin(t*2);G(0,0,r,0,()=>{P(PEITO,PR);clip(PEITO,()=>{P('M-130 0L-84 0Q-104 110 -96 270L-140 270Z',PE);for(const d of['M-120 70Q-84 66 -78 96Q-76 128 -124 130Z','M120 84Q80 82 76 112Q78 146 124 142Z','M-40 92Q0 74 40 92Q52 128 0 132Q-52 128 -40 92Z','M-60 170Q-20 156 -10 186Q-16 220 -64 212Z','M22 168Q62 152 74 190Q60 222 20 208Z'])P(d,LA);contas(-135,0)})},1)}
module.exports={peito,lagarto,rosto,gota,LA,PR}
if(require.main===module){const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),S=createCanvas(1620,1500),x=S.getContext('2d')
 const q=[(t)=>lagarto(270,600,1.15,t),(t)=>lagarto(270,600,1.15,t,{olho:1.2,px:.8,boca:'riso',lingua:1}),(t)=>G(270,480,2.4,0,()=>rosto(t,{baba:1})),(t)=>G(270,480,2.4,0,()=>rosto(t,{boca:'arroto',bo:1,olho:.3})),(t)=>G(270,480,2.4,0,()=>rosto(t,{boca:'riso',olho:1.1,px:-.7})),(t)=>lagarto(270,600,1.15,t,{anda:1,boca:'reta'})]
 q.forEach((f,i)=>{X.c=make();R(0,0,540,960,'#e9b878');f(1.2+i*.13);x.drawImage(X.c.canvas,0,360,1080,1500-460,i%3*540,(i/3|0)*740,540,520)});fs.writeFileSync('lag.jpg',S.toBuffer('image/jpeg',92))}
