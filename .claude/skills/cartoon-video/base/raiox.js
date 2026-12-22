// Raio X do próprio personagem, na mesma pose e no mesmo lugar: a faixa de luz desce e mostra o que tem dentro dele.
// varredura(t, inicio, fim, normal, dentro): pinta a cena normal e, onde a faixa passou, a cena em raio X. fim = null deixa em raio X.
// corpoRaiox(le,t,atores,{cheio, solta, sobe, some, cerebro, comida}) desenha a silhueta e os órgãos presos ao corpo dele.
const m=require('./motor.js'),{bigode}=require('./bigode.js'),{X,cl,ease,mix,G,A,P,E,R,L,V,rad,clip,make,cache}=m,{sin,cos,PI,abs,max,min}=Math
const AZ='#8deaff',CLARO='#d8f6ff'
const fundo=cache(()=>{R(-60,-60,660,1080,rad(270,430,660,'#1d5a78','#123c58','#0a2238'));for(let i=0;i<14;i++)L(i*42,0,i*42,960,'#7fe3ff0d',2);for(let i=0;i<24;i++)L(0,i*42,540,i*42,'#7fe3ff0d',2)})
const fundoRaiox=()=>X.c.drawImage(fundo,0,0,540,960)
const cru=(c,f)=>{c.save();c.setTransform(1,0,0,1,0,0);f(c);c.restore()}
const pintado=(base,cor)=>{const c=make();c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0);c.globalCompositeOperation='source-in';c.fillStyle=cor;c.fillRect(0,0,1080,1920);return c.canvas}
const EST='M292 462C290 496 276 510 250 512C196 516 176 560 196 604C218 652 300 656 338 612C376 566 366 500 326 490C316 486 316 474 316 462Z'
const INT='M-60 -20C-30 -30 34 -30 62 -20C80 -8 34 -7 0 -6C-44 -5 -74 0 -56 9C-30 19 32 18 52 9'
// caminho do aviso, medido do quadril: intestino -> ao lado da coluna -> cérebro
const ROTA=[[-52,4],[-66,-34],[-50,-84],[-24,-128],[-12,-168],[-10,-214],[-6,-306]]
function ponto(u){const n=ROTA.length-1,k=min(n-1,Math.floor(u*n)),v=u*n-k,g=i=>ROTA[max(0,min(n,i))],[a,b,c,d]=[g(k-1),g(k),g(k+1),g(k+2)];return[0,1].map(i=>.5*(2*b[i]+(c[i]-a[i])*v+(2*a[i]-5*b[i]+4*c[i]-d[i])*v*v+(3*b[i]-a[i]-3*c[i]+d[i])*v**3))}
const aviso=(x,y,k)=>G(x,y,k,0,()=>{E(0,0,17,17,'#b98208');E(0,-1.5,15,15,'#ffd84a');E(-5,-7,4,3,'#fff6c4');for(const j of[-1,1])E(j*5,-1,2.3,3,'#3a2a12');P('M-5 5Q0 10 5 5','#3a2a12',2.2)})
function corpoRaiox(le,t,atores,{cheio=0,solta=0,sobe=0,some=0,cerebro=0,comida=-1}={}){
 const o=X.c,M=o.getTransform(),s=make();s.setTransform(M);X.c=s;X.cru=1;const v=bigode(le,t,{...atores,semSombra:1});X.cru=0;X.c=o
 const borda=pintado(s.canvas,AZ),corpo=pintado(s.canvas,'#3f9fc2'),w=5*Math.sqrt(M.a)
 cru(o,c=>{for(let i=0;i<14;i++)c.drawImage(borda,w*cos(i*PI/7),w*sin(i*PI/7));c.drawImage(corpo,0,0);c.globalCompositeOperation='multiply';c.globalAlpha=.6;c.drawImage(s.canvas,0,0)}) // o desenho original por baixo mantém rosto e bigode legíveis
 G(270,560,1,0,()=>{
  G(v.hx,v.hy,1-v.st*.55,v.tl,()=>{
   for(let i=0;i<8;i++)R(-7,-172+i*21,14,15,CLARO+'88',4)
   for(let i=0;i<4;i++)for(const j of[-1,1])G(0,0,j,0,()=>P(`M9 ${-150+i*15}C38 ${-160+i*15} 62 ${-150+i*16} ${60+i*4} ${-130+i*15}`,CLARO+'66',5.5),1)
   L(16,-196,16,-128,'#e88c8c',11);L(14,-194,14,-130,'#ffb9ad',3)
   if(comida>=0)for(let i=0;i<3;i++){const q=(comida-i*.2)/.55;if(q>0&&q<1)E(16,-196+82*q*q,7,6,['#c9743f','#7fb04f','#ffd05c'][i])}
   G(8,-82,.52,0,()=>{X.c.translate(-262,-560);P(EST,'#e88c8c');clip(EST,()=>{const y=mix(664,520,cl(cheio));R(150,y,260,200,'#8f4a2c');for(let i=0;i<9;i++)E(206+i*19,y+20+(i*37%64),9,7,i%3?'#c9743f':'#7fb04f')});P(EST,'#ffc4b6',6)})
   P(INT,'#b95f74',19);P(INT,solta>0?'#ffb0a8':'#ee9aa4',14);P(INT,'#ffc9c6',3)},1+v.st)
  // cérebro, no alto da cabeça e acima do rosto
  G(v.hx+v.cx+250*sin(v.tl),v.hy+v.cy-(262+v.st*190)*cos(v.tl),1-v.st*.4,v.hr+v.tl*.6,()=>G(v.ht*8,-60,.62,0,()=>{if(cerebro>.02)A(cerebro,()=>E(0,0,130,96,rad(0,0,130,'#ffe27acc','#ffe27a00')))
   P('M-70 12C-84 -22 -56 -60 -18 -58C6 -74 50 -62 58 -36C84 -24 82 18 56 28C40 48 -10 46 -24 34C-48 44 -68 32 -70 12Z',m_(cerebro));for(const d of['M-46 -20C-30 -38 -12 -24 -20 -8','M-4 -50C10 -34 2 -22 16 -14','M30 -36C46 -26 34 -8 50 2','M-44 14C-26 0 -12 18 4 8C16 0 26 18 40 14'])P(d,'#9c5670',5)}))
  G(v.hx,v.hy,1,0,()=>{A(.55,()=>P('M'+Array.from({length:31},(_,i)=>ponto(i/30).join(' ')).join('L'),'#ff8f86',4))
   for(let i=0;i<4;i++){const u=min(sobe*1.42-i*.14,.95-i*.14),z=cl(some*1.6-i*.18),n=cl(solta*4-i*.8);if(n<=0||z>=1)continue;const[x,y]=ponto(max(.0+i*.035,u));A(1-z,()=>aviso(x,y-14*z,.74*n*(1-.4*z)));if(z>0)for(let k=0;k<4;k++)A(.8*sin(PI*z),()=>E(x+15*z*cos(k*1.57+i),y-20*z+11*z*sin(k*1.57+i),8*sin(PI*z),7*sin(PI*z),'#e6f1f7'))}})})
 return v}
const m_=k=>k>.5?'#ffb3a0':'#d98fa6'
function varredura(t,ini,fim,normal,dentro,dur=.6){const k=ease((t-ini)/dur),v=fim===null?0:ease((t-fim)/dur),y=v>0?960*(1-v):960*k
 const so=(a,b,f)=>{X.c.save();X.c.beginPath();X.c.rect(0,a,540,b-a);X.c.clip();f();X.c.restore()}
 if(y<960)so(y,960,normal);if(y>0)so(0,y,dentro)
 if(y>0&&y<960){R(0,y-46,540,46,V(y-46,y,'#8deaff00','#8deaff88'));R(0,y-4,540,8,'#eafcff')}}
module.exports={corpoRaiox,fundoRaiox,varredura}
