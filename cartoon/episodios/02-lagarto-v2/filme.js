// O lagarto. Planos do roteiro aprovado, um a um. Atuação em atuacao.js, lugares em lugares.js, explicações em moleculas.js.
const m=require('./motor.js'),{molaT}=require('./palco.js'),{planos}=require('./planos.js'),{bigode,caramelo:cao}=require('./bigode.js'),{sala,mundo}=require('./cenario.js'),{dentro,mensageiro}=require('./dentro.js')
const {lagarto,rosto,peito}=require('./lagarto.js'),g=require('./lugares.js'),{conta,colar,liquido,rotulo}=require('./moleculas.js'),{p,tR,tC,atores}=require('./atuacao.js')
const {X,cl,ease,out,back,mix,G,A,P,E,R,L,V,rad,raios,estouro,poeira,brilho,txt}=m,{sin,cos,PI,abs,min,max,exp}=Math,{cam,TIN}=g
const {comeco,fim,Z,T:TL,veloz}=require('./comeco.js'),{bicho}=require('./bicho.js')
const {at,tremor}=p,u=(t,i,d=.3)=>cl((t-at(i))/d)
// ---------- abertura
function cCaneta(t,le,d){const fg=max(0,t-at(4)-.04);cam(mix(1.5,1,out(d/.8))+.16*ease((t-at(2))/.25)*(1-ease(fg/.3)),270+90*ease(fg/.5),mix(430,520,ease((t-at(2))/.3)),()=>G(270,480,1.15,-.07*(1-out(d/.9))+.05*ease(fg/.4),()=>{X.c.translate(-270,-480);cCaneta0(t,le,d)}))}
function cCaneta0(t,le,d){R(0,0,540,960,rad(270,430,700,'#8f7be8','#5a49b8','#32297c'));raios(270,400,'#cfc4ff',18,t*.35,.4)
 const foge=max(0,t-at(4)-.04),med=cl((t-at(2)+.05)/.18),cor=cl(foge/.2)
 A(.35,()=>E(270,690,230,24,'#1b1640'))
 const gi=-.5+10.4*(1-out((d+.12)/1))+.25*sin(t*3)
 g.caneta(mix(270,200,cl(foge*3)),330+12*sin(t*4)-380*(1-out((d+.2)/.4)),mix(1.75,1.95,cl(d/2)),mix(gi,-.95,cl(foge*4)),{gira:t*4,tampa:cl(foge/.35)})
 const pulo=t>at(2)&&foge===0?-46*sin(PI*cl((t-at(2))/.3)):0,hx=270+foge*foge*460-30*sin(PI*cl(foge/.16))
 g.batata(120+max(0,foge-.1)**2*620,612+pulo*.7,.72,t,med,cor);g.hamburguer(hx+70*(1-cl(foge*4)),585+pulo,1.05,t,med,cor)
 for(let i=0;i<3;i++)poeira(200+i*90,668,(foge-i*.12)/.4,'#cfc4ff')
 if(med&&!foge)for(const j of[-1,1])G(340+j*120,470,1,j*.5,()=>P('M0 -13Q11 5 0 10Q-11 5 0 -13','#bcf6ff'))}
function fundoQuente(t){g.deserto(t,{hora:.75});A(.45,()=>R(0,0,540,960,rad(270,430,620,'#ffe2a400','#b8562e')));raios(270,420,'#fff0c0',16,t*.12,.28)
 G(270,438,2.5,0,()=>peito(t))}
const tG=at(16)+.05
function cRosto(t,le,d){const k=ease((t-at(13))/.5)*(1-ease((t-tG-.1)/.35)),B=cl((t-at(12)+.1)/.8)*1.35
 cam(1+.06*d+.5*k,mix(270,330,k),mix(480,505,k),()=>{fundoQuente(t)
  const lin=t>at(8)&&t<at(10)?max(0,sin((t-at(8))*9))*cl((at(10)-t)*9):0,cai=cl((t-tG)/.28)
  G(270,430+6*sin(t*2),2.55*(1+.02*sin(t*2)),.05*sin(t*1.4),()=>rosto(t,{olho:t>at(17)-.05?1:.62,px:t<at(12)?.1:.5,py:t>at(13)&&t<tG+.3?.7:0,boca:t>at(17)-.1?'riso':'sorriso',lingua:lin,baba:t<tG?B:cl((t-tG-.5)*.6)}))
  if(cai>0&&cai<1)G(270+57*2.55,430+86*2.55+420*cai*cai,2.2,0,()=>{P('M0 -24Q13 2 0 13Q-13 2 0 -24','#a5ecf5');E(-3,3,2.5,4,'#fff')})
  estouro(415,800,(t-tG-.26)/.35,60,9,'#a5ecf5')})}
// ---------- deserto
const tE=at(23)+.3
function naPedra(t,o={},z=1,cx=270,cy=480,ceu={}){cam(z,cx,cy,()=>{g.deserto(t,ceu);g.pedra(226,584);lagarto(248,582,.98,t,o);o.frente?.()})}
function cDeserto(t,le,d){const vira=t>tE+.34,s=cl((t-tE)/.34),ex=vira?430+max(0,t-tE-.34)**1.5*640:mix(590,430,out(d/1.35)),par=t>tE-.35&&!vira
 naPedra(t,{olho:t>at(23)?1:.62,px:t>at(22)?.9:0,lingua:t>at(24)?max(0,sin((t-at(24))*15))*cl((at(24)+.6-t)*8):0,frente:()=>{
  g.escorpiao(ex,668,1.25,t,{flip:!vira,anda:par?0:vira?2:1,susto:t<tE?0:vira?1.6:max(.01,s)});if(t>tE&&t<tE+.5)txt('!',430,560-14*s,64,'#ff5a4a',11);if(vira)poeira(440,690,(t-tE-.34)/.5,'#fff0cc')}},1.02+.05*d,290,490)}
const MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'],DIA=[31,28,12,30,9,24,3,15,7,20,2,31]
function cCalendario(t,le,d){const h=(d*1.5)%1
 naPedra(t,{olho:.62,sono:.55},1.5+.06*d,285,540,{hora:h,noite:cl(1-sin(PI*h)*2.2)})
 for(let i=0;i<12;i++){const q=(d-.02-i*.135)/.75;if(q<=0||q>=1)continue;g.folhinha(650-780*q,200+(i*89%300)-70*sin(PI*q)+26*sin(q*11+i),.72+(i*37%10)*.06,-.5+q*2.6*(i%2?1:-.8),MES[i],DIA[i])}}
function cLembra(t,le,d){naPedra(t,{olho:.62},1.06+.05*d,280,495)}
// ---------- Seu Bigode
function relogioPulso(x,y,t){G(x,y,1,-.15,()=>{R(-21,-12,42,24,'#7a3326',6);E(0,0,21,21,'#ffcf39');E(0,0,16,16,'#fffaf0');L(0,0,7,-5,TIN,3);L(0,0,12*sin(t*9),-12*cos(t*9),'#e5484d',2.5)})}
function cRelogio(t,le){sala(le,t,'dia');mundo(le,t,()=>{cao(96,752,.82,le,t,{abana:12});const v=bigode(le,t,atores);relogioPulso(274+v.hx+v.lx,585+v.hy+v.ly,t)
 const r=cl((t-tR)/.75);for(let i=0;i<3;i++){const q=cl(r*1.5-i*.18);if(q>0&&q<1)for(const j of[-1,1])A(1-q,()=>G(270+j*(120+64*q),512,j,0,()=>P('M0 -42q16 14 0 28t0 28t0 28','#fff4c8',7),1))}})}
function cAlmoco(t,le){g.copa(t,le);mundo(le,t,()=>{cao(446,650,.86,le,t,{abana:t>at(48)?5:13,lingua:t<at(44)});const v=bigode(le,t,atores);g.mesa()
 const k=ease((t-at(39)-.08)/.25);g.prato(mix(270,150,k),566,0,t,1-.12*k);g.garfo(mix(330,246,k)+10*sin(k*PI),560,1.75+k*.5,.9)
 if(t<at(38)+.5)for(let i=0;i<3;i++)brilho(270+120*cos(i*2.1+t*2),500+50*sin(i*2.1+t*2),.6+.3*sin(t*12+i))
 if(t>at(48)+.05)for(let i=0;i<4;i++){const a=-2.7+i*.75,r=46+6*sin(t*14),x=270+v.rx,y=560+v.ry;L(x+34*cos(a),y+34*sin(a),x+r*cos(a),y+r*sin(a),'#fff4c8',5)}})}
function cGeladeira(t,le,d){cam(1+.02*d,270,480,()=>g.geladeira(t,cl(d/.28),()=>mundo(le,t,()=>{bigode(le,t,atores);cao(150,628,.82,le,t,{abana:6})})))}
function cGarfo(t,le){g.copa(t,le);mundo(le,t,()=>{cao(448,650,.86,le,t,{abana:14,lingua:t>at(129)});const v=bigode(le,t,atores);g.mesa();g.prato(250,566,.62,t);g.garfo(276+v.hx+v.rx,552+v.hy+v.ry,.16+.05*sin(t*6),1.05,t<at(127)+.05||t>at(129)-.05)
 for(const j of[0,1])A(u(t,131+j*2,.2),()=>txt('?',150-j*36,300-j*50+6*sin(t*6+j),46-j*8,'#ffdf42',9))})}
// ---------- corpo por dentro
function cabecinha(t,ac){G(270,190,1,.03*sin(t*4),()=>{for(const j of[-1,1]){if(ac>.5){E(j*22,0,9,11,'#fffdf2');E(j*22,1,5,6.5,TIN);E(j*22+2,-2,2,2.4,'#fff')}else P(`M${j*22-9} 0Q${j*22} 8 ${j*22+9} 0`,TIN,4)}if(ac>.5)P('M-11 14Q0 25 11 14',TIN,4);else E(0,17,4,4+1.5*sin(t*4),TIN)})}
function comida(t,t0){for(let i=0;i<9;i++){const q=(t-t0-i*.14)/.42;if(q>0&&q<1)E(304+3*sin(i*3),300+190*q*q,9,8,['#c9743f','#7fb04f','#ffd05c'][i%3])}}
function cEstomago(t,le,d){const s=ease((t-at(68))/.5),q=ease((t-at(70)-.1)/.8)
 cam(mix(1.75,1.35,q),mix(270,292,s),mix(560,mix(682,470,q),s),()=>{dentro(t,{cheio:cl((t-at(64))/1.1),avisos:cl((t-at(69)+.1)/1.15)*.66});comida(t,at(64)-.1)
  if(t<at(71))for(let i=0;i<5;i++)brilho(232+i*28,770-30*(i%2),max(.01,(.5+.4*sin(t*13+i*2))*cl((t-at(68))*4)),'#ffe98a')})}
function cCerebro(t,le,d){const ac=cl((t-at(74)+.04)/.1),bt=ac?1+.05*exp(-(t-at(74))*5)*cos((t-at(74))*24):1
 cam((1.9+.07*d)*bt,270,236,()=>{dentro(t,{cheio:1,avisos:.36+.2*cl(d/1.2),cerebro:ac});cabecinha(t,ac);const k=out(d/.7)
  if(ac)for(let i=0;i<12;i++){const a=i*PI/6+t*.4,w=8*sin(t*12+i);L(270+112*cos(a),196+88*sin(a),270+(128+w)*cos(a),196+(102+w)*sin(a),'#ffe98a',6)}
  G(mix(420,352,k),mix(400,268,k)-12*abs(sin(d*11))*(k<1||ac),.95,.1*sin(t*9),()=>{mensageiro(0,0,t,1.35);G(26,-12,1,ac?.5*sin(t*28):.2,()=>{L(0,10,0,-8,'#8a5a3b',5);P('M-13 4Q-12 -18 0 -20Q12 -18 13 4Z','#ffcf39');E(0,7,4,4,'#c98d12')})})})}
function cSome(t,le,d){const s=cl((t-at(80))/1.35),c=t<at(83)?1:t<at(84)+.1?(sin(t*46)>0?1:.1):0
 cam(mix(1.22,1.4,ease(d/2)),300,mix(470,392,ease(d/1.6)),()=>{dentro(t,{cheio:.85,avisos:.62,some:s,cerebro:c*.9});cabecinha(t,c)
  if(c<.1)for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;A(sin(PI*q),()=>txt('z',330+30*q+10*i,150-50*q,20+12*q,'#d8f6ff',5))}
  G(438,196,.95,.02*sin(t*30),()=>{R(-8,-64,16,14,'#c98d12',3);g.relogio(0,0,44,12+cl((t-at(79))/1.9)*.33,'#ffcf39')})})}
// ---------- laboratório
const MED={b:'#f0b184',s:'#cf8a63',tb:'#cf9468',ts:'#b27350',cam:'#f6f8fa',camS:'#ccd6de',manga:'#ffffff',faixa:null,cabelo:'#8b8794',cabeloB:'#b5b1bd',oculos:1,sh:'#4c86a8',shS:'#376782',calca:1,jaleco:1,tenis:'#fff',tenisS:'#cfd4dc'}
const tV=at(91)+.12
function frasco(x,y,n){G(x,y,1,0,()=>{R(-20,-70,40,78,'#eaf6ffaa',11);R(-16,-18-8*n,32,22+8*n,'#8fe6d6',8);R(-24,-76,48,11,'#fff',5);R(-14,-58,5,50,'#ffffffcc',2)})}
function cLab(t,le,d){const vai=ease(d/.6),q=(t-tV)/.16,bx=256;cam(1.04+.05*d,270,mix(480,500,d/2.4),()=>{g.laboratorio()
 m.pessoa({x:104,y:640,s:.98,lean:.1+.05*sin(t*2),face:t<at(89)?'foco':t<tV+.25?'choque':'sorriso',pal:MED,pes:m.pesEmPe,cab:.06+.04*sin(t*5),maos:[[mix(120,150,vai),mix(-40,-66,vai),'punho'],[96,-130+10*sin(t*7),'aberta']]});g.bancada(t)
 R(292,596,236,34,'#8a5a3b',8);R(292,596,236,10,'#b57a52',6)
 G(540,0,-1,0,()=>bicho(165,598,.8,t,{alt:44+3*sin(t*5),cauda:.5,abana:t>tV?.5:.25,abF:t>tV?13:4,hr:t>tV+.1?.08*sin(t*16):.1*sin(t*3.4),hy:t>tV+.1?-8*abs(sin(t*11)):-6*cl((t-at(86))/.3)*(t<at(88))+4*sin(t*3),v:t<at(88)?.7:.25,olho:t>tV+.15?.2:t<at(88)?1.1:.7,px:.5,py:.3,baba:t<tV?cl(t-at(88))*1.15:.1,pend:.1*sin(t*6),abre:t>tV+.05?.6:t>at(89)?.15:0,est:t>tV&&t<tV+.2?.08*sin(PI*(t-tV)/.2):0,lingua:t<at(88)?max(0,sin((t-at(86))*11))*.5:0,lang:-.5}),1)
 if(q>0&&q<1)G(bx,mix(570,604,q*q),1,0,()=>P('M0 -15Q10 3 0 9Q-10 3 0 -15','#a5ecf5'))
 frasco(bx,650,cl(q*.8));estouro(bx,580,(t-tV-.14)/.3,34,8,'#a5ecf5');if(t>tV+.1)for(let i=0;i<3;i++)brilho(bx-30+i*30,560-14*(i%2),.5+.4*sin(t*14+i*2),'#fff')})}
// ---------- moléculas
const NB=9,onda=(y,t,f,a)=>i=>[72+i*48,y+a*sin(i*.8+t*2.2+f)]
function cGota(t,le,d){liquido(t,'#2f9aa6','#1a6a85','#0d3c5c');E(270,420,420,470,'#bff4ff22',26)
 const a=back((d-.05)/.5),b=back((t-at(98))/.5),j=ease((t-at(100))/.45),am=mix(40,24,j)
 const f=i=>{const q=onda(mix(330,348,j),t,0,am)(i);return[q[0]-620*(1-a),q[1]]},h=i=>{const q=onda(mix(560,500,j),t,(1-j)*2,am)(i);return[q[0]+620*(1-b),q[1]]}
 if(t>at(100))for(let i=0;i<NB;i++){const k=cl((t-at(100)-.25-i*.055)/.16);if(k<=0||i===3||i===6)continue;const[x,y]=f(i),[x2,y2]=h(i),w=30+3*sin(t*9+i),fx=mix(x,x2,k),fy=mix(y+29,y2-29,k);A(k,()=>{L(x,y+29,fx,fy,'#fff7c8',9);L(x,y+29,fx,fy,'#8dffd0',5);E(x,y,w,w,'#8dffd0aa',4);E(x2,y2,w,w,'#8dffd0aa',4)})}
 colar(f,NB,'lagarto',t,{r:24,cab:40,olho:t>at(100)?1:.55});if(b>0)colar(h,NB,'corpo',t,{r:24,cab:40,boca:t>at(99)&&t<at(103)?'o':'sorriso'})
 rotulo('do lagarto',180,238,molaT(t-at(96),3,.5),'#d9682a');rotulo('do corpo',350,620,molaT(t-at(99),3,.5),'#b98208')}
function cDura(t,le,d){const I=at(110),mi=cl((t-I)/.75),ho=max(0,t-at(114)+.05),on=ho>0
 R(0,0,540,960,V(0,960,'#2a86a6','#123f63'));R(270,0,270,960,V(0,960,'#f5a552','#b5482c'));if(on)A(.4*cl(sin(ho*5.2-1.4)*2),()=>R(270,0,270,960,'#1d2258'))
 for(let i=0;i<12;i++){const q=(t*.22+i*.31)%1;A(.4*sin(PI*q),()=>E((i*61)%540,960-900*q,6+i%3*4,6+i%3*4,'#ffffff66',2))}L(270,0,270,960,'#fff8e4',8)
 const some=i=>cl((t-I-.1-i*.06)/.28),f=i=>[135+32*sin(i*.75+t*2.4),652-i*37],h=i=>[405+32*sin(i*.75+t*2.4+1),652-i*37]
 colar(f,9,'corpo',t,{r:22,cab:42,some,boca:t>I-.1?'o':'sorriso'});colar(h,9,'lagarto',t,{r:22,cab:42+4*ease((t-at(107))/.3),olho:on?.5:t>I?.8:1,boca:on?'sorriso':'reta'})
 if(t>I+.9)for(let i=0;i<4;i++){const q=(t*.5+i/4)%1;A(.4*sin(PI*q),()=>E(135+20*sin(i*3),560-200*q,22,16,'#d8f6ff66'))}
 const hh=12+mi*.35+ho*ho*3.4+ho*3;G(270,170,1+.05*sin(t*20)*on,0,()=>g.relogio(0,0,92,hh,'#ffcf39'))
 if(on)for(let i=0;i<3;i++)A(.6,()=>{const c=X.c;c.beginPath();c.arc(270,170,108+i*9,t*9+i*2,t*9+i*2+1.1);c.strokeStyle='#fff4c8';c.lineWidth=5;c.stroke()})
 rotulo('do corpo',135,292,1,mi>=1?'#6f8797':'#b98208');rotulo('do lagarto',405,292,1+(t>at(107)?.12*exp(-(t-at(107))*6):0),'#b5411f')}
// ---------- esteira
const tB=i=>at(116)+.12+i*.2,tT=at(122)+.12,tJ=at(121)-.02,tS=at(124)-.02
function cEsteira(t,le,d){R(0,0,540,960,V(0,640,'#6a5fb0','#b9a9e0'));for(let i=0;i<9;i++)R(i*64,0,30,640,'#ffffff0c');R(0,740,540,220,'#4a3f80')
 cam(mix(1.2,1.06,ease((t-tT)/.5)),mix(236,270,ease((t-at(119))/.5)),440,()=>{
 // tela com o modelo do lagarto
 R(96,92,348,168,'#2a2450',16);R(108,104,324,144,'#123c58',10);for(let i=0;i<8;i++)L(108+i*41,104,108+i*41,248,'#7fe3ff18',2);colar(i=>[140+i*30,186+14*sin(i*.9+t*2)],9,'lagarto',t,{r:13,cab:22,olho:.6});R(105+((t*.9)%1)*324,104,6,144,'#8dffd0aa');txt('modelo',166,126,20,'#8dffd0')
 const an=t*70;R(-20,590,580,54,'#2a2450',27);R(-20,584,580,22,'#57509a',11);for(let i=0;i<12;i++){const x=((i*52+an)%600)-30;L(x,588,x-10,602,'#8d86d0',4)}for(let i=0;i<7;i++)G(30+i*80,624,1,t*4,()=>{E(0,0,15,15,'#8d86d0');L(-11,0,11,0,'#2a2450',4);L(0,-11,0,11,'#2a2450',4)});for(const x of[70,450])R(x,644,30,120,'#2a2450')
 // braço que solta as contas na ordem do modelo
 const n=9,ent=ease((t-tJ)/.42),pos=i=>[mix(92+i*30,300+i*13,ent),556+4*sin(i+t*6)*(1-ent)],fim=t>tB(n-1)+.2,bx=fim?332+300*ease((t-tB(n-1)-.2)/.4):92+30*min(8,max(0,(t-tB(0))/.2)),bob=fim?-14:10*sin((t-tB(0))*PI*10)
 L(bx,262,bx,420+bob,'#3b3470',20);L(bx-4,262,bx-4,420+bob,'#8d86d0',7);R(bx-30,414+bob,60,30,'#ffcf39',8);P(`M${bx-22} ${444+bob}L${bx-14} ${474+bob}M${bx+22} ${444+bob}L${bx+14} ${474+bob}`,'#3b3470',9)
 const contas=()=>{for(let i=0;i<n;i++){const q=(t-tB(i))/.16;if(q<=0)continue;const[x,y]=pos(i),yy=q<1?mix(470,y,q*q):y-10*exp(-(t-tB(i)-.16)*9)*abs(sin((t-tB(i)-.16)*18));if(i&&q>=1)L(...pos(i-1),x,yy,'#7a3a1a',6);conta(x,yy,mix(14,7,ent),i%3===1?'#57495f':'#f99a4a',i%3===1?'#2c2534':'#c95f22')}}
 // caneta aberta: as contas entram, a tampa fecha e ela fica de pé
 const k=ease((t-tT)/.35),cx=mix(mix(660,372,out((t-at(120)+.1)/.35)),276,k),cy=mix(548,432,k)-44*sin(PI*cl((t-tS)/.34));if(ent<1)contas()
 if(t>at(120)-.1)g.caneta(cx,cy,mix(1.2,1.6,k),-PI/2+(PI/2+.28+.05*sin(t*4))*k,{cheio:ent*.95,tampa:1-out((t-tT)/.22),selo:t>tS?max(.01,molaT(t-tS,3,.4)*1.35):0,gira:t*2});if(ent>0&&ent<1)A(1-ent,contas)
 estouro(cx,432,(t-tT-.15)/.35,130,12);if(t>tS)for(let i=0;i<5;i++)brilho(276+170*cos(i*1.26+t),450+120*sin(i*1.26+t),.8+.4*sin(t*9+i))})}
// ---------- prato visto de cima
const tD=at(141)-.06,TOALHA='M-20 250L560 250L640 1100L-100 1100Z'
function cPrato(t,le,d){cam(1+.05*d,270,480,()=>{R(-60,-60,660,1100,'#a9d9b8');for(let i=0;i<12;i++)for(let j=0;j<6;j++)R(i*56-40,j*52-50,50,46,(i+j)%4?'#e5e6d8':'#bfe0d0',5)
 const s=back((t-at(140)+.1)/.35),o=u(t,141);cao(372-60*o,mix(580,384,s),1.5,(q,t)=>q==='dn'?1:q==='dt'?-.5*o:q==='oy'?8*sin(t*8):0,t,{abana:20,lingua:1})
 P(TOALHA,'#f7fbff');m.clip(TOALHA,()=>{for(let i=0;i<12;i++)for(let j=0;j<12;j++)if((i+j)%2)R(i*66-130,250+j*66,66,66,'#e5687066')});R(-20,250,580,9,'#00000018')
 E(282,506,212,182,'#3a1f3533');E(270,490,212,182,'#8aa9c9');E(270,484,212,182,'#fffdf6');E(270,484,160,134,'#dbe7f0')
 m.clip('M110 484A160 134 0 0 1 430 484A160 134 0 0 1 110 484Z',()=>{const b=mix(440,286,ease((t-at(135)+.1)/1.1)),c=`M100 340L${b} 340Q${b+22} 400 ${b-6} 450T${b+6} 560T${b} 640L100 640Z`;P(c,'#6e3424');m.clip(c,()=>{E(160,440,110,96,'#fffaf0');for(let i=0;i<46;i++)G(90+(i*47%150),372+(i*61%140),1,i,()=>E(0,0,7,3.4,'#e6dcc6'));for(let i=0;i<52;i++)E(130+(i*53%300),510+(i*31%110),11,7.5,i%3?'#8d4a30':'#4f231b')
  G(300,420,1,.3,()=>{P('M-76 8Q-60 -56 10 -50Q86 -44 78 6Q66 52 -8 44Q-70 44 -76 8Z','#8d4526');P('M-64 0Q-46 -44 10 -38Q70 -34 64 2Q44 34 -8 30Q-56 30 -64 0Z','#b9663a');for(let i=0;i<3;i++)L(-36+i*30,-24,-50+i*30,20,'#6e3020',6)});for(const[x,y]of[[214,566],[250,590]]){E(x,y,22,20,'#e5484d');E(x,y,15,13,'#ff8274')}})})
 // duas garfadas, para, deita
 const b1=(t-at(135))/.9,bic=b1<1?abs(sin(b1*PI*2)):0,q=cl((t-tD)/.2)**2;if(t<tD)g.garfo(mix(470,360,bic)+(t>at(138)?16*sin(t*5):0),mix(330,420,bic)+6*sin(t*9),PI+.5-.1*bic,1.9,bic>.5);else g.garfo(mix(470,372,q),mix(330,500,q),mix(PI+.5,PI*2+.75,q),1.9)
 estouro(372,500,(t-tD-.2)/.28,90,9,'#fff')})}
// ---------- churrasco
const AMI={...m.AMIGO,faixa:null},VIZ={...m.HEROI,faixa:null,cam:'#f2a33c',camS:'#cf7f22',manga:'#ffbb5c'},TIA={...m.VOVO,faixa:null},PRI={...m.DOUTORA,faixa:null,jaleco:0,cam:'#8f5bd6',camS:'#6f40b2',manga:'#a677e6',oculos:0}
const gente=(x,y,s,pal,flip,t,f,o={})=>m.pessoa({x,y,s,flip,pal,lean:(o.lean??.16)+.05*sin(t*4+f),face:o.face||((t*1.7+f)%2<1?'fala':'riso'),pes:m.pesEmPe,cab:.1*sin(t*5+f),maos:o.maos||[[116,-214+5*sin(t*9+f),'boca',.2],[70,-70]]})
function cChurras(t,le,d){cam(1.02+.06*d,270,470,()=>{g.quintal(t);g.churrasqueira(452,660,.92,t);gente(34,566,.62,TIA,0,t,0);gente(168,566,.62,AMI,1,t,1.1);gente(376,566,.62,VIZ,0,t,2.2);gente(508,566,.62,PRI,1,t,.6)
 mundo(le,t,()=>{cao(96,772,.9,le,t,{abana:18,lingua:1});const v=bigode(le,t,atores);g.espeto(270+v.hx+v.rx,566+v.hy+v.ry,1,.12+.03*sin(t*8),t)})})}
function cCochicho(t,le,d){const ca=t>tC,k=ease((t-tC)/.18),sobe=back((t-tC)/.25);cam(1.03+.03*d,270,480,()=>{cam(1.3,290,440,()=>{g.quintal(t);g.churrasqueira(400,640,1,t)})
 mundo(le,t,()=>{const v=bigode(le,t,atores),x=270+v.hx+v.rx,y=560+v.hy+v.ry,q=(t-tC-.12)/.5;g.espeto(x,y+6,1.05,.14,t,q>0?3:4);if(q>0&&q<1)G(mix(x+24,420,q),y-150-40*sin(PI*q)+420*q*q,1.05,q*7,()=>{R(-22,-15,44,30,'#a44a30',10);P('M-15 -8Q0 -14 14 -7','#e08658',4)})})
 const maos=ca?[[mix(116,70,k),mix(-214,-330,k),'punho'],[70,-70]]:null
 if(ca)for(const[x,r,o]of[[96,.4,0],[444,-.4,.05]]){g.caneta(x,300-80*sobe+8*sin(t*9+o*50),.84*max(.01,sobe),r+.08*sin(t*12),{selo:1,gira:t*3});estouro(x,220,(t-tC-o)/.35,96,10)}
 gente(6,640,.98,TIA,0,t,0,{lean:.22,maos,face:ca?'riso':t<at(151)?'fala':'malandro'});gente(534,640,.98,AMI,1,t,1.4,{lean:.22,maos,face:ca?'riso':t>at(150)?'fala':'malandro'})})}
// ---------- final: arrota, sorri e a gota cresce como na abertura
const tA=at(183)-.02
function cFim(t,le,d){const ar=t>tA&&t<tA+.36,inf=cl((t-at(181))/.25)*(1-cl((t-tA-.05)/.2)),pos=t>=tA+.36;cam(1+.035*d,270,470,()=>{fundoQuente(t)
 G(270,430+6*sin(t*2)-(ar?10:0),2.55*(1+.02*sin(t*2)+.03*inf),.05*sin(t*1.4)+(ar?.02*sin(t*60):0),()=>rosto(t,{olho:ar?.15:.62,px:t<at(181)?.6:.1,py:t<at(181)&&t>at(179)?-.5:0,boca:ar?'arroto':inf>.1?'reta':'sorriso',bo:inf*1.1,baba:pos?cl((t-tA-.36)/1.15)*1.15:0}))
 const r=cl((t-tA)/.9);for(let i=0;i<4;i++){const q=cl(r*1.25-i*.09);if(q>0&&q<1)A((1-q)*.85,()=>E(270+(i-1.5)*34*(1+q),560+40*sin(i*2)-60*q+90*q,16+34*q,13+27*q,'#d9f2b0'))}
 const q=(t-at(179)+.12)/1;if(q>0&&q<1)g.folhinha(640-760*q,235-90*sin(PI*q)+14*sin(q*9),1.35,-.35+.7*q,'MARÇO',12)})}
// ---------- PLANOS
const pl=planos([
 {i:0,tipo:'detalhe',nome:'caneta e hambúrguer fugindo',f:cCaneta},
 {i:7,tipo:'lugar',nome:'lagarto, plano contínuo',f:comeco,entra:'chicote'},
 {i:31,tipo:'ator',nome:'relógio e barriga',f:cRelogio,entra:'chicote'},
 {i:37,tipo:'ator',nome:'almoço e juramento',f:cAlmoco},
 {i:50,tipo:'ator',nome:'de dentro da geladeira',f:cGeladeira},
 {i:64,tipo:'explica',nome:'estômago e intestino',f:cEstomago,entra:'mergulho',x:270,y:640},
 {i:72,tipo:'explica',nome:'cérebro acende',f:cCerebro},
 {i:77,tipo:'explica',nome:'aviso vira fumaça',f:cSome},
 {i:85,tipo:'lugar',nome:'laboratório',f:cLab,entra:'circulo',x:270,y:300},
 {i:94,tipo:'explica',nome:'dentro da gota',f:cGota,entra:'mergulho',x:254,y:640},
 {i:105,tipo:'explica',nome:'minutos x horas',f:cDura},
 {i:116,tipo:'lugar',nome:'esteira',f:cEsteira},
 {i:125,tipo:'ator',nome:'garfo no ar',f:cGarfo},
 {i:135,tipo:'detalhe',nome:'prato de cima',f:cPrato},
 {i:143,tipo:'lugar',nome:'churrasco (com Seu Bigode)',f:cChurras,entra:'chicote'},
 {i:147,tipo:'lugar',nome:'cochicho (com Seu Bigode)',f:cCochicho},
 {i:159,tipo:'ator',nome:'geladeira de novo, pensando',f:cGeladeira},
 {i:174,tipo:'lugar',nome:'lagarto na pedra',f:fim},
 {i:177,tipo:'lugar',nome:'arroto, mosca e gota',f:fim},
],p)
function cena(t,le){const[sx,sy]=tremor(t);G(270+sx,480+sy,1.02,0,()=>{X.c.translate(-270,-480);pl.cena(t,le)})}
const F=p.liga({cena,sobre:()=>{},rapido:t=>pl.rapido(t)||(t>at(4)&&t<at(7))||(t>Z.arr-.03&&t<Z.arr+.2)||(t>TL.entra&&t<TL.fim&&veloz(t))})
module.exports={marcas:{TL,Z,tR,tG,tE,tV,tJ,tT,tS,tD,tC,tA,tB:Array.from({length:9},(_,i)=>tB(i)),cortes:pl.lista.map(o=>o.ini)},HIT:p.HIT,N:p.N}
if(process.argv[2]==='planos')pl.relatorio();else if(require.main===module)F.cli()
