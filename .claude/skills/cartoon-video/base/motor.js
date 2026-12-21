// Base de desenho, boneco e cenários. Tempo em segundos (t), tela lógica 540x960.
const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath(__dirname+'/Inter.ttf','Inter')
const {sin,cos,PI,min,max,abs,hypot,atan2,sqrt,round,floor,exp}=Math
const X={c:null,t:0}
const cl=x=>min(1,max(0,x)),ease=x=>.5-.5*cos(PI*cl(x)),out=x=>1-(1-cl(x))**3,mix=(a,b,k)=>a+(b-a)*k
const back=x=>{x=cl(x);const s=1.9;return 1+(s+1)*(x-1)**3+s*(x-1)**2}
let seed=1;const rnd=()=>((seed=seed*16807%2147483647)/2147483647),semente=n=>{seed=n}
const make=(w=540)=>{const b=createCanvas(w*2,1920).getContext('2d');b.scale(2,2);b.lineCap=b.lineJoin='round';return b}
function G(x,y,s,r,f,h=abs(s)){const c=X.c;c.save();c.translate(x,y);c.rotate(r);c.scale(s,h);f();X.c.restore()}
function A(a,f){X.c.save();X.c.globalAlpha*=a;f();X.c.restore()}
function paint(p,k,w){const c=X.c;if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=k;c.fill(p)}}
const P=(d,k,w)=>paint(new Path2D(d),k,w)
const E=(x,y,a,b,k,w)=>{const p=new Path2D;p.ellipse(x,y,max(0,a),max(0,b),0,0,PI*2);paint(p,k,w)}
const R=(x,y,w,h,k,r=0,s)=>{const p=new Path2D;p.roundRect(x,y,w,h,r);paint(p,k,s)}
const L=(x,y,x2,y2,k,w)=>P(`M${x} ${y}L${x2} ${y2}`,k,w)
const V=(y,y2,...a)=>{const q=X.c.createLinearGradient(0,y,0,y2);a.forEach((k,i)=>q.addColorStop(i/(a.length-1),k));return q}
const rad=(x,y,r,...a)=>{const q=X.c.createRadialGradient(x,y,0,x,y,r);a.forEach((k,i)=>q.addColorStop(i/(a.length-1),k));return q}
function clip(d,f){X.c.save();X.c.clip(new Path2D(d));f();X.c.restore()}
function txt(s,x,y,n,k,w=0,al='center'){const c=X.c;c.font=n+'px Inter';c.textAlign=al;c.textBaseline='middle';if(w){c.lineWidth=w;c.strokeStyle='#161326';c.strokeText(s,x,y)}c.fillStyle=k;c.fillText(s,x,y)}
function cache(f,w){const o=X.c;X.c=make(w);f();const r=X.c.canvas;X.c=o;return r}
function tile(f,blur=0,W=540){const o=X.c,a=createCanvas(W*3*2,1920),c=a.getContext('2d');c.scale(2,2);c.lineCap=c.lineJoin='round';X.c=c
 for(let j=0;j<3;j++){semente(77);c.save();c.translate(W*j,0);f();c.restore()}
 const b=createCanvas(W*2,1920),q=b.getContext('2d');if(blur)q.filter=`blur(${blur*2}px)`;q.drawImage(a,-W*2,0);X.c=o;b.W=W;return{b,W}}
function roll({b,W},d){d=((d%W)+W)%W;for(let x=-d;x<541;x+=W)X.c.drawImage(b,x,0,W+.5,960)}

// ---------- paletas
const PELE={b:'#f0b184',s:'#cf8a63',tb:'#cf9468',ts:'#b27350'},PELE2={b:'#b87850',s:'#95593a',tb:'#935c3d',ts:'#7a4830'}
const HEROI={...PELE,cam:'#3b7fe4',camS:'#2a61bd',manga:'#4a8cec',faixa:'#dc3346',faixaS:'#a91f36',cabelo:'#3a2630',cabeloB:'#533641',sh:'#2b3559',shS:'#1c2444',tenis:'#e2434f',tenisS:'#b02c40'}
const AMIGO={...PELE2,cam:'#23937f',camS:'#1a6c62',manga:'#2fa892',faixa:'#f2b233',faixaS:'#c78518',cabelo:'#241a20',cabeloB:'#3a2a30',cachos:1,barba:1,semFita:1,sh:'#39405c',shS:'#272d46',tenis:'#f4f0e6',tenisS:'#c9c2b4'}
const VOVO={...PELE,cam:'#ee6fa4',camS:'#c74c83',manga:'#f58cb8',faixa:'#2fb8a6',faixaS:'#1d8b7d',cabelo:'#d9d6dc',cabeloB:'#f2f0f4',coque:1,oculos:1,sh:'#ee6fa4',shS:'#c74c83',calca:1,tenis:'#ffffff',tenisS:'#cfd4dc'}
const DOUTORA={...PELE2,cam:'#f6f8fa',camS:'#ccd6de',manga:'#ffffff',faixa:null,cabelo:'#2a1d22',cabeloB:'#46313a',coque:1,oculos:1,sh:'#4c86a8',shS:'#376782',calca:1,jaleco:1,tenis:'#ffffff',tenisS:'#cfd4dc'}

// ---------- peças
let pal=HEROI
function limb(x,y,x2,y2,w,v,tr,k,ks){const h=hypot(x2-x,y2-y),a=w/2,b=v/2
 G(x,y,1,atan2(y2-y,x2-x)-PI/2,()=>{const d=`M${-a} 0A${a} ${a} 0 0 1 ${a} 0L${b} ${h}A${b} ${b} 0 0 1 ${-b} ${h}Z`
  P(d,k||(tr?pal.tb:pal.b));clip(d,()=>R(-a-1,-a-2,w*.34,h+w+6,ks||(tr?pal.ts:pal.s)))})}
function ik(x,y,x2,y2,l,dir){let vx=x2-x,vy=y2-y,d=hypot(vx,vy)||1;if(d>l*1.995){const k=l*1.995/d;x2=x+vx*k;y2=y+vy*k;vx*=k;vy*=k;d=l*1.995}
 const r=sqrt(max(0,l*l-d*d/4));return[(x+x2)/2+dir*vy/d*r,(y+y2)/2-dir*vx/d*r,x2,y2]}
function tenis(tr){const b=tr?pal.tenisS:pal.tenis,s=tr?pal.tenisS:pal.tenisS
 const d='M-37 12L-35 -24Q-22 -32 -4 -22L22 -34L47 -14Q99 -10 102 16Z';P(d,b);clip(d,()=>{P('M-40 14L-38 -34L-14 -30L-16 14Z',s);P('M-20 14Q40 -2 110 8L110 20L-20 20Z',s)})
 P('M4 10L24 -13L41 -10L20 11Z','#ffe9c9');for(let j=0;j<3;j++)L(17+j*11,-29+j*6,8+j*11,-19+j*6,'#fff6e4',4)
 P('M-39 10Q38 16 101 9Q111 12 103 28Q100 32 92 32L-32 32Q-43 28 -39 10',tr?'#d8cfc4':'#fffaf0');P('M-38 24L104 24Q101 32 92 32L-32 32Q-38 31 -38 24Z',tr?'#b9aea4':'#d9cfc3')}
function chinelo(tr){const b=tr?pal.tb:pal.b,s=tr?pal.ts:pal.s
 R(-31,24,108,11,tr?'#173a70':'#1f56a8',5.5);R(-31,21,108,6,tr?'#c5ccd6':'#f4f7fb',3)
 const d='M-19 -30L19 -30Q21 -13 42 -5Q60 0 67 7Q76 15 69 22L-20 22Q-30 21 -27 6Q-21 -10 -19 -30Z';P(d,b);clip(d,()=>P('M-40 -30L-8 -30Q-14 0 -10 11Q20 17 80 16L80 30L-40 30Z',s))
 P('M57 6Q62 2 68 8',s,2.5);P('M66 13Q70 11 72 15','#ffd9bb',4)
 P('M2 22Q16 0 33 -7Q45 2 54 14',tr?'#173a70':'#1f56a8',7.5);E(33,-6,4.6,4.6,'#f4f7fb')}
function mao(tipo,tr,rot=0){const b=tr?pal.tb:pal.b,s=tr?pal.ts:pal.s
 if(tipo==='parede'){ // palma encostada numa superfície vertical à direita (x=12)
  P('M-13 12Q-16 -2 -9 -12L-5 -44Q-3 -52 4 -51Q12 -50 12 -42L12 16Q12 27 1 27Q-9 26 -13 12Z',b)
  clip('M-13 12Q-16 -2 -9 -12L-5 -44Q-3 -52 4 -51Q12 -50 12 -42L12 16Q12 27 1 27Q-9 26 -13 12Z',()=>R(-17,-54,10,84,s))
  P('M5 -46L4 -18',s,2);P('M-5 9Q-9 -8 -2 -19',b,11);P('M-10 10Q-14 -8 -6 -21',s,2.2);return}
 G(0,0,1,rot,()=>{
  if(tipo==='aponta'){L(8,-3,36,-5,b,10);E(0,0,19,18,b);P('M-6 12Q4 16 14 9',s,2.4);P('M10 4L17 5M9 10L15 11',s,2.2);return}
  if(tipo==='aberta'){for(let j=0;j<4;j++)L(6,-9+j*6,30-abs(j-1.3)*3,-13+j*8,b,8.5);E(0,0,18,18,b);L(2,-10,10,-25,b,9);return}
  if(tipo==='boca'){for(let j=0;j<4;j++)L(-9+j*6,-4,-8+j*6.5,-30+abs(j-1.5)*3,b,8);E(0,2,18,16,b);L(12,4,20,-9,b,8);P('M-5 -6L-5 -24M1.5 -6L1.5 -25M8 -6L8 -23',s,1.6);return}
  E(0,0,20,19,b);clip('M-21 -21H21V21H-21Z',()=>P('M-18 8Q-4 24 17 10L17 24L-20 24Z',s));E(1,-1,17,15,b)
  P('M-2 -11Q13 -13 15 -1',s,2.6);P('M3 -3Q12 -4 13 4',s,2.2)})}
function faixa(vel,calmo){const p=pal;G(-92,-27,1,-vel,()=>{for(const j of [1,0]){const n=j?104:142,a=[],b=[]
  for(let k=0;k<=24;k++){const u=k/24,lag=X.t*9.3-5.6*u-1.87*j,q=(calmo*.95+.18*j)*u,am=(1-calmo*.75)*u
   const x=-n*u*cos(q),y=j*5+n*u*sin(q)+am*(10*sin(lag)+4*sin(lag*.57)+14*j-9),h=(j?8:11)*(1-.35*u+.09*sin(lag));a.push([x,y-h]);b.push([x,y+h])}
  const d='M'+a.join('L')+'L'+b.reverse().join('L')+'Z';if(p.semFita)continue;P(d,j?p.faixaS:p.faixa);if(!j)clip(d,()=>P('M'+a.map(([x,y])=>[x,y+13]).join('L')+`L${a[24][0]} 200L0 200Z`,p.faixaS))}})}
const ESC='#2a202c'
function cabeca(f,o={}){const p=pal,look=o.look||0,t=X.t
 const face='M-88 -20C-81 -114 59 -129 84 -36Q88 -24 89 -10C92 -6 103 -4 103 5Q103 14 87 15C80 60 51 86 12 88C-46 91 -96 46 -88 -20Z'
 if(p.cachos)for(let j=0;j<8;j++)E(-84+j*21,-44-46*sin((j+.6)*.42),25,25,p.cabelo)
 if(p.coque){E(-62,-92,34,32,p.cabelo);E(-56,-99,20,17,p.cabeloB)}
 P(face,p.b);clip(face,()=>P('M-100 -30L-60 20Q-20 66 84 46L90 100L-100 100Z',p.s))
 P('M-53 58Q-103 31 -94 -24C-88 -101 -10 -121 41 -89Q68 -73 79 -49Q5 -47 -14 -26L-46 45Z',p.cabelo);P('M-78 -62Q-42 -116 30 -93Q56 -84 70 -62Q8 -104 -78 -62',p.cabeloB)
 if(p.barba){P('M-38 40Q-18 100 34 86Q74 70 84 34Q72 26 58 22Q40 20 32 34Q10 50 -38 40Z',p.cabelo);E(61,40,23,15,p.s)}
 if(p.faixa){P('M-96 -43Q-20 -55 81 -56L89 -30Q-24 -27 -98 -14Z',p.faixa);clip('M-96 -43Q-20 -55 81 -56L89 -30Q-24 -27 -98 -14Z',()=>P('M-100 -22Q-10 -38 92 -40L92 -20L-100 0Z',p.faixaS));E(-94,-28,12,14,p.faixa);P('M-100 -35Q-92 -38 -87 -32','#ff8a86',2.6)}
 E(-22,10,15,20,p.s);E(-20,10,11,16,p.b);P('M-25 2Q-13 3 -17 16',p.s,3.4)
 if(f!=='calmo')E(46,24,15,6,'#ea6a5f66')
 const eye=(dx=0)=>{E(50+dx+look,0,10.5,14.5,ESC);E(53.5+dx+look*1.2,-5,3.4,4,'#fff')}
 const blink=(t%3.1)<.1,mouth=(d,w=6)=>P(d,ESC,w)
 const fala=()=>{const a=abs(sin(t*17))*.7+abs(sin(t*7.3))*.3;E(60,39,12,4+10*a,ESC);if(a>.4)E(59,44+3*a,6,2.6*a+1,'#ea8878')}
 if(f==='dor'){P('M16 -35L58 -19M27 -13L48 0L28 12',ESC,8);R(36,28,40,27,'#fff8ec',11);R(36,28,40,27,ESC,11,6);L(40,41.5,73,41.5,ESC,3);L(52,31,52,52,ESC,2.4);L(63,31,63,52,ESC,2.4)}
 else{if(blink||f==='calmo')P('M38 2Q49 9 61 2',ESC,6);else eye()
  if(f==='foco'){P('M28 -27Q42 -27 62 -15',ESC,7);mouth('M47 40Q59 34 71 39')}
  if(f==='choque'){P('M31 -30Q45 -40 61 -28',ESC,6);E(60,40,12,16,ESC);E(59,48,7,5,'#ea8878')}
  if(f==='riso'){P('M31 -24Q44 -33 60 -24',ESC,6);const d='M42 28Q60 34 77 24Q74 53 56 51Q44 48 42 28Z';P(d,ESC);clip(d,()=>{P('M40 24L80 20L78 32Q60 38 42 34Z','#fff');E(58,52,11,7,'#ea8878')})}
  if(f==='sorriso'||f==='calmo'){P('M31 -24Q44 -33 60 -23',ESC,6);mouth('M43 31Q58 45 75 25')}
  if(f==='malandro'){P('M30 -21Q44 -22 60 -30',ESC,7);mouth('M46 38Q62 42 76 26')}
  if(f==='fala'){P('M31 -28Q45 -37 61 -27',ESC,6);fala()}
  if(f==='duvida'){P('M29 -35Q43 -42 60 -33',ESC,6.5);mouth('M46 41Q52 35 58 40T72 38')}}
 if(p.oculos){E(50,0,22,23,'#ffffff22');E(50,0,22,23,ESC,5);L(28,-2,-8,2,ESC,5)}
 if(o.suor)for(let j=0;j<2;j++){const u=((t*.7+j*.5)%1),z=.62*sin(PI*u)**.6;G(10-10*j-9*u,-16+16*u+46*u*u,z,.1,()=>{P('M0 -19C-1 -13 -11 -5 -11 1A11 11 0 1 0 11 1C11 -5 3 -12 0 -19','#8fdcf0');E(-4,2,2.6,3.6,'#fff')})}}
const KEYS=[[18,78,.47],[78,54,.19],[129,31,-.1],[104,10,-.13],[66,0,0],[23,0,0],[-20,0,0],[-63,0,.075],[-103,2,.25],[-144,17,.51],[-173,36,.78],[-182,62,1.06],[-164,91,1.21],[-127,113,1.15],[-83,117,.96],[-35,105,.69]]
const CH=255
function passo(ph,bounce){const u=((ph/(PI*2))%1+1)%1*16,i=floor(u),v=u-i
 const q=k=>{const[a,b,e,d]=[-1,0,1,2].map(j=>KEYS[(i+j+16)%16][k]);return b+.5*v*(e-a+v*(2*a-5*b+4*e-d+v*(3*(b-e)+d-a)))}
 const p=q(2);return[q(0),CH-bounce-max(0,q(1))-.88*(30*cos(p)+max(103*sin(p),-35*sin(p))),p]}
// Quadril em (x,y). pés e mãos em coordenadas do quadril; sem informar, o boneco corre.
function pessoa(o){const{x,y,s=1,lean=.12,ph=0,pal:pp=HEROI,face='foco',slim=0,flip=0,pe='tenis',bj=.02}=o
 const ant=pal;pal=pp;const corre=!o.pes,b=corre?-9+11*cos(2*ph+1.4):0,sq=1+(o.sq||0)
 G(x,y+b*s,flip?-s:s,o.rot||0,()=>{
  const pes=o.pes||[passo(ph,b),passo(ph+PI,b)]
  const tl=o.lean===undefined&&corre?.14+.025*sin(ph):lean
  const perna=tr=>{const[h,k,pi=0]=pes[tr?1:0],[kx,ky,fx,fy]=ik(0,0,h,k,123,1)
   limb(kx,ky,fx,fy,38,30,tr,pal.calca&&(tr?pal.shS:pal.sh),pal.calca&&pal.shS);limb(0,0,kx,ky,54,39,tr,pal.calca&&(tr?pal.shS:pal.sh),pal.calca&&pal.shS)
   if(!pal.calca){const a=atan2(kx,ky);G(0,0,1,-a,()=>{const d='M-41 -26Q0 -44 41 -26L39 78Q38 88 28 88L-28 90Q-40 90 -41 80Z';P(d,tr?pal.shS:pal.sh);clip(d,()=>{if(!tr)R(-45,-50,27,150,pal.shS);R(-45,72,90,5,'#5d6b94')})})}
   G(fx,fy,.88,pi,()=>{if(pe==='chinelo')return chinelo(tr)
    if(o.meia){R(-19,-74,38,84,tr?'#d9dbe2':'#fffdf6',6);R(-19,-66,38,6,'#3b7fe4');R(-19,-55,38,6,'#e2434f')}else if(!pal.calca)R(-19,-30,38,24,tr?'#d9dbe2':'#fffdf6',5);tenis(tr)})}
  const braco=tr=>{const m=o.maos&&o.maos[tr?1:0],ox=tr?24:-16,oy=-127;let ex,ey,hx,hy,tipo='punho',r=0
   if(m){const c0=cos(tl),s0=sin(tl),mx=m[0]*c0+m[1]*s0,my=-m[0]*s0+m[1]*c0;[ex,ey,hx,hy]=ik(ox,oy,mx,my,96,-(m[4]||1));tipo=m[2]||'punho';r=m[3]||0}
   else{const w=sin(ph+.43)*(tr?1:-1),a=tl-.19+w*.84,q=a+1.48+.19*w;ex=ox+95*sin(a);ey=oy+95*cos(a);hx=ex+96*sin(q);hy=ey+96*cos(q)}
   limb(ex,ey,hx,hy,35,27,tr,pal.jaleco&&(tr?pal.camS:pal.cam),pal.jaleco&&pal.camS);limb(ox,oy,ex,ey,39,35,tr)
   G(ox,oy,1,-atan2(ex-ox,ey-oy),()=>{const d=pal.jaleco?'M-27 -8Q0 -38 27 -8L24 100L-24 100Z':'M-27 -6Q-25 -28 0 -28Q25 -28 27 -6L28 52Q0 60 -28 52Z';P(d,tr?pal.camS:pal.manga);if(!tr)clip(d,()=>R(-30,-32,21,140,pal.camS))})
   G(hx,hy,1,0,()=>{if(m&&m[5])m[5]();mao(tipo,tr,tipo==='parede'?-tl:r||(tipo==='punho'?atan2(hy-ey,hx-ex):0))})}
  G(0,0,1,tl,()=>braco(true));perna(true);perna(false);E(0,-5,50,36,pal.sh)
  G(0,0,1,tl,()=>{P('M-15 -144L-11 -213L28 -214L15 -145Z',pal.s)
   G(0,0,(slim?.76:1)+(corre?bj*sin(2*ph):o.resp===0?0:.008*sin(X.t*4)),0,()=>{const d=pal.jaleco?'M-56 70Q-70 -165 -10 -177Q50 -183 72 -70Q80 0 74 70Z':'M-54 8Q-76 -165 -10 -177Q55 -185 81 -61Q91 -23 69 7Q4 18 -54 8';P(d,pal.cam)
    clip(d,()=>{P('M-100 90L-100 -190L-26 -190Q-44 -80 -18 90Z',pal.camS);if(!pal.jaleco){P('M-70 -2Q10 14 90 -4L90 20L-70 20Z',pal.camS);P('M-80 -67Q9 -73 92 -89L92 -75Q9 -58 -80 -53Z','#ffffffb0')}else{L(40,-160,52,70,pal.camS,4);E(58,-40,4,4,pal.sh);E(60,0,4,4,pal.sh)}})},sq)
   G(29,-253,1,(o.cab??-tl*.75)+.02*sin(X.t*3),()=>{if(pal.faixa)faixa(tl*.25+(o.cab??-tl*.75),o.calmo??(corre?0:1));cabeca(face,o)})
   braco(false)})})
 pal=ant;}
const pesEmPe=[[12,227,0],[-26,227,0]]
// luz de contorno
let buf=make(),mk=make()
function lit(fn,ouro){if(X.cru)return fn();const o=X.c;X.c=buf;buf.clearRect(0,0,540,960);buf.save();fn();buf.restore()
 if(ouro){buf.save();buf.globalCompositeOperation='source-atop';R(0,0,540,960,'#e8b12ccc');buf.restore()}
 X.c=mk;mk.clearRect(0,0,540,960);mk.save();mk.drawImage(buf.canvas,ouro?0:2.2,ouro?0:-1.2,540,960);mk.globalCompositeOperation='source-in';R(0,0,540,960,ouro?'#fff6a8':'#fff1bb');mk.restore()
 X.c=o;o.save();o.shadowColor=ouro?'#ffd12d':'#ffdf9270';o.shadowBlur=ouro?34:9;o.drawImage(mk.canvas,0,0,540,960);o.shadowBlur=0
 if(ouro)for(let i=0;i<4;i++)o.drawImage(mk.canvas,2*cos(i*PI/2),2*sin(i*PI/2),540,960)
 o.drawImage(buf.canvas,0,0,540,960);o.restore()}
// boneco de frente (hip em x,y)
function frente(o){const{x,y,s=1,face='riso',forca=1,bar=0}=o,b=HEROI;pal=b;const t=X.t
 G(x,y,s,0,()=>{
  for(const j of[-1,1]){limb(j*27,0,j*33,124,50,37,0);limb(j*33,118,j*34,212,36,30,0);R(j*34-19,176,38,48,'#fffdf6',6);R(j*34-19,184,38,6,'#3b7fe4');R(j*34-19,194,38,6,'#e2434f')
   G(j*36,232,1,0,()=>{P('M-27 14Q-29 -24 0 -26Q29 -24 27 14Z',b.tenis);P('M-27 14Q-29 -24 -8 -25Q-16 -4 -13 14Z',b.tenisS);for(let i=0;i<3;i++)L(-9,-14+i*8,9,-14+i*8,'#fff6e4',4);R(-31,10,62,15,'#fffaf0',7);R(-31,18,62,7,'#d9cfc3',4)})}
  P('M-62 -22L62 -22L66 74Q40 86 8 78L0 30L-8 78Q-40 86 -66 74Z',b.sh);P('M-62 -22L-30 -22L-34 82Q-54 82 -66 74Z',b.shS)
  // braços flexionados
  for(const j of[-1,1]){const ex=j*152,ey=-118-14*forca,hx=j*(154-10*forca),hy=-208-10*forca
   limb(j*66,-140,ex,ey,42,38,0);E(j*112,-144-8*forca,27,15+9*forca,pal.b);limb(ex,ey,hx,hy,36,28,0);G(hx,hy-8,1,0,()=>{R(-19,-19,38,36,pal.b,14);for(let i=0;i<3;i++)L(-8+i*8,-14,-8+i*8,-2,pal.s,2.4);L(-12,6,9,5,pal.s,2.4)})
   G(j*66,-140,1,atan2(ey+140,ex-j*66)-PI/2,()=>{P('M-29 -8Q0 -38 29 -8L26 44Q0 52 -26 44Z',b.manga)})}
  const d='M-70 -150Q0 -182 70 -150Q78 -90 '+(84+bar)+' -40Q86 0 62 8Q0 20 -62 8Q-86 0 -'+(84+bar)+' -40Q-78 -90 -70 -150Z';P(d,b.cam);clip(d,()=>{P('M-120 -200L-34 -200Q-52 -90 -30 30L-120 30Z',b.camS);P('M-120 -76Q0 -60 120 -76L120 -62Q0 -46 -120 -62Z','#ffffffb0')})
  P('M-19 -160L-17 -196L17 -196L19 -160Q0 -146 -19 -160Z',b.s)
  G(0,-262,1,.04*sin(t*6),()=>{
   G(62,-28,1,0,()=>{faixa(0,.2)},1)
   for(const j of[-1,1]){E(j*84,4,15,20,b.s);E(j*83,4,9,13,b.b)}
   const f='M-84 -14C-82 -112 82 -112 84 -14C84 50 44 86 0 86C-44 86 -84 50 -84 -14Z';P(f,b.b);clip(f,()=>P('M-100 -30L-58 20Q-30 70 70 62L90 100L-100 100Z',b.s))
   P('M-85 -22C-86 -122 86 -122 85 -22Q40 -46 0 -44Q-40 -46 -85 -22Z',b.cabelo);P('M-66 -66Q0 -124 66 -66Q0 -98 -66 -66',b.cabeloB)
   P('M-87 -46Q0 -66 87 -46L87 -20Q0 -38 -87 -20Z',b.faixa);P('M-87 -30Q0 -48 87 -30L87 -20Q0 -38 -87 -20Z',b.faixaS)
   for(const j of[-1,1]){if(face==='riso')P(`M${j*32-13} 8Q${j*32} -9 ${j*32+13} 8`,ESC,7);else{E(j*32,4,10,14,ESC);E(j*32+3,-1,3.4,4,'#fff')}
    E(j*50,26,14,6,'#ea6a5f66');P(`M${j*32-15} -14Q${j*32} -23 ${j*32+15} -14`,ESC,6)}
   P('M-5 18Q0 23 6 18',b.s,4);const m='M-27 34Q0 42 27 34Q22 66 0 66Q-22 66 -27 34Z';P(m,ESC);clip(m,()=>{P('M-30 30Q0 38 30 30L28 42Q0 50 -28 42Z','#fff');E(0,66,15,9,'#ea8878')})})})}

// ---------- cenários
function raios(x,y,k='#fff2c8',n=25,vel=0,a=.36){A(a,()=>G(x,y,1,vel,()=>{const q=rad(0,0,850,k,k+'00');for(let j=0;j<n;j++){X.c.rotate(PI*2/n);P('M0 0L850 -42L850 46Z',q)}}))}
function sol(x,y,r=46){X.c.save();X.c.globalCompositeOperation='screen';E(x,y,300,300,rad(x,y,300,'#fff0c4ff','#ff9aa866','#ff99cf00'));X.c.restore();E(x,y,r,r,'#fff7d9')}
const ceu=cache(()=>{R(0,0,540,960,V(0,545,'#5a50a0','#c987b6','#ffcfae'));raios(452,134);for(const[x,y,w]of[[80,250,150],[330,310,190],[200,120,120]])R(x-w/2,y,w,13,'#ffffff26',7)})
const arq=tile(()=>{for(let j=0;j<20;j++)E(j*27+rnd()*14,396+rnd()*26,42,40,'#6a6390');for(const x of[90,360]){L(x,190,x,414,'#6b5f88',7);R(x-38,172,76,38,'#8f82a0',5);for(let k=0;k<8;k++)E(x-27+k%4*18,183+16*floor(k/4),6,6,'#ffeccb')}
 R(-1,405,542,150,'#8d82a0');R(-1,405,542,14,'#564c72');for(let j=0;j<6;j++)R(-1,432+j*18,542,6,'#a69ab4');for(let j=0;j<5;j++)R(j*108,405,9,150,'#564c72')},1.6)
const grama=tile(()=>{R(-1,540,542,108,'#6fa964');for(let j=0;j<4;j++)R(j*135,540,68,108,'#80b86c')},1)
const pista=tile(()=>{R(-1,640,542,320,'#d4573f');for(let j=0;j<300;j++){const y=645+rnd()*310,x=rnd()*500;L(x,y,x+8+rnd()*26,y,rnd()>.5?'#b9452f55':'#ee846266',1.6)};for(let j=0;j<4;j++)P(`M${135*j} 640L${135*j+26} 640L${135*j-34} 960L${135*j-74} 960Z`,'#c94f38')})
function estadio(d,chuva){X.c.drawImage(ceu,0,0,540,960);roll(arq,d*.13);roll(grama,d*.42);roll(pista,d);for(const[y,w]of[[652,2.5],[700,3.5],[779,4.5],[908,7]])L(-5,y,548,y-5,'#fff1dc',w)
 R(0,640,540,70,V(640,710,'#ffd9b060','#ffd9b000'));if(!chuva)sol(452,134)}
const ceuRua=cache(()=>{R(0,0,540,960,V(0,600,'#5f86dc','#b9b6e6','#ffd3b4'));raios(440,120,'#fff6d8',22,0,.28);for(const[x,y,w]of[[110,200,130],[150,186,70],[330,290,160],[300,276,80]])R(x-w/2,y,w,22,'#ffffff66',11)})
const morro=tile(()=>{for(const[x,r]of[[40,120],[230,160],[430,130]])E(x,520,r,130,'#7f8fc4');R(-1,500,542,200,'#7f8fc4')},2)
const casas=tile(()=>{const cor=[['#f6c667','#d9a143'],['#7fc4c9','#5a9fa8'],['#f19a86','#cf7363'],['#f3e3c3','#d3bd95'],['#a8c98a','#82a766']]
 for(let j=0;j<5;j++){const x=j*216,[a,b]=cor[j];R(x,418,208,216,a);R(x,418,44,216,b);P(`M${x-12} 422L${x+26} 372L${x+184} 372L${x+220} 422Z`,'#b5533f');for(let k=0;k<7;k++)L(x+30+k*25,374,x+6+k*33,420,'#95402f',3);R(x-12,420,232,9,'#8d3b2c')
  R(x+120,500,58,134,'#7a4a36',5);R(x+127,508,44,50,'#8f5b43',3);E(x+169,572,4,4,'#ffd879')
  R(x+52,486,54,62,'#fffaf0',4);R(x+57,491,21,52,'#6b93b5');R(x+81,491,20,52,'#83abca');R(x+48,548,62,8,'#fffaf0',3)
  if(j%2){for(let k=0;k<3;k++)E(x+60+k*18,545-k%2*5,12,11,'#5a9950');for(let k=0;k<3;k++)E(x+58+k*18,540-k%2*6,4,4,'#f0657e')}}},1,1080)
const frenteRua=tile(()=>{for(const x of[60,560]){L(x,160,x,664,'#6e6470',11);L(x-42,196,x+42,196,'#6e6470',8);for(const k of[-34,34])E(x+k,190,5,7,'#4d4550')}
 for(let j=0;j<3;j++){P(`M0 ${200+j*14}Q300 ${262+j*14} 560 ${200+j*14}Q820 ${262+j*14} 1080 ${200+j*14}`,'#4d4550aa',2)}
 for(const[x,k]of[[270,1],[830,.86]])G(x,650,k,0,()=>{R(-10,-160,20,160,'#7b5238',6);R(-10,-160,8,160,'#5f3d29');for(const[a,b,r,q]of[[0,-210,70,'#4c9152'],[-44,-176,48,'#4c9152'],[46,-180,50,'#4c9152'],[14,-226,48,'#69b060'],[40,-196,34,'#69b060']])E(a,b,r,r*.92,q)})},.6,1080)
const calcada=tile(()=>{R(-1,634,542,20,'#cfc0ad');R(-1,654,542,190,'#e0ccb4');for(let j=0;j<4;j++)P(`M${j*135} 654L${j*135+4} 654L${j*135-50} 844L${j*135-56} 844Z`,'#c4ad95');L(-1,735,541,735,'#c4ad95',3);R(-1,840,542,16,'#f5e9d8');R(-1,856,542,10,'#a08f80');R(-1,866,542,100,'#5c5a6c');R(60,908,180,9,'#f2d277',3)})
function rua(d){X.c.drawImage(ceuRua,0,0,540,960);sol(440,120,38);roll(morro,d*.05);roll(casas,d*.2);roll(frenteRua,d*.42);roll(calcada,d)}
const sombra=(x,y,s,a=1)=>A(a,()=>E(x,y,128*s,11*s,'#3a1c3040'))
function poeira(x,y,u,k='#f0d9bd'){if(u<=0||u>=1)return;A(.85*(1-u),()=>{for(let j=0;j<6;j++)E(x-(24+j*13)*out(u),y-(5+j%3*15)*out(u),(5+j%3*4)*(1+u),(5+j%3*4)*(1+u),k)})}
function vento(d,n=7,a=.4,y0=300,y1=720){A(a,()=>{for(let j=0;j<n;j++){const y=y0+(j*137)%(y1-y0),w=90+(j*53)%120,x=640-((d*1.7+j*211)%900+900)%900;L(x,y,x+w,y,'#fff8e4',2.4)}})}
function brilho(x,y,r,k='#fff6cf'){G(x,y,r,0,()=>P('M0 -21Q2 -2 21 0Q2 2 0 21Q-2 2 -21 0Q-2 -2 0 -21Z',k))}
function estouro(x,y,u,r=90,n=10,k='#fff4d7'){if(u<=0||u>=1)return;const q=out(u);for(let j=0;j<n;j++){const a=j*PI*2/n;L(x+r*(.55+.5*q)*cos(a),y+r*(.55+.5*q)*sin(a),x+r*(.75+.75*q)*cos(a),y+r*(.75+.75*q)*sin(a),k,7*(1-u)+.5)}}
module.exports={X,cl,ease,out,mix,back,rnd,semente,make,G,A,P,E,R,L,V,rad,clip,txt,cache,tile,roll,HEROI,AMIGO,VOVO,DOUTORA,ESC,pessoa,pesEmPe,frente,mao,tenis,chinelo,cabeca,limb,faixa,ik,lit,raios,sol,estadio,rua,sombra,poeira,vento,brilho,estouro,usar:p=>{pal=p}}
