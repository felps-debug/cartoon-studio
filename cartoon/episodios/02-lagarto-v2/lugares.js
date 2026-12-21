// Lugares e objetos do episódio do lagarto. Cada lugar pinta a tela toda.
const m=require('./motor.js'),{X,cl,mix,ease,out,G,A,P,E,R,L,V,rad,clip,cache,txt,raios,brilho}=m,{sin,cos,PI,max,min,abs,floor}=Math
const TIN='#242038'
const cam=(z,cx,cy,f)=>{if(z>=1){const a=265/z,b=471/z;cx=max(a,min(540-a,cx));cy=max(b,min(960-b,cy))}X.c.save();X.c.translate(270,480);X.c.scale(z,z);X.c.translate(-cx,-cy);f();X.c.restore()}
// ---------- deserto
const ceuD=cache(()=>{R(0,0,540,960,V(0,560,'#3f9fc4','#9ad4cf','#ffe3ac'))}),duna=cache(()=>{
 P('M0 470L60 470L72 400L170 396L186 470L330 480L344 430L420 424L436 478L540 482L540 620L0 620Z','#d98a63');P('M72 400L170 396L174 416L70 420ZM344 430L420 424L423 440L342 446Z','#eba679');P('M60 470L72 400L96 399L92 520L40 520Z','#b96d52');
 P('M0 520Q120 486 270 516T540 506L540 960L0 960Z','#f0b768');P('M0 600Q180 560 340 610T540 590L540 960L0 960Z','#e6a352');P('M0 800Q200 760 540 820L540 960L0 960Z','#d48d42')
 for(const[x,y,w]of[[40,650,60],[430,690,80],[120,880,90],[380,850,70],[300,560,50]])P(`M${x} ${y}q${w/2} -9 ${w} 0`,'#c07a36',3)
 for(const[x,y,s]of[[62,604,1],[498,566,.62]])G(x,y,s,0,()=>{const c='#4f9c62',d='#377a4c';L(0,0,0,-150,d,40);L(4,0,4,-150,c,32);P('M0 -60L-46 -60L-46 -104',d,24);P('M0 -60L-44 -60L-44 -104',c,17);P('M0 -82L44 -82L44 -126',d,24);P('M2 -82L45 -82L45 -126',c,17);for(let i=0;i<7;i++)L(4,-8-i*21,4,-15-i*21,'#bfe6b0',3);E(4,-170,9,8,'#ff7d9c')})})
// hora 0..1 = posição do sol no céu; noite 0..1
function deserto(t,{hora=.62,noite=0}={}){X.c.drawImage(ceuD,0,0,540,960)
 const sx=mix(-60,600,hora),sy=250-150*sin(PI*cl(hora));X.c.save();X.c.globalCompositeOperation='screen';E(sx,sy,240,240,rad(sx,sy,240,'#fff0b4dd','#ffd27a00'));X.c.restore();G(sx,sy,1,t*.4,()=>{for(let i=0;i<10;i++){X.c.rotate(PI/5);L(60,0,74+5*sin(t*5+i),0,'#fff4c4',7)}});E(sx,sy,46,46,'#fff4c4')
 if(noite>.01)A(noite*.75,()=>{R(0,0,540,960,'#1d2258');for(let i=0;i<24;i++)E((i*97)%540,(i*53)%380,2+sin(t*6+i),2+sin(t*6+i),'#fff')})
 X.c.drawImage(duna,0,0,540,960)
 A(.5,()=>{for(let i=0;i<4;i++){const y=520+i*14;P('M0 '+y+Array.from({length:19},(_,k)=>`L${k*30} ${y+4*sin(t*5+k*.9+i)}`).join(''),'#fff3cf66',3)}})
 const r=(t*90)%760-100;G(r,640+10*sin(t*5),1,t*4,()=>{for(let i=0;i<7;i++)P(`M${16*cos(i)} ${16*sin(i)}Q${20*cos(i+1)} ${20*sin(i+1)} ${15*cos(i+2.4)} ${15*sin(i+2.4)}`,'#9a6a35',3)}) // bola de mato rolando
 if(noite>.01)A(noite*.5,()=>R(0,440,540,520,'#1d2258'))}
function pedra(x,y,s=1){G(x,y,s,0,()=>{E(10,96,236,20,'#7a442a44');P('M-206 92Q-228 30 -176 6Q-120 -12 -10 -8Q120 -14 176 8Q226 34 204 92Z','#b5795c');P('M-206 92Q-228 30 -176 6Q-150 50 -120 92Z','#935c46');P('M-176 6Q-120 -12 -10 -8Q120 -14 176 8Q90 26 -20 22Q-120 24 -176 6Z','#d89b78');P('M-60 40L-30 58L-44 80M80 36L104 60','#84503d',4)})}
// escorpião: anda, vê, pula e vira
function escorpiao(x,y,s,t,{anda=1,susto=0,flip=0}={}){const C='#c8463a',D='#963029';G(x,y-26*sin(PI*cl(susto)),flip?-s:s,0,()=>{E(0,14+26*sin(PI*cl(susto)),46,6,'#7a442a44')
 for(let i=0;i<4;i++)for(const j of[0,1]){const a=sin(t*26+i*1.6+j*PI)*7*anda;P(`M${-18+i*11} 0L${-24+i*14+a} ${-9-j*3}L${-26+i*16+a*1.5} 13`,j?D:C,3.5)}
 const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push([-24-34*sin(u*2.4),-4-74*u+14*u*u*u+3*sin(t*9+u*3)])}p.forEach(([a,b],i)=>E(a,b,10-i*.65,9-i*.5,i%2?D:C));const q=p[8];P(`M${q[0]} ${q[1]-6}Q${q[0]+22} ${q[1]-18} ${q[0]+24} ${q[1]+6}Q${q[0]+12} ${q[1]-2} ${q[0]} ${q[1]+6}Z`,'#4a1c22')
 E(0,-3,33,15,C);for(let i=0;i<3;i++)P(`M${-14+i*12} -16q5 13 0 26`,D,3);E(30,-9,17,15,C)
 for(const j of[0,1]){const u=(susto>0?-26:0)+5*sin(t*8+j*2);P(`M36 ${-2+j*4}L56 ${-8+u*.6+j*8}`,j?C:D,6);G(66,-14+u+j*8,1,-.3,()=>{E(0,0,12,9,j?C:D);P('M4 -8Q18 -14 20 -2M4 6Q18 12 20 2',j?C:D,5)})}
 for(const j of[-1,1]){E(32+j*7,-18,6.5,7.5+2*cl(susto*3),'#fff');E(34+j*7,-18,3,4,TIN)}if(susto>0&&susto<1.5)E(37,-3,4,5,TIN);else P('M31 -4q6 4 11 0',TIN,2.5)})}
function folhinha(x,y,s,r,mes,dia){G(x,y,s,r,()=>{R(-52,-58,108,122,'#3a1f3540',8);R(-55,-62,110,122,'#fffaf0',8);R(-55,-62,110,36,'#e5484d',8);R(-55,-40,110,14,'#e5484d');txt(mes,0,-43,25,'#ffffff');txt(String(dia),0,16,54,TIN);for(const j of[-1,1])L(j*28,-72,j*28,-54,'#8d93a8',6)})}
// ---------- relógio de parede; h em horas
function relogio(x,y,r,h,cor='#e5484d',fundo='#fffaf0'){G(x,y,r/50,0,()=>{E(3,5,52,52,'#1b163044');E(0,0,52,52,cor);E(0,0,43,43,fundo);for(let i=0;i<12;i++){const a=i*PI/6;L(37*sin(a),-37*cos(a),(i%3?33:29)*sin(a),-(i%3?33:29)*cos(a),TIN,i%3?2:4)}const a=h*PI/6,b=h*PI*2;L(0,0,19*sin(a),-19*cos(a),TIN,6);L(0,0,30*sin(b),-30*cos(b),TIN,4);E(0,0,4.5,4.5,cor)})}
// ---------- caneta deitada ou em pé: eixo vertical, ponta para baixo. tampa 0 = encaixada, 1 = fora
function caneta(x,y,s,r,{tampa=0,cor='#2fc1b4',cor2='#1c8f8a',cheio=1,selo=0,gira=0}={}){G(x,y,s,r,()=>{
 R(-25,-132,50,30,'#3b4170',8);for(let i=0;i<5;i++){const q=((i*10+gira*30)%50+50)%50;L(-24+q,-129,-24+q,-107,'#6d76b0',3)}
 R(-29,-106,58,150,'#f7fbff',10);R(-29,-106,17,150,'#cbd9e6',8);R(-29,-106,58,24,cor,8)
 R(-15,-66,30,90,'#24506e',7);R(-12,-63,24,84,'#bfeaf6',5);if(cheio>0)R(-12,21-84*cheio,24,84*cheio,'#ffd05c',5);for(let i=0;i<5;i++)L(4,-50+i*15,11,-50+i*15,'#24506e',2)
 if(selo>0)G(0,-94,selo,0,()=>{E(0,0,11,11,'#fff');E(0,0,8,8,'#2f7de0',4)})
 R(-19,42,38,20,'#8fa5b8',4);L(0,60,0,92,'#aebccb',3)
 G(0,tampa*120,1,tampa*.5,()=>A(1-cl((tampa-.7)/.3),()=>{R(-27,44,54,86,cor,12);R(-27,44,16,86,cor2,10);R(16,56,7,52,'#ffffff66',3)}))
 R(-22,-76,6,112,'#ffffffcc',3)})}
// ---------- comida que foge
function perninhas(t,v,y,k='#5a3222'){for(const j of[-1,1]){const a=sin(t*24+(j>0?PI:0))*20*v;L(j*20,y,j*20+a,y+32-6*max(0,sin(t*24+(j>0?PI:0)))*v,k,7);R(j*20+a-8,y+26-6*max(0,sin(t*24+(j>0?PI:0)))*v,23,11,'#e5484d',5)}}
function carinha(t,medo,y=0){for(const j of[-1,1]){E(j*22,y,11,12+6*medo,'#fff');E(j*22-5*medo,y+1,5.5,6.5,TIN);P(`M${j*11} ${y-19-13*medo}L${j*33} ${y-19-3*medo}`,TIN,5)}if(medo>.4)E(0,y+25,12,10+3*sin(t*40),TIN);else P(`M-14 ${y+18}Q0 ${y+30} 14 ${y+18}`,TIN,5)}
function hamburguer(x,y,s,t,medo,corre){G(x,y+(-10*abs(sin(t*24)))*corre,s,(corre*.12)+medo*.03*sin(t*60),()=>{perninhas(t,corre,66);for(const j of[-1,1])L(j*80,22,j*(104+6*sin(t*20)),22-46*medo+8*sin(t*24+j),'#5a3222',7)
 R(-88,34,176,38,'#d98a3d',18);R(-88,52,176,20,'#b96d2c',12);R(-94,18,188,24,'#6a3424',12);P('M-96 20'+Array.from({length:9},(_,i)=>`Q${-84+i*24} ${i%2?6:38} ${-72+i*24} 18`).join('')+'L96 4L-96 4Z','#6cb84c');P('M-90 4L90 4L60 22L34 6Z','#ffc93c');P('M-92 6Q-92 -84 0 -84Q92 -84 92 6Z','#eda24e');P('M-92 6Q-92 -84 -20 -83Q-66 -50 -62 6Z','#cf8236');for(const[a,b]of[[-44,-58],[-12,-70],[26,-66],[54,-46],[6,-54]])E(a,b,6,3.6,'#fff0c9');carinha(t,medo,-22)})}
function batata(x,y,s,t,medo,corre){G(x,y-10*abs(sin(t*24+1))*corre,s,corre*.14+medo*.03*sin(t*60),()=>{perninhas(t+.1,corre,62);for(let i=0;i<7;i++)G(-42+i*14,-40,1,(i-3)*.07+.05*sin(t*18+i)*medo,()=>{R(-7,-62-(i*29%26),14,80,'#ffcf4d',3);R(-7,-62-(i*29%26),5,80,'#e9a92c',3)});P('M-58 -44Q0 -18 58 -44L44 68L-44 68Z','#e5484d');P('M-58 -44Q-40 -34 -26 -32L-24 68L-44 68Z','#b8323c');carinha(t,medo,6)})}
// ---------- copa (mesa do almoço)
const copaF=cache(()=>{R(0,0,540,960,V(0,620,'#58a894','#a9d9b8'));for(let i=0;i<9;i++)R(i*64,0,30,430,'#ffffff0d');R(0,424,540,226,'#f3f0e2');for(let j=0;j<4;j++)for(let i=0;i<11;i++)R(i*52-(j%2)*26+2,432+j*54,48,50,(i+j)%5?'#e5e6d8':'#bfe0d0',5);R(0,418,540,12,'#2f7c6c');R(0,648,540,312,V(648,960,'#c97f58','#94563c'))
 R(24,206,150,12,'#8a5a3b',4);for(const[x,c,h]of[[46,'#e5684f',46],[86,'#f2b340',58],[128,'#5b88c9',40]]){R(x-17,206-h,36,h,c,7);R(x-17,206-h,11,h,'#00000022',6);R(x-13,198-h,28,11,'#fffaf0',4)}
 R(376,120,134,150,'#fff8ea',8);R(386,130,114,130,V(130,260,'#7fcbf2','#e2f6ff'));E(470,166,17,17,'#fffbe0');P('M386 260L386 232Q420 208 450 230T500 222L500 260Z','#74b56a');L(443,130,443,260,'#fff8ea',6);R(368,268,150,11,'#e3d8c0',4);P('M398 268L404 240L428 240L434 268Z','#d9694a');for(const j of[-1,0,1])E(416+j*13,232-abs(j)*-5,11,13,'#4b9a55')})
function copa(t,le){const z=mix(1,le('cz',t),.6);R(0,0,540,960,'#58a894');cam(z*1.04,mix(270,le('cX',t),.6),mix(480,le('cY',t),.6),()=>{X.c.drawImage(copaF,0,0,540,960);G(270,-40,1,.03*sin(t*1.5),()=>{L(0,0,0,86,TIN,4);P('M-60 136Q-50 80 0 80Q50 80 60 136Z','#e5684f');P('M-60 136Q-50 80 -16 81Q-34 104 -34 136Z','#b94a38');E(0,136,20,9,'#fff3b8')})})}
function mesa(){R(-60,598,660,400,'#e9eef2');for(let i=0;i<9;i++)for(let j=0;j<5;j++)if((i+j)%2)R(-60+i*74,598+j*74,74,74,'#e5687055');P('M-60 598h660v20H-60Z','#0000001c');R(-60,572,660,34,'#f7fbff');for(let i=0;i<10;i++)R(-56+i*70,572,35,34,'#e5687088');R(-60,596,660,10,'#00000018')}
// prato de frente. resto 0..1
function prato(x,y,resto,t,s=1){G(x,y,s,0,()=>{E(0,10,116,26,'#3a1f3533');E(0,3,113,27,'#8aa9c9');E(0,-3,113,27,'#fffdf6');E(0,-3,90,19,'#dbe7f0');if(resto>0){clip(`M${-100} -90L${-90+185*resto} -90L${-90+185*resto} 30L-100 30Z`,()=>{E(-36,-10,48,19,'#fffaf0');for(let i=0;i<16;i++)E(-74+(i*23%76),-16-(i*7%9),5,2.6,'#e8dfca');E(26,-9,44,17,'#6e3424');for(let i=0;i<14;i++)E(-6+(i*19%66),-15+(i*5%12),6.5,4.2,i%3?'#8d4a30':'#57251c');P('M30 -20Q52 -46 80 -24Q88 -8 62 -5Q34 -4 30 -20Z','#a7552e');P('M38 -22Q54 -38 74 -22','#d98350',4)});if(resto>.4)for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;A(.7*sin(PI*u),()=>P(`M${-30+i*28} ${-34-44*u}q9 -10 0 -20t0 -20`,'#ffffff',4))}}})}
function garfo(x,y,r,s=1,comida=0){G(x,y,s,r,()=>{L(0,50,0,-18,TIN,10);P('M-13 -56L-13 -32Q0 -12 13 -32L13 -56',TIN,10);L(0,50,0,-18,'#d5e2ec',6);P('M-13 -56L-13 -32Q0 -12 13 -32L13 -56M-4.5 -56L-4.5 -28M4.5 -56L4.5 -28','#d5e2ec',4.5);if(comida){E(0,-52,19,14,'#8d4a30');E(-4,-56,10,7,'#b5643e');E(9,-47,5,3,'#fffaf0')}})}
// ---------- visto de dentro da geladeira
const coz=cache(()=>{R(0,0,540,960,V(0,960,'#20284f','#39406f','#2b2442'));for(let i=0;i<9;i++)R(i*64,0,30,960,'#ffffff07');R(20,360,130,300,'#2b3560',6);R(392,360,130,300,'#2b3560',6);R(20,348,130,14,'#4a548a',4);R(392,348,130,14,'#4a548a',4);for(const x of[85,457])L(x,366,x,656,'#1f274a',4);R(400,286,76,60,'#566197',9);E(476,316,14,16,'#566197',6);R(0,650,540,310,'#241d38')})
function item(k,x,y,t=0){G(x,y,1,0,()=>{
 if(k==='leite'){P('M-32 0L-32 -92L-18 -124L18 -124L32 -92L32 0Z','#f7fbff');P('M-32 0L-32 -92L-18 -124L-10 -124L-18 -92L-18 0Z','#c5d6ea');R(-32,-66,64,36,'#4a8be0');E(0,-48,13,11,'#fff');P('M-18 -124L18 -124L18 -136L-18 -136Z','#4a8be0')}
 if(k==='pote'){R(-52,-54,104,54,'#9edcf0cc',10);R(-44,-34,88,28,'#d98a3d',8);for(let i=0;i<5;i++)E(-32+i*16,-30,9,6,'#e9a657');R(-58,-66,116,16,'#e5484d',6)}
 if(k==='limao'){E(0,-22,28,24,'#7fc24a');E(0,-25,22,19,'#f4f7c8');E(0,-25,18,15,'#cfe57c');for(let i=0;i<6;i++)L(0,-25,17*cos(i*PI/3),-25+14*sin(i*PI/3),'#f4f7c8',2.5)}
 if(k==='ovo'){for(const j of[-1,0,1])E(j*36,-18,16,20,j?'#f6dcc2':'#fff4e4');R(-60,-16,120,18,'#8b93b5',6)}
 if(k==='agua'){R(-28,-118,56,118,'#8fd9f2aa',14);R(-22,-78+3*sin(t*3),44,74,'#55b9e4cc',10);R(-16,-136,32,22,'#3f6fc4',5);R(-20,-104,7,80,'#ffffffaa',3)}
 if(k==='ketchup'){P('M-22 0L-24 -70Q-22 -92 -10 -96L10 -96Q22 -92 24 -70L22 0Z','#d93b41');P('M-8 -96L-4 -122L4 -122L8 -96Z','#f7fbff');R(-22,-62,44,30,'#ffe9a8',4)}
 if(k==='maca'){E(-9,-24,20,24,'#e04b4b');E(9,-24,20,24,'#e04b4b');L(0,-44,5,-58,'#6a3f2a',5);E(14,-54,10,5,'#6cb84c');E(-14,-32,5,8,'#ffffff77')}})}
const gelF=cache(()=>{P('M0 0L540 0L478 96L62 96Z','#eaf7ff');P('M0 0L62 96L62 846L0 960Z',(g=>{g.addColorStop(0,'#b9d9ee');g.addColorStop(1,'#eef9ff');return g})(X.c.createLinearGradient(0,0,62,0)));P('M540 0L478 96L478 846L540 960Z',(g=>{g.addColorStop(0,'#eef9ff');g.addColorStop(1,'#b9d9ee');return g})(X.c.createLinearGradient(478,0,540,0)));P('M0 960L540 960L478 846L62 846Z','#cfe8f7')
 P('M62 96L478 96L478 846L62 846Z','#8fb8d6',6);for(const y of[250,420,590])for(const j of[0,1])P(j?`M540 ${y+40}L480 ${y}`:`M0 ${y+40}L60 ${y}`,'#9cc3dd',6)
 P('M0 150L540 150L490 112L50 112Z','#ffffff88');R(0,148,540,13,'#dff3ff');R(0,158,540,4,'#7fa9c8')
 item('pote',96,148);item('maca',204,148);item('ketchup',428,148);item('limao',330,148);E(270,18,76,22,'#fffce0');E(270,14,60,14,'#ffffff')
 item('leite',62,944);item('ovo',182,948);item('agua',478,944);item('limao',292,948);item('pote',386,950)})
// abre 0..1 = porta abrindo; f desenha quem está lá fora
function geladeira(t,abre,f){X.c.save();X.c.beginPath();X.c.rect(58,92,424,760);X.c.clip();X.c.drawImage(coz,0,0,540,960);relogio(128,262,44,4,'#e5684f');f();X.c.globalCompositeOperation='soft-light';R(0,0,540,960,rad(270,470,420,'#e8f8ffcc','#1b2a66cc'));X.c.globalCompositeOperation='screen';R(0,0,540,960,rad(270,960,620,'#a8dcff66','#a8dcff00'));X.c.restore()
 X.c.drawImage(gelF,0,0,540,960);const w=ease(abre);G(0,0,1,0,()=>{const x=mix(62,478,w);if(w<1)P(`M478 92L${x} ${92-40*sin(PI*w)}L${x} ${850+40*sin(PI*w)}L478 850Z`,'#c9dfee')});if(abre<1)R(0,0,540,960,`rgba(12,16,40,${.8*(1-abre)})`)
 A(.10+.03*sin(t*13),()=>R(0,0,540,960,V(0,700,'#ffffff','#ffffff00')));for(let i=0;i<5;i++){const u=(t*.25+i/5)%1;A(.35*sin(PI*u),()=>E(90+i*95+20*sin(t+i),830-120*u,46,16,'#ffffff55'))}}
// ---------- laboratório
const labF=cache(()=>{R(0,0,540,960,V(0,640,'#5c78b8','#a9c6e6'));for(let i=0;i<9;i++)R(i*64,0,30,640,'#ffffff0d');R(310,96,206,180,'#f4f7fc',8);R(322,108,182,156,V(108,264,'#ffb98a','#ffe9b8'));P('M322 264L322 226Q370 196 420 222T504 214L504 264Z','#c98558');E(450,160,19,19,'#fff6cf');L(413,108,413,264,'#f4f7fc',7);L(322,186,504,186,'#f4f7fc',7)
 for(const y of[190,320]){R(16,y,230,12,'#3f5790',4);[['#63d0b4',30,50],['#f2b340',76,38],['#e5687a',122,56],['#8f7be0',168,42],['#63b6f0',212,34]].forEach(([c,x,h],i)=>{if(y>200&&i%2)return R(16+x-17,y-34,36,34,c,4);P(`M${16+x-8} ${y-h}L${16+x+8} ${y-h}L${16+x+8} ${y-h*.55}L${16+x+20} ${y}L${16+x-20} ${y}L${16+x-8} ${y-h*.55}Z`,'#eaf6ffaa');P(`M${16+x-13} ${y-h*.3}L${16+x+13} ${y-h*.3}L${16+x+20} ${y}L${16+x-20} ${y}Z`,c)})}
 R(0,640,540,320,'#51628f')})
function laboratorio(){X.c.drawImage(labF,0,0,540,960)}
function bancada(t){R(0,628,540,26,'#f4f7fc');R(0,650,540,8,'#9fb2d4');R(0,658,540,302,V(658,960,'#7f95c4','#5a6ea3'));for(const x of[24,284]){R(x,690,232,210,'#8fa4d0',8);R(x+86,712,60,10,'#e6eefb',5)}
 G(486,628,1,0,()=>{P('M-12 -96L12 -96L12 -56L38 0L-38 0L-12 -56Z','#eaf6ffbb');P('M-22 -34L22 -34L38 0L-38 0Z','#63d0b4');R(-17,-102,34,9,'#fff',4);for(let i=0;i<4;i++){const u=(t*1.3+i/4)%1;E(-12+i*8,-6-70*u,4*(1-u*.5),4*(1-u*.5),'#c9fff0')}})}
// ---------- quintal do churrasco
const quinF=cache(()=>{R(0,0,540,960,V(0,520,'#49a7dc','#c9ecf5'));for(const[x,y,w]of[[110,150,120],[420,220,150]]){E(x,y,w*.5,20,'#ffffffbb');E(x-20,y-14,w*.25,20,'#ffffffbb')}for(let i=0;i<9;i++)E(i*70,396-(i%3)*14,60,58,i%2?'#4f9d58':'#62b163');R(0,400,540,250,'#f2cf9a');for(let j=0;j<5;j++)for(let i=0;i<8;i++)R(i*76-(j%2)*38+2,406+j*49,72,45,'#e6bb80',4);R(0,394,540,14,'#b86f48');R(0,648,540,312,V(648,960,'#74b85c','#3f8a48'));for(let i=0;i<40;i++)P(`M${(i*71)%540} ${680+(i*37)%260}q3 -12 7 0q4 -14 8 0`,'#93d072',3)})
function quintal(t){X.c.drawImage(quinF,0,0,540,960);for(const[y,d]of[[62,0],[118,1.3]]){const f=x=>y+46*sin(PI*x/540)+4*sin(t*2+x*.01+d);P('M0 '+f(0)+Array.from({length:19},(_,i)=>`L${i*30} ${f(i*30)}`).join(''),'#fff8e4',3);for(let i=0;i<9;i++){const x=24+i*62,b=f(x),w=5*sin(t*4+i+d);P(`M${x-19} ${b}L${x+19} ${b}L${x+17+w} ${b+44}L${x+w} ${b+32}L${x-17+w} ${b+44}Z`,['#e5484d','#ffcf39','#2fb8a6','#5b88e9','#f58b3a'][(i+(d>1?2:0))%5])}}}
function churrasqueira(x,y,s,t){G(x,y,s,0,()=>{for(let i=0;i<5;i++){const u=(t*.45+i/5)%1;A(.55*sin(PI*u),()=>E(10*sin(t*2+i*2)+20*u,-250-190*u,20+44*u,18+34*u,'#f4f4f4'))}
 P('M-34 -300L34 -300L44 -190L-44 -190Z','#a5452f');R(-92,-196,184,196,'#c05a3c',6);for(let j=0;j<7;j++)for(let i=0;i<4;i++)R(-88+i*46-(j%2)*10,-192+j*27,42,23,(i+j)%3?'#cf6c49':'#ab4b32',3);R(-70,-160,140,92,'#2a1a22',8);E(0,-76,62,15,'#ff7a2e');for(let i=0;i<9;i++)E(-50+i*12.5,-80+3*sin(t*9+i),8,6+3*sin(t*12+i*2),i%2?'#ffcf39':'#ff5a2a')
 L(-74,-112,74,-112,'#8d93a8',5);for(let i=0;i<3;i++){R(-56+i*40,-130,30,19,'#8b3f2b',7);R(-52+i*40,-128,20,6,'#c96a45',3)}})}
function espeto(x,y,s,r,t,n=4){G(x,y,s,r,()=>{L(0,44,0,-176,TIN,8);L(0,44,0,-176,'#c6d2dd',4.5);R(-9,18,18,44,'#7a442a',6);for(let i=0;i<n;i++){const b=-38-i*34;R(-22,b-15,44,30,i%2?'#a44a30':'#8b3726',10);P(`M-15 ${b-8}Q0 ${b-14} 14 ${b-7}`,'#e08658',4)}})}
module.exports={cam,deserto,pedra,escorpiao,folhinha,relogio,caneta,hamburguer,batata,copa,mesa,prato,garfo,geladeira,laboratorio,bancada,quintal,churrasqueira,espeto,TIN}
