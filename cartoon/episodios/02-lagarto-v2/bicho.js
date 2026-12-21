// Monstro-de-gila articulado: espinha que ondula, pernas que pisam, rabo com inércia, cabeça que vira, mandíbula que abre.
const m=require('./motor.js'),{X,cl,mix,G,A,P,E,R,L,clip,lit,make}=m,{sin,cos,PI,max,min,abs}=Math
const PR='#37303f',PE='#241f2c',LA='#f58b3a',LE='#d9682a',ESC='#1b1622',HZ=240
// mola([[t,valor,{f,z}?]...],f,z) -> função do tempo. Passa do ponto e acomoda sozinha.
function mola(ks,f=3,z=.5,fim=13){const n=fim*HZ,a=new Float64Array(n);let x=ks[0][1],u=0,al=x,F=f,Z=z,i=0;for(let s=0;s<n;s++){const t=s/HZ;while(i<ks.length&&ks[i][0]<=t){al=ks[i][1];const q=ks[i][2]||{};F=q.f||f;Z=q.z||z;if(q.snap){x=al;u=0}if(q.k)u+=q.k;i++}const w=2*PI*F;u+=(w*w*(al-x)-2*Z*w*u)/HZ;x+=u/HZ;a[s]=x}
 return t=>{const p=max(0,min(n-1.001,t*HZ)),i=Math.floor(p);return a[i]+(a[i+1]-a[i])*(p-i)}}
const CONTAS=(()=>{const o=X.c;X.c=make();for(let j=0;j<110;j++)for(let i=0;i<56;i++){const x=i*10+(j%2)*5,y=j*8.7;E(x+.8,y+1,4.1,4.1,'#00000026');E(x,y,3.7,3.7,'#ffffff16');E(x-1,y-1.2,1.4,1.2,'#ffffff3a')}const r=X.c.canvas;X.c=o;return r})()
const pisca=t=>{const q=(t+.4)%2.3;return q<.3?1-sin(PI*q/.3)**.7:1}
// v: -1 olha para a esquerda, 1 para a direita. abre: mandíbula 0..1. vesgo: olhos no focinho. raiva: pálpebra inclinada
function cabeca(t,o){const v=o.v||0,ab=cl(o.abre||0),bo=o.bo||0,sh=v*17,ol=(o.olho??.7)*(o.semPisca?1:pisca(t)),jw=64+34*ab
 const cab=`M-92 6C-98 -34 -60 -62 -30 -66C-10 -70 10 -70 30 -66C60 -62 98 -34 92 6C92 ${34+16*ab} 52 ${jw} 0 ${jw}C-52 ${jw} -92 ${34+16*ab} -92 6Z`
 const li=o.lingua||0,la=o.lang||0
 P(cab,PR);clip(cab,()=>{P('M-110 -80L-40 -80Q-84 -20 -60 70L-110 120Z',PE)
  G(sh*.7,0,1,0,()=>{P('M-34 -74Q-40 -44 -14 -40Q4 -34 20 -42Q42 -46 34 -76Z',LA);E(-70,-36,17,14,LA);E(72,-36,17,14,LA);E(-2,-26,9,7,LA)})
  G(sh*.5,0,1,0,()=>{P('M-120 14Q-74 -4 -46 12Q-20 22 0 20Q20 22 46 12Q74 -4 120 14L120 130L-120 130Z',LA);P(`M-120 ${40+26*ab}Q-60 ${64+30*ab} 0 ${62+32*ab}Q60 ${64+30*ab} 120 ${40+26*ab}L120 140L-120 140Z`,LE)})
  X.c.drawImage(CONTAS,-110,-80,540,960)})
 for(const j of[-1,1]){const x=j*(72+7*bo)+sh*.4;E(x,27,17+9*bo,13+11*bo,LA);E(x,28,13+7*bo,9+8*bo,'#ff7561aa')}
 for(const j of[-1,1])E(j*13+sh*1.25,6,4.4*(1-.2*v*j),3.6,ESC)
 const tilt=o.raiva||0
 for(const j of[-1,1])G(j*47+sh,-17,1-.13*v*j,0,()=>{const big=1+.14*cl(ol-1);E(0,0,27*big,26*big,PE);const c=`M${-22*big} 0A${22*big} ${22*big} 0 1 0 ${22*big} 0A${22*big} ${22*big} 0 1 0 ${-22*big} 0Z`
  P(c,'#fff6dc');clip(c,()=>{const px=(o.px||0)*9-j*(o.vesgo||0)*11,py=2+(o.py||0)*8+(o.vesgo||0)*8,r=mix(13,9,cl((ol-1)*3));E(px,py,r,r*1.07,ESC);E(px+4,py-5,4.4,4.8,'#fff');E(px-5,py+6,2.4,2.4,'#ffffffaa')
   const y=-27+49*(1-cl(ol/1.1)),k=j*tilt*16;if(ol<1.15){P(`M-34 -34L34 -34L34 ${y+j*-2.5-k}Q0 ${y+6} -34 ${y+j*2.5+k}Z`,LA);P(`M-34 ${y+j*2.5+k}Q0 ${y+6} 34 ${y+j*-2.5-k}`,LE,4.5)}
   if(ol<.2)P('M-24 9Q0 20 24 9',ESC,4.5)})},1)
 G(sh*.8,0,1,0,()=>{
  if(ab>.06){const y=40+50*ab,d=`M-58 25Q0 ${30-8*ab} 58 25Q${52+4*ab} ${y} 0 ${y}Q${-52-4*ab} ${y} -58 25Z`;P(d,ESC);clip(d,()=>{E(0,y+4,34,20*ab+6,'#e2476b');if(o.dentes)for(const j of[-1,1]){P(`M${j*36-7} 22L${j*36+7} 22L${j*35} ${24+20*ab}Z`,'#fffaf0');P(`M${j*18-5} 22L${j*18+5} 22L${j*18} ${24+12*ab}Z`,'#fffaf0')}});for(const j of[-1,1])P(`M${j*56} 18Q${j*67} 18 ${j*66} 28`,ESC,4.5)}
  else{P('M-62 24Q-52 38 -30 39Q0 46 30 39Q52 38 62 24',ESC,5.5);for(const j of[-1,1])P(`M${j*58} 19Q${j*68} 20 ${j*67} 28`,ESC,4)}
  if(li>.02)G(0,38+18*ab,1,la,()=>{const h=100*li,w=7*sin(t*30)*li;P(`M0 0Q${w} ${h*.5} ${-w} ${h}`,'#e2476b',8);P(`M${-w} ${h}L${-w-9} ${h+15}M${-w} ${h}L${-w+9} ${h+15}`,'#e2476b',5)})
  const b=o.baba||0;if(b>0)G(50,36+14*ab,1,o.pend||0,()=>{const r=3+9*b,h=8+34*b;E(0,-2,4,4,'#a5ecf5');P(`M-3 -3Q-2 ${h*.35} ${-r} ${h}A${r} ${r} 0 0 0 ${r} ${h}Q2 ${h*.35} 3 -3Z`,'#a5ecf5');E(0,h,r,r,'#a5ecf5');E(r*.15,h+r*.2,r*.7,r*.65,'#7fd6e8');E(-r*.35,h-r*.25,r*.28,r*.36,'#fff')})
  if(o.oculos){for(const j of[-1,1]){R(j*46-34-sh*.0,-40,68,44,ESC,16);P(`M${j*46-20} -32L${j*46-4} -32L${j*46-18} -6L${j*46-28} -10Z`,'#ffffff44')}L(-14,-24,14,-24,ESC,7)}})
 if(o.gorro)G(sh*.6,-56,1,-.1,()=>{P('M-56 4Q-52 -52 6 -58Q54 -50 58 4Z','#e5484d');P('M-56 4Q-52 -52 -18 -56Q-34 -24 -28 4Z','#b8323c');R(-64,-8,128,22,'#fffaf0',11);E(8+4*sin(t*9),-64,15,15,'#fffaf0')})}
// o: passo (fase), anda 0..1, alt (altura do quadril, 52 em pé, 30 deitado), pitch, arco, cauda (sobe), abana, abF, hx,hy,hr, ar 0..1 (pernas soltas), est (esticar), giro (rola o corpo todo)
function bicho(x,y,s,t,o={}){const ph=o.passo||0,an=o.anda||0,alt=o.alt??52,ar=o.ar||0,f=1+(o.est||0)
 G(x-270,y-480,1,0,()=>lit(()=>G(270,480,s*f,0,()=>{G(0,-alt*1,1,o.giro||0,()=>{X.c.translate(0,alt)
  const N=18,M=16,bob=-3.5*abs(sin(ph))*an,hip=[-62,-alt+bob],corpo=[],rabo=[];let px=hip[0],py=hip[1]
  for(let i=0;i<=N;i++){const v=i/N,a=(o.pitch||0)+(o.arco||0)*(.5-v)*2+.11*sin(ph+v*2.6)*an+.018*sin(t*2.2+v*3);corpo.push([px,py,a,mix(33,40,sin(PI*min(1,v*1.05)))*(1+.02*sin(t*2.4))*(v>.85?1-(v-.85)*1.2:1)]);px+=cos(a)*8.6;py-=sin(a)*8.6}
  px=hip[0];py=hip[1];for(let i=0;i<=M;i++){const v=i/M,a=(o.pitch||0)*-.4+(o.cauda||0)*v*1.3+(o.abana??.22)*(.35+v)*sin(t*(o.abF||3.2)-v*2.7);rabo.push([px,py,a,mix(33,9,v**.9)]);px-=cos(a)*9.6;py-=sin(a)*9.6}
  const lado=(p,d,k)=>p.map(([x,y,a,r])=>[x+d*r*sin(a)*k,y+d*r*cos(a)])
  // pernas de trás do corpo e da frente, marcha diagonal
  const perna=(i,fase,longe,dir)=>{const[qx,qy]=corpo[i],q=ph+fase,gx=qx+(dir>0?8:-6)+26*sin(q)*an+(longe?10:0),gy=-max(0,cos(q))*17*an-(longe?5:0),ax=qx+dir*16+10*sin(t*13+fase),ay=qy+54+6*cos(t*11+fase),fx=mix(gx+(alt<40?dir*22:0),ax,ar),fy=mix(gy,ay,ar),c=longe?PE:PR
   P(`M${qx} ${qy+8}Q${mix(qx,fx,.5)+dir*9} ${mix(qy,fy,.55)} ${fx} ${fy-9}`,c,longe?30:35);if(!longe){E(mix(qx,fx,.35)+dir*4,mix(qy+8,fy,.4),12,10,LA)}
   const rr=-.5*max(0,sin(q-.6))*an+ar*.5*sin(t*13+fase);G(fx,fy-5,1,rr,()=>{for(let k=0;k<4;k++){const u=-11+k*9;E(u+2,0,6.5,5.5,longe?PE:LA);P(`M${u+5} 0L${u+12} 4`,'#f7e4c2',3)}})}
  perna(2,PI,1,-1);perna(14,0,1,1)
  // rabo
  const ra=lado(rabo,-1,-1),rb=lado(rabo,1,-1),dr='M'+ra.join('L')+'L'+rb.slice().reverse().join('L')+'Z';P(dr,PR,3);P(dr,PR);E(...rabo[M].slice(0,2),9,9,LA)
  clip(dr,()=>{for(let i=2;i<M;i+=4)P('M'+ra.slice(i,i+3).join('L')+'L'+rb.slice(i,i+3).reverse().join('L')+'Z',LA);X.c.drawImage(CONTAS,rabo[M][0]-60,-160,540,960)})
  // corpo
  const ca=lado(corpo,-1,1),cb=lado(corpo,1,1),dc='M'+ca.join('L')+'L'+cb.slice().reverse().join('L')+'Z';E(hip[0],hip[1],33,33,PR);P(dc,PR);const pe=corpo[N-1];E(pe[0],pe[1],32,31,PR)
  clip(dc,()=>{P('M'+corpo.map(([x,y])=>[x,y+16]).join('L')+`L${pe[0]+40} 60L-160 60Z`,PE)
   for(const[i,d,w,h]of[[2,-22,17,22],[2,8,10,10],[7,-20,20,26],[9,14,12,8],[13,-22,18,22],[15,12,11,8],[5,18,9,7]]){const[x,y,a]=corpo[i];G(x+d*sin(a),y+d*cos(a),1,-a,()=>E(0,0,w,h,LA))}X.c.drawImage(CONTAS,-150,-170,540,960)})
  o.costas?.(corpo)
  perna(3,0,0,-1);perna(13,PI,0,1)
  if(o.cachecol){P(`M${pe[0]-26} ${pe[1]-30}Q${pe[0]-8} ${pe[1]+10} ${pe[0]-18} ${pe[1]+34}`,'#2fb8a6',19);P(`M${pe[0]-20} ${pe[1]+26}Q${pe[0]-50+8*sin(t*7)} ${pe[1]+34} ${pe[0]-66+14*sin(t*7-.6)} ${pe[1]+20}`,'#1d8b7d',15)}
  G(pe[0]+20+(o.hx||0),pe[1]-27+(o.hy||0)+bob*.6+3*sin(ph*2-.9)*an,.9,(o.hr||0)+.06*sin(ph-.5)*an+.015*sin(t*2.1),()=>cabeca(t,o))})},s*(1-(o.est||0)*.9))))}
// mosca que tira ele do sério
function mosca(x,y,s,t,r=0){G(x,y,s,r,()=>{for(const j of[-1,1])G(j*4,-7,1,j*(.5+.6*sin(t*140)),()=>E(j*10,-7,13,6.5,'#e8fbffcc'));E(0,0,11,8.5,'#3a3350');E(-3,0,3,8,'#6d5f95');for(const j of[0,1])E(8+j*3,-3+j*1,4.6,5,'#e5484d');E(10,-4,1.4,1.4,'#fff')})}
module.exports={mola,bicho,cabeca,mosca}
if(require.main===module){const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),S=createCanvas(1620,1000),x=S.getContext('2d')
 const q=[{anda:1,passo:.6},{anda:1,passo:2.2,v:.8,lingua:1,lang:-1.2,abre:.3},{alt:30,olho:.5,oculos:1},{ar:1,pitch:.35,arco:-.4,abre:.6,olho:1.3},{raiva:1,abre:1,dentes:1,pitch:.18,v:.8,olho:1},{giro:PI,ar:1,alt:40,lingua:.4},{baba:1,pend:.3,vesgo:1,olho:1},{gorro:1,cachecol:1,olho:.15,alt:30},{pitch:.1,v:-1,cauda:.7}]
 q.forEach((o,i)=>{X.c=make();R(0,0,540,960,'#e9b878');bicho(290,620,1,1.2+i*.13,o);x.drawImage(X.c.canvas,0,700,1080,660,i%3*540,(i/3|0)*333,540,330)});fs.writeFileSync('bicho.jpg',S.toBuffer('image/jpeg',92))}
