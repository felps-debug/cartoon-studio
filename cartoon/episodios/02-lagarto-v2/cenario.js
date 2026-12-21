// Sala reutilizável. O que é fixo fica em cache; cortina, quadro e ventilador se mexem o tempo todo.
const m=require('./motor.js'),{X,mix,G,A,P,E,R,L,V,clip,cache}=m,{sin,cos,PI,max,min}=Math
const HORA={dia:['#4a78a0','#86b7c9','#69b6f0','#d9f1ff',74,215],tarde:['#7d82b4','#f0b7a0','#ff9f7e','#ffe1a0',120,330],noite:['#2f3566','#5b5f96','#1b2250','#4a5aa6',130,205]},PAR={}
const parede=h=>PAR[h]??=cache(()=>{const[a,b,c,d,sx,sy]=HORA[h];X.c.filter='blur(1.4px)';R(-60,-60,660,760,V(0,640,a,b));for(let i=0;i<9;i++)R(-40+i*72,-60,30,720,'#ffffff0b')
 R(28,150,150,230,'#f6efe0',8);clip('M38 160H168V370H38Z',()=>{R(38,160,130,210,V(160,370,c,d));E(sx,sy,24,24,'#fffbe0')});L(103,160,103,370,'#f6efe0',7);L(38,262,168,262,'#f6efe0',7);R(18,376,170,12,'#e6dcc6',4)
 R(-60,640,660,14,'#f4ead8');R(-60,652,660,400,V(652,960,'#b9764a','#8d5334'));for(let i=0;i<7;i++)L(270+(i-3)*70,654,270+(i-3)*210,990,'#7a442a55',3);for(const y of[700,770,860])L(-60,y,600,y,'#7a442a55',3)},540)
// presa no varão: o balanço cresce para baixo e cada dobra atrasa um pouco
function cortina(x,larg,j,t){const n=12,y0=142,h=300,bal=(u,k)=>u*u*(9*sin(t*1.7-u*1.6+j*1.3)+4*sin(t*2.9-u*2.4+k*.9)),lado=k=>{const p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([x+larg*(k/5)*(1+.12*u)+bal(u,k),y0+h*u+(i===n?3*sin(t*1.7+k):0)])}return p}
 const a=lado(0),b=lado(5),d='M'+a.join('L')+'L'+b.slice().reverse().join('L')+'Z';P(d,'#eebb62');clip(d,()=>{for(let k=0;k<5;k+=2){const p=lado(k+.25),q=lado(k+1.05);P('M'+p.join('L')+'L'+q.reverse().join('L')+'Z','#d99f46')}P('M'+lado(0).slice(-1)+'L'+lado(5).slice(-1),'#c98b35',18)})
 for(let k=0;k<=5;k+=1.25)E(x+larg*k/5,y0-3,4,5.5,'#e8cf9a')}
function quadroParede(x,y,ang){G(x,y,1,ang,()=>{L(0,0,-34,38,'#5b4038',2.5);L(0,0,34,38,'#5b4038',2.5);R(-54,36,108,86,'#8a5a3b',5);R(-45,45,90,68,'#f7efd9',2);P('M-45 113L-18 72L6 98L22 82L45 113Z','#5fa27c');E(22,62,9,9,'#f2a33c')});E(x,y,4,4,'#3b2a28')}
// ordem: base, haste, motor, grade de trás, hélice com rastro, grade da frente
function ventilador(x,y,chao,t){const gira=sin(t*.9),v=t*13;E(x,chao+2,38,8,'#b9b1a3');E(x,chao-2,36,7,'#e7e1d5');L(x,y+50,x,chao-4,'#d9d2c4',8);L(x-2,y+50,x-2,chao-4,'#f3eee4',3)
 R(x-15-gira*7,y-15,30,46,'#cfc7b8',12);P(`M${x-9} ${y+26}L${x+9} ${y+26}L${x+6} ${y+56}L${x-6} ${y+56}Z`,'#cfc7b8')
 G(x+gira*5,y,.93-.1*Math.abs(gira),0,()=>{E(0,0,48,48,'#eaf6f82e');A(.22,()=>E(0,0,40,40,'#58b4c8'));for(let g=4;g>=0;g--)A(g?.13:.8,()=>G(0,0,1,v-g*.17,()=>{for(let i=0;i<3;i++){X.c.rotate(PI*2/3);P('M4 -5C10 -30 34 -38 40 -20C42 -6 22 6 5 6Z','#58b4c8')}}))
  for(const r of[18,33])E(0,0,r,r,'#ffffff88',1.4);for(let i=0;i<8;i++){const a=i*PI/8;L(11*cos(a),11*sin(a),48*cos(a),48*sin(a),'#ffffff88',1.4);L(-11*cos(a),-11*sin(a),-48*cos(a),-48*sin(a),'#ffffff88',1.4)}E(0,0,48,48,'#f6f2ea',5);E(0,0,11,11,'#e25a48');E(-3,-3,3.4,3,'#ff9a88')},.93)}
function sala(le,t,hora='dia'){const z=mix(1,le('cz',t),.82);R(-60,-60,660,600,HORA[hora][0]);R(-60,540,660,500,'#8d5334');X.c.save();X.c.translate(270,480);X.c.scale(z,z);X.c.translate(-mix(270,le('cX',t),.85),-mix(480,le('cY',t),.9));X.c.drawImage(parede(hora),-30,-30,600,1020)
 L(-40,138,212,138,'#7a4a34',8);E(214,138,8,8,'#7a4a34');cortina(-18,52,0,t);cortina(150,50,1,t);quadroParede(432,186,le('qd',t)+.008*sin(t*1.3));ventilador(450,452,642,t);X.c.restore()}
function sofa(le,t){const q=max(-30,min(44,le('so',t)));P('M40 660Q36 420 88 412L452 412Q504 420 500 660Z','#c5503f');P('M40 660Q36 420 88 412L150 412Q112 470 118 660Z','#a23c34')
 for(const j of[-1,1])G(270+j*92,498+q*.5,1,j*q*.002,()=>{R(-88,-66,176,150,'#d4614c',26);P('M-70 -50Q0 -62 70 -50','#ea8068',6)});R(64,628+q*.35,412,50-q*.2,'#da6a53',20);R(64,664,412,66,'#b34738',10);for(const j of[-1,1]){R(270+j*214-37,560,74,170,'#c5503f',30);R(270+j*214-26,572,52,20,'#e0745d',10)}for(const x of[80,448])R(x,728,18,26,'#5d3427',4)}
// camada do personagem: aplica a câmera inteira (o fundo usa parte dela)
function mundo(le,t,f){const z=le('cz',t)*(1+.006*sin(t*1.5));X.c.save();X.c.translate(270,480);X.c.scale(z,z);X.c.translate(-le('cX',t)-4*sin(t*.9),-le('cY',t)-3*sin(t*1.2+1));f();X.c.restore()}
module.exports={sala,sofa,mundo,cortina,ventilador,quadroParede,parede}
