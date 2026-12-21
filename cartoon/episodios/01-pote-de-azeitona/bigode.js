// Seu Bigode de frente, desenhado a partir dos canais de mola. Origem: quadril em pé (270,560); chão em y=756.
const m=require('./motor.js')
const {X,cl,mix,G,A,P,E,R,L,clip,lit,ik,sombra,ESC}=m,{sin,cos,PI,abs,hypot,atan2,max,min,exp}=Math
const B='#e8a878',S='#c47f56',SH='#1f8a5b',SS='#15663f',CB='#4a3a38',CM='#fbfaf5',CS='#d3d6df'
const troca=(L,t)=>{let i=L.length-1;while(i>0&&L[i][0]>t)i--;const d=t-L[i][0];return[L[i][1],i?1-.5*exp(-13*d)*cos(34*d):1,d]} // troca de boca/olho com estalo
function traco(p,k,w){P('M'+p.map(q=>q[0].toFixed(2)+' '+q[1].toFixed(2)).join('L'),k,w)}
function osso(x,y,x2,y2,w,v,b=B,s=S){const h=hypot(x2-x,y2-y),a=w/2,c=v/2;G(x,y,1,atan2(y2-y,x2-x)-PI/2,()=>{const d=`M${-a} 0A${a} ${a} 0 0 1 ${a} 0L${c} ${h}A${c} ${c} 0 0 1 ${-c} ${h}Z`;P(d,b);clip(d,()=>R(-a-1,-a-2,w*.34,h+w+6,s))})}
function perna(j,v,t){const hx=v.hx+j*30,hy=v.hy+4,fx=j*v.pa+(j*v.pr>0?v.pr*10:0),ca=max(0,v.hy-125),fy=164+ca-(j*v.pr>0?abs(v.pr)*25:0),[kx,ky]=ik(hx,hy,fx,fy,max(80,hypot(fx-hx,fy-hy)/1.97),-j),p=[]
 const ox=(kx-(hx+fx)/2)*j>=0?kx:hx+fx-kx
 for(let i=0;i<=20;i++){const u=i/20,a=(1-u)**2,b=2*u*(1-u),c=u*u,q=1.55,mx=(hx+fx)/2+(ox-(hx+fx)/2)*q,my=(hy+fy)/2+(ky-(hy+fy)/2)*1
  p.push([a*hx+b*mx+c*fx+v.gel*26*sin(u*PI*2.6-t*25+j)*sin(PI*u)**.8,a*hy+b*my+c*fy])}
 const d=p.map(([x,y])=>[x-12.5,y]);traco(p,B,42);traco(d.slice(0,-1),S,14)
 G(fx,170+ca-(j*v.pr>0?abs(v.pr)*25:0),1,(j*v.pr>0?-v.pr*.19:0)+v.gel*.12*sin(t*25+j*2),()=>{R(-28,15,58,11,'#1f56a8',5);P('M-22 18Q-25 -16 0 -18Q25 -16 22 18Z',B);for(let i=0;i<4;i++)E(-15+i*10,15-1.5*max(0,sin(t*6+i*.7)),6,6,B);P('M-19 12Q0 -18 19 12','#1f56a8',7)})
 const b=p.slice(0,11).map(([x,y])=>[x,y+v.drop]);traco(b,SH,60);traco(b.map(([x,y])=>[x-20,y]),SS,18);const[e,f]=[b[9],b[10]],an=atan2(f[1]-e[1],f[0]-e[0]);L(f[0]+27*sin(an),f[1]-27*cos(an)+14,f[0]-27*sin(an),f[1]+27*cos(an)+14,'#ffffff66',4)
 if(v.dor>.02)for(let i=0;i<2;i++){const u=(t*1.5+i*.5)%1;A(v.dor*(1-u),()=>E(p[7][0],p[7][1],8+u*34,8+u*34,'#ff3d4d',5))}}
function mao(x,y,j,tipo,q=1,t=0){G(x,y,j*q,0,()=>{
 if(tipo==='aberta'){for(let i=0;i<4;i++)L(-9+i*6.4,-4,-15+i*9.6+1.5*sin(t*9+i),-27+abs(i-1.4)*3,B,8);L(-12,4,-25,-6,B,8.5);E(0,0,19,18,B);return}
 if(tipo==='pinca'){E(0,0,19,18,B);L(-6,-8,-13,-20,B,9);L(5,-9,1,-21,B,9);return}
 E(0,0,19,18,B);for(let i=0;i<3;i++)L(-7+i*7,-13,-7+i*7,-3,S,2.2)},q)}
function boca(t,k){const d=(p,w=6)=>P(p,ESC,w)
 if(t==='sorriso')d('M-22 40Q2 58 27 36');if(t==='duvida')d('M-20 46Q-9 38 2 46T22 44');if(t==='torta')d('M-18 52Q4 38 22 50');if(t==='seria')d('M-17 46L18 45')
 if(t==='triste')d('M-22 56Q0 36 22 56');if(t==='assobio'){E(6,48,9,10,ESC);E(6,50,4,4,'#8f3b40')}
 if(t==='o'){E(0,49,12,14,ESC);E(0,56,7,5,'#ea7f78')}
 if(t==='grito'){E(0,56,21,28+2*sin(k*40),ESC);E(0,72,12,9,'#ea7f78')}
 if(t==='dente'){R(-30,35,60,28,'#fffaf0',11);R(-30,35,60,28,ESC,11,6);L(-28,49,28,49,ESC,3);for(const x of[-14,0,14])L(x,37,x,61,ESC,2.6)}
 if(t==='ofega'){const h=15+4*sin(k*15);E(0,50,19,h,ESC);P(`M-9 ${52}Q0 ${50} 9 52L9 ${62+h*.5}Q0 ${74+h*.5} -9 ${62+h*.5}Z`,'#ea7f78')}
 if(t==='riso'){const p='M-32 32Q0 42 32 32Q27 72 0 72Q-27 72 -32 32Z';P(p,ESC);clip(p,()=>{P('M-36 26Q0 38 36 26L32 42Q0 51 -32 42Z','#fff');E(0,71,18,10,'#ea7f78')})}}
const PISCA=[.62,1.9,3.15,4.6,6.15,7.35,8.5,9.7,11.15,12.6,13.9]
function olhos(v,tp,q,t){const p=PISCA.reduce((a,b)=>min(a,abs(t%14.4-b)/.07),1),o=v.o*max(.08,cl(p))
 for(const j of[-1,1]){const x=j*33+v.px*6,y=2+v.py*6
  G(x,y,q,0,()=>{if(tp==='zig')G(0,0,j,0,()=>P('M-15 -11L9 0L-15 11',ESC,7.5),1);else if(tp==='feliz')P('M-14 6Q0 -14 14 6',ESC,7)
   else{const h=17*o;E(0,0,13*min(1.15,.25*o+.8),max(2.6,h),ESC);if(o>.3){E(4+v.px*4,-6*o+v.py*6,4.8,5.6*min(1.15,o),'#fff');E(-4+v.px*2,6*o+v.py*3,2.2,2.4,'#ffffffaa')}}})
  const s=v.bt+j*v.sa*.3;G(j*33+v.px*2,-29+v.sb+j*-v.sa*9+v.py*2,j,0,()=>P(`M-17 ${14*s}Q0 ${-8-4*abs(s)} 18 ${-12*s}`,CB,9),1)}}
const rosto='M-86 -14C-84 -112 84 -112 86 -14C86 52 46 88 0 88C-46 88 -86 52 -86 -14Z'
function cabeca(v,bt,ot,t){const fx=v.ht*24,fy=v.hn*13
 for(const j of[-1,1]){E(j*86-v.ht*9,6-v.hn*5,15,20,S);E(j*85-v.ht*9,6-v.hn*5,9,13,B)}
 P(rosto,B);clip(rosto,()=>{P('M-100 -30L-60 18Q-32 72 70 64L90 100L-100 100Z',S);if(v.ve>.01)A(cl(v.ve)*.6,()=>R(-110,-120,220,230,m.V(-60,90,'#f2453d','#e8604b00')))})
 for(const j of[-1,1])G(-v.ht*6+v.kx*.12*j,v.ky*.1,j,0,()=>{P('M62 -64Q104 -50 97 4L82 10Q84 -22 62 -64Z',CB);E(86,-40,14+v.kx*.06*j,18,CB)},1)
 P(`M${-34+fx*.5} -76Q${-8+fx*.5} -94 ${30+fx*.5} -82`,'#ffd9b4',7)
 const kx=max(-30,min(30,v.kx)),ky=max(-24,min(30,v.ky));for(let i=0;i<3;i++)P(`M${-10+i*9+fx*.3} -93Q${-13+i*9+kx*.5} ${-112+ky*.6} ${-2+i*10+kx*1.1+2*sin(t*5+i)} ${-124+ky}`,CB,4)
 G(fx,fy,1,0,()=>{for(const j of[-1,1])E(j*55,28,15+4*v.ve,7+3*v.ve,v.ve>.3?'#e63c3c99':'#ea6a5f55')
  const[o,oq]=troca(ot,t),[b,bq]=troca(bt,t);olhos(v,o,oq,t)
  G(fx*.15,14+44*(1-bq),bq,0,()=>boca(b,t));E(fx*.25,20,20,15,S);E(-4+fx*.25,16,9,6,'#ffd0a5')
  const gy=max(-26,min(26,v.gy)),gx=max(-18,min(18,v.gx))
  for(const j of[-1,1])G(gx*.35+fx*.1,30+gy*.12,j,-.05+gy*.012+j*gx*.008+(b==='riso'?-.13:b==='triste'?.12:0)+.03*sin(t*3.1+j),()=>{P(`M-3 -6Q26 -16 46 2Q60 12 78 ${-8+gy*.7}Q76 28 44 26Q14 24 -3 10Z`,CB);P('M8 0Q28 -5 46 9','#6e5853',5)},1)})}
// v = leitor de canais; o = {boca, olho, mE, mD (listas de troca), botao, frente(fn)}
function bigode(le,t,o){const v={drop:o.drop||0};for(const k of['hx','hy','tl','st','cx','cy','hr','ht','hn','lx','ly','rx','ry','o','px','py','sb','bt','sa','inc','ve','pa','gel','dor','pr','by','bx','gy','gx','ky','kx'])v[k]=le(k,t)
 // respiração e deriva: nenhum canal fica morto
 const r=sin(t*4.9),an=1+v.ve*1.6;v.cy+=2.2*sin(t*4.9-.7)*an;v.cx+=1.8*sin(t*2.3);v.hr+=.012*sin(t*1.7+1);v.ly+=2.4*sin(t*4.9-1.1)*an;v.ry+=2.4*sin(t*4.9-1.4)*an;v.st+=.006*r*an;v.inc+=2.6*r*an
 if(v.gel>.05){v.hx+=v.gel*7*sin(t*25);v.cx-=v.gel*6*sin(t*25-.6)}
 if(v.hy<130)sombra(270+v.hx*.7,756,.9+v.hy*.0012,1.6)
 lit(()=>G(270,560,1,0,()=>{
  for(const j of[-1,1])perna(j,v,t)
  G(v.hx,v.hy+v.drop,1,v.tl*.5,()=>P('M-74 -24L74 -24L66 26Q0 44 -66 26Z',SH));
  const sx=j=>v.hx+j*72*cos(v.tl)+140*sin(v.tl),sy=j=>v.hy-(140+v.st*150)*cos(v.tl)+j*72*sin(v.tl)
  G(v.hx,v.hy,1-v.st*.55,v.tl,()=>{const b=102+v.inc,bx=max(-26,min(26,v.bx)),by=max(-34,min(34,v.by))*.8,w=68
   const ba=`M${-w} -152Q0 -180 ${w} -152Q${w+8+bx*.3} -104 ${b+bx} ${-52+by*.6}Q${b-4+bx} ${4+by} ${48+bx*.6} ${10+by}Q${bx} ${22+by} ${-48+bx*.6} ${10+by}Q${-b+4+bx} ${4+by} ${-b+bx} ${-52+by*.6}Q${-w-8+bx*.3} -104 ${-w} -152Z`
   P(ba,B);clip(ba,()=>{P('M-160 -200L-32 -200Q-58 -80 -30 60L-160 60Z',S);const top=-8-v.inc*.5+by*.75,d=`M-46 -190L-30 -190Q-30 -122 0 -120Q30 -122 30 -190L46 -190Q44 -120 160 -96L160 ${top}Q${bx} ${top+22} -160 ${top}L-160 -96Q-44 -120 -46 -190Z`
    P(d,CM);clip(d,()=>P('M-160 -200L-32 -200Q-58 -80 -30 60L-160 60Z',CS));for(const[q,z]of[[-9,-136],[1,-130],[11,-137],[-3,-143],[8,-146]])L(q,z,q+3,z+7,CB,2.6)
    P(`M${-9+bx} ${-30+by*.8}Q${bx} ${-20+by*.8} ${10+bx} ${-30+by*.8}`,CS,5)})
   if(o.cos)o.cos(v,bx,by)
   P('M-21 -164L-18 -204L18 -204L21 -164Q0 -148 -21 -164Z',S)},1+v.st)
  const braco=j=>{const hx=v.hx+(j<0?v.lx:v.rx),hy=v.hy+(j<0?v.ly:v.ry),ox=sx(j),oy=sy(j),d=hypot(hx-ox,hy-oy),l=max(mix(66,92,cl(d/170)),d/1.97)
   const a=ik(ox,oy,hx,hy,l,1),b=ik(ox,oy,hx,hy,l,-1),n=q=>q[0]*j+q[1]*.35,[ex,ey]=n(a)>n(b)?a:b;osso(ox,oy,ex,ey,42,36);osso(ex,ey,hx,hy,36,29);const[tp,q]=troca(j<0?o.mE:o.mD,t);mao(hx,hy,j,tp,q,t)}
  const atE=v.ly<-250&&abs(v.lx)>100,atD=v.ry<-250&&abs(v.rx)>100;if(atE)braco(-1);if(atD)braco(1)
  G(v.hx+v.cx+250*sin(v.tl),v.hy+v.cy-(262+v.st*190)*cos(v.tl),1-v.st*.4,v.hr+v.tl*.6,()=>cabeca(v,o.boca,o.olho,t),1+v.st*.7)
  if(!atE)braco(-1);if(!atD)braco(1)}));return v}
// vira-lata caramelo: reage com atraso a tudo. o = {abana: velocidade do rabo, lingua}
function caramelo(x,y,s,le,t,o={}){const dy=le('dy',t),tu=le('dt',t),n=le('dn',t),oy=max(-20,min(20,le('oy',t))),C='#dc9a52',D='#b06c36',W='#f8e2bd',su=cl(-dy/18);sombra(x,y,.5*s,1.2)
 lit(()=>G(x,y,s,0,()=>{
  // rabo nasce atrás do quadril e afina até a ponta
  G(30,-16,1,0,()=>{const w=sin(t*(o.abana||9)),p=[];for(let i=0;i<=48;i++){const u=i/48;p.push([8+34*u+w*16*u*u,-2-18*u-44*u*u,9.5*(1-.45*u)])}for(const[a,b,r]of p)E(a,b,r,r,D);for(const[a,b,r]of p.slice(37))E(a,b,r*.97,r*.96,W)})
  for(const j of[-1,1])E(j*32,-20,22,25,j<0?D:C)
  P('M-38 -8C-46 -60 -34 -112 0 -114C34 -112 46 -60 38 -8Z',C);clip('M-38 -8C-46 -60 -34 -112 0 -114C34 -112 46 -60 38 -8Z',()=>{P('M-60 -120L-14 -120Q-34 -60 -24 0L-60 0Z',D);P('M-17 4Q-25 -66 0 -92Q25 -66 17 4Z',W)})
  for(const j of[-1,1]){R(j*17-11,-46,22,44,C,11);E(j*18,-3,16,9,W);for(const k of[-1,1])L(j*18+k*5,-6,j*18+k*5,-1,D,2)}
  P('M-30 -84Q0 -66 30 -84','#d93b41',9);E(0,-69,6.5,6.5,'#ffd04a')
  G(tu*5,-128+dy*.8+1.5*sin(t*5),1,.06*sin(t*2.1)+tu*.12,()=>{const h='M-45 -6C-48 -54 48 -54 45 -6C48 34 22 44 0 44C-22 44 -48 34 -45 -6Z'
   P(h,C);clip(h,()=>P('M-60 -60L-26 -60Q-44 0 -12 50L-60 50Z',D))
   for(const j of[-1,1])G(j*35-tu*3,-36,j,.06-oy*.035-su*.5,()=>{P('M-12 2C-6 -20 24 -18 29 10C33 34 22 50 12 47C0 42 -8 18 -12 2Z','#96572b');P('M-5 4C4 -8 18 -6 22 12C24 28 18 38 12 38C5 32 -2 18 -5 4Z',D)},1)
   G(tu*12,n*8,1,0,()=>{E(0,20,27,21,W);if(su>.25)E(0,32,9,4+9*su,ESC);else P('M0 19L0 25M-11 25Q-5 31 0 25Q5 31 11 25',ESC,3.5)
    if(o.lingua&&su<=.25){const q=3*sin(t*16);P(`M-7 28L7 28L7 ${42+q}Q0 ${51+q} -7 ${42+q}Z`,'#ef7d80');L(0,30,0,40+q,'#d45f67',2)}
    P('M-11 7Q0 1 11 7Q9 18 0 19Q-9 18 -11 7Z',ESC);E(-4,9,3,2,'#ffffff88')
    const p=((t+1.1)%2.3)<.1;for(const j of[-1,1]){if(p)L(j*19-7,-7,j*19+7,-7,ESC,4);else{E(j*19,-7,7.5,9*(1+.3*su),ESC);E(j*19+2.5+tu*2,-10+n*2,2.6,3,'#fff')}P(`M${j*19-8} ${-23-6*su}Q${j*19} ${-28-8*su} ${j*19+8} ${-22-6*su}`,D,4.5)}})})},s*(1-dy*.003)))}
module.exports={bigode,caramelo,troca,osso,B,S}
