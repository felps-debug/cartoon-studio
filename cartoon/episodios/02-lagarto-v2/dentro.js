// Plano de explicação pronto: corpo do Seu Bigode em raio X, tela cheia. Serve de padrão de capricho para as outras visões de dentro.
// dentro(t,{cheio:0..1 comida no estômago, avisos:0..1 mensageiros subindo até o cérebro, some:0..1 eles evaporam, cerebro:0..1 aceso})
const m=require('./motor.js'),{X,cl,mix,G,A,P,E,R,L,V,rad,clip,cache}=m,{sin,cos,PI,max,abs}=Math
const CORPO='M270 96C196 96 160 150 166 212C170 262 204 296 232 304L230 338C170 350 112 366 88 424C66 480 54 590 60 700L112 704C112 640 120 580 134 530C122 610 112 690 130 760C146 820 180 850 190 1000L350 1000C360 850 394 820 410 760C428 690 418 610 406 530C420 580 428 640 428 704L480 700C486 590 474 480 452 424C428 366 370 350 310 338L308 304C336 296 370 262 374 212C380 150 344 96 270 96Z'
const fundo=cache(()=>{R(0,0,540,960,rad(270,430,640,'#1d5a78','#123c58','#0a2238'));for(let i=0;i<14;i++)L(i*42,0,i*42,960,'#7fe3ff0c',2);for(let i=0;i<24;i++)L(0,i*42,540,i*42,'#7fe3ff0c',2)
 P(CORPO,'#2f86a6');P(CORPO,'#8deaff',5);clip(CORPO,()=>{P('M270 96C196 96 160 150 166 212C170 262 204 296 232 304L190 1000L60 1000L40 90Z','#ffffff0d');const o='#d8f6ff55'
  for(let i=0;i<11;i++)R(256,318+i*47,28,34,o,9);for(let i=0;i<4;i++)for(const j of[-1,1])G(270,0,1,0,()=>{X.c.scale(j,1);P(`M20 ${384+i*36}C80 ${366+i*36} 122 ${384+i*38} 116 ${430+i*36}`,o,11)})})})
const EST='M292 462C290 496 276 510 250 512C196 516 176 560 196 604C218 652 300 656 338 612C376 566 366 500 326 490C316 486 316 474 316 462Z'
// caminho do mensageiro: intestino -> sangue ao lado da coluna -> cérebro
const ROTA=[[300,742],[392,690],[404,560],[372,430],[318,350],[300,270],[284,212]]
function ponto(u){const n=ROTA.length-1,k=Math.min(n-1,Math.floor(u*n)),v=u*n-k,g=i=>ROTA[max(0,Math.min(n,i))],[a,b,c,d]=[g(k-1),g(k),g(k+1),g(k+2)];return[0,1].map(i=>.5*(2*b[i]+(c[i]-a[i])*v+(2*a[i]-5*b[i]+4*c[i]-d[i])*v*v+(3*b[i]-a[i]-3*c[i]+d[i])*v**3))}
function mensageiro(x,y,t,k=1){G(x,y,k,.15*sin(t*9),()=>{E(0,0,17,17,'#b98208');E(0,-1.5,15,15,'#ffd84a');E(-5,-7,4,3,'#fff6c4');for(const j of[-1,1]){E(j*5,-1,2.3,3,'#3a2a12');L(j*6,14,j*7+3*sin(t*18+j),22,'#b98208',3.5)}P('M-5 5Q0 10 5 5','#3a2a12',2.2)})}
function dentro(t,{cheio=0,avisos=0,some=0,cerebro=0}={}){X.c.drawImage(fundo,0,0,540,960);const r=1+.012*sin(t*2.4)
 // cérebro
 G(270,196,r+.05*cerebro*sin(t*10),0,()=>{if(cerebro>.02)E(0,0,120,110,rad(0,0,120,'#ffe27aaa','#ffe27a00'));const c=cerebro>.5?'#ffb3a0':'#d98fa6';P('M-70 12C-84 -22 -56 -60 -18 -58C6 -74 50 -62 58 -36C84 -24 82 18 56 28C40 48 -10 46 -24 34C-48 44 -68 32 -70 12Z',c);for(const d of['M-46 -20C-30 -38 -12 -24 -20 -8','M-4 -50C10 -34 2 -22 16 -14','M30 -36C46 -26 34 -8 50 2','M-44 14C-26 0 -12 18 4 8C16 0 26 18 40 14'])P(d,'#9c5670',4.5)})
 // marca do Seu Bigode: três fios e bigode
 for(const j of[-1,0,1])L(270+j*9,98,276+j*15,66+abs(j)*5+2*sin(t*3+j),'#8deaff',5)
 P('M270 262C250 246 226 254 214 272C206 282 194 280 190 272C194 300 236 304 270 282C304 304 346 300 350 272C346 280 334 282 326 272C314 254 290 246 270 262Z','#8deaff');P('M270 262C250 246 226 254 214 272','#d8f6ff',3)
 // esôfago, estômago com comida, intestino
 L(304,330,304,470,'#e88c8c',20);L(299,336,299,466,'#ffb9ad',5)
 G(270,560,r+.03*cheio*sin(t*5),0,()=>{X.c.translate(-270,-560);P(EST,'#e88c8c');clip(EST,()=>{const y=mix(664,520,cl(cheio));P(`M150 ${y}${Array.from({length:13},(_,i)=>`L${150+i*20} ${y+5*sin(t*4+i*.9)}`).join('')}L400 700L150 700Z`,'#8f4a2c');for(let i=0;i<9;i++)E(206+i*19,y+20+(i*37%64)+3*sin(t*3+i),9,7,i%3?'#c9743f':'#7fb04f')});P(EST,'#ffc4b6',5)})
 const I='M214 700C250 676 330 676 344 706C356 736 214 722 206 752C200 782 340 768 342 796C342 822 236 818 214 834';P(I,'#b95f74',34);P(I,'#ee9aa4',25);P(I,'#ffc9c6',5)
 for(let i=1;i<60;i++){const[a,b]=ponto(i/60);E(a,b,2.2,2.2,'#ffe27a55')}
 for(let i=0;i<5;i++){const u=avisos*1.55-i*.14;if(u<=0||u>=1)continue;const[x,y]=ponto(u),z=cl(some*1.6-i*.15);if(z<1)A(1-z,()=>mensageiro(x,y-40*z,t+i,1.15*(1-.5*z)));if(z>0&&z<1)for(let k=0;k<5;k++)E(x+30*z*cos(k*1.26+i),y-52*z+24*z*sin(k*1.26+i),15*sin(PI*Math.sqrt(z)),13*sin(PI*Math.sqrt(z)),'#e6f1f7cc')}}
module.exports={dentro,mensageiro}
