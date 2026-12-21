// Meio-termo entre o 08 (parado) e o 09 (rápido demais): uma ação por frase, com pausa para ler cada uma.
const m=require('./motor.js'),{palco}=require('./palco.js'),{bigode,caramelo}=require('./bigode.js'),{lagarto}=require('./lagarto.js'),g=require('./lugares.js'),{segura}=require('./segura.js'),{ss,vista,camera,saida}=require('./camera.js')
const {X,cl,ease,out,back,mix,G,A,P,E,R,L,V,rad,cache,brilho,raios}=m,{sin,cos,PI,min,max,atan2,exp,abs,sqrt}=Math
const p=palco({grupos:[0,2,4,6,8,10,13,16],ruim:/some/i}),{at,pose,chute,cara,mao,hit,boca,olho,mE,mD,tremor,W}=p
// ---------- marcas
const T1=.24,E1=T1+.5,T2=max(E1+.42,at(3)+.22),E2=T2+.52,SO=E2+.26,TS=at(7)+.03,CAI=TS+.5,TP=at(8)+.12,TC=max(TP+.36,at(10)),DM=.5,TD=max(TC+.8,W[12][2]-.14),TS2=TD+DM,SAI=max(TS2+.2,at(16)-.3),TL=max(SAI+.5,at(17)+.02),CG=TL+.6
const HY=34,mD_=(t,x,y,h=HY,q)=>pose(t,{rx:x-270,ry:y-560-h},q),mE_=(t,x,y,h=HY,q)=>pose(t,{lx:x-270,ly:y-560-h},q)
// ---------- atuação
pose(0,{hy:26,st:.03,tl:.04,hr:.04,lx:-112,ly:-20,rx:92,ry:-150,inc:8,o:1.35,sb:-15,px:.4,py:.4,hn:.2,pa:44},{snap:1});mao(0,'punho','punho');cara(0,'grito','n')
const morde=(t,f)=>{mD_(t-.09,332,430,HY,{f:1.7,d:0});pose(t-.07,{hy:HY+4,st:-.03,cy:-5},{f:1.4,d:0});cara(t,'dente','zig');hit(t,f);chute(t,'inc',260);pose(t+.05,{cy:9,hr:-.05,st:-.05},{f:1.3});cara(t+.16,'riso','feliz');pose(t+.18,{hy:24,cy:0,st:.03,hr:.04},{f:1.1})}
const enche=t=>{mD_(t-.2,374,500,HY,{f:1.25,d:0});pose(t-.16,{hn:.5,py:.9,hy:HY},{f:1.1})}
const leva=t=>{mD_(t,364,436,HY-6,{f:1.3,d:0});pose(t,{hy:HY-6,hn:.1,py:.4,hr:.03,o:1.35,sb:-15},{f:1.2});cara(t+.02,'grito','n')}
morde(T1,5);enche(E1);leva(E1+.16)
morde(T2,6);pose(T2+.16,{inc:20});enche(E2);leva(SO)
// some: trava, arregala o olho e segura; só depois murcha e a carne cai
pose(TS,{hy:HY,o:1.55,sb:-24,px:.75,py:.7,hn:.1,ht:.1},{f:1.8,d:0});mD_(TS,384,462,HY,{f:1.7,d:0});cara(TS,'seria','n');hit(TS,6)
pose(CAI,{hy:52,st:-.06,cy:10,hr:.09,o:.85,sb:3,bt:-.5,py:.9,hn:.5,inc:4});cara(CAI+.02,'triste','n')
// larga o garfo e ergue a caneta
const CX=132,CY=378,EC=.9
pose(TP-.12,{px:-1,py:.8,ht:-.5,hn:.4,bt:0,o:1.1,cy:0,hr:0},{f:1.2});mD_(TP-.2,424,540,HY,{f:1.3,d:0});mD_(TP+.06,420,660,HY,{f:1.1,d:0});mE_(TP-.14,140,610,HY,{f:1.3,d:0});cara(TP-.06,'seria','n')
pose(TC-.12,{hy:14,st:.04,tl:.03,px:-1.1,py:-.2,hn:-.1,o:1.4,sb:-18},{f:1.35});mE_(TC-.12,CX,CY+58,14,{f:1.4,d:0});cara(TC-.08,'o','n');hit(TC+.05,4)
pose(TC+.36,{sa:.9,sb:-4,o:1,hr:-.06});cara(TC+.38,'duvida','n')
pose(CAI+.1,{dy:0,dt:-.6,dn:-.3});chute(CAI+.42,'dy',-300);pose(TP,{dt:-1.1,dn:-.3})
// ---------- câmera: socos de zoom na batida
const CAM=[[0,0,278,402,1.5],[T1-.05,.16,274,382,1.75],[T1+.3,.35,284,412,1.46],[T2-.05,.16,274,382,1.75],[T2+.32,.35,284,412,1.46],[TS-.05,.16,278,366,1.86],[CAI-.02,.34,306,424,1.4],[TP-.05,.4,226,396,1.42]]
const ENTRA={t:TD,dur:DM,x:CX-4,y:CY-26,z:48}
// ---------- peças
const fundo=cache(()=>{X.c.filter='blur(5px)';X.c.drawImage(g.copaF,0,0,540,960);X.c.filter='none'})
function voa(t,t0,x,y,n,cores,forca=1){const d=t-t0;if(d<0||d>.75)return;for(let i=0;i<n;i++){const a=-PI*(.12+.76*((i*.618)%1)),v=(320+((i*131)%260))*forca,px=x+v*cos(a)*d,py=y+v*sin(a)*d+1300*d*d,r=3.5+(i*7)%5;G(px,py,1,d*14+i,()=>E(0,0,r*1.3,r*.8,cores[i%cores.length]))}}
const COMIDA=['#8d4a30','#fffaf0','#b5643e','#f1e2bd','#fffaf0'],AM='#ffd05c'
function liquido(t){const d=t-TD;R(0,0,540,960,rad(270,480,620,'#ffe08a',AM,'#f2ac35'));for(let i=0;i<34;i++){const a=i*2.4,v=(d*(1.2+.7*((i*37)%10)/10)+i*.137)%1,r=30+700*v*v,x=270+r*cos(a),y=480+r*sin(a)*1.3,q=5+52*v*v,l=60*v*v;A(.85*min(1,v*4),()=>{L(x,y,x-l*cos(a),y-l*1.3*sin(a),'#fff2c4aa',q*.8);E(x,y,q,q,'#ffe9a8');E(x,y,q,q,'#fff6d6',2+3*v);E(x-q*.35,y-q*.35,q*.22,q*.22,'#ffffff')})}}
const DS=.56,LX=212,LY=652,LS=1.25
const avan=t=>t<TL?0:.8*back((t-TL)/.32) // bote na direção da tela
const bocaL=t=>{const s=LS*(1+.32*avan(t)),pu=t<TL-.1?0:-38*sin(PI*cl((t-TL+.1)/.34));return[LX-34*avan(t)+s*(112+.9*57),LY+26*avan(t)+pu+s*(-86+3*sin(t*1.7)+.9*34),s,pu]}
function baba(t){const[x0,y0]=bocaL(min(t,CG)),d=max(0,t-CG),[xa,ya]=d?[x0,y0]:bocaL(t),k=1+.3*ss((t-CG+.25)/.25),yy=ya+30*k+1500*d*d,r=17,solo=LY+30,x=xa
 if(yy<solo){const top=d?yy-34:ya-2;P(`M${x-3} ${top}Q${x-3} ${yy-r*.9} ${x-r} ${yy}A${r} ${r} 0 0 0 ${x+r} ${yy}Q${x+3} ${yy-r*.9} ${x+3} ${top}Z`,AM);E(x,yy,r,r,AM);A(cl((t-SAI-.2)/.1),()=>{P(`M${x+4} ${yy+11}Q${x+13} ${yy+6} ${x+12} ${yy-3}`,'#f0a530',4);E(x-6,yy-5,4,5.5,'#fff8dc')})}
 else{const q=cl((d-sqrt(max(0,(solo-y0-39)/1500)))/.35);E(x,solo+3,38*out(q),7*out(q),'#e9a92c');if(q<1)for(let j=-2;j<3;j++)E(x+j*26*q,solo-38*sin(PI*q)*(1-abs(j)*.2),8*(1-q),8*(1-q),AM)}}
function deserto(t){const[gx,gy]=bocaL(t),[cx,cy,z]=saida(t-SAI,DS,gx,gy+30,[282,505,1.12]),a=avan(t),[,,s,pu]=bocaL(t)
 vista(cx,cy,z,()=>{g.deserto(t,{hora:.3});if(t>TL-.04)A(.55*cl((t-TL+.04)/.1),()=>raios(330,520,'#fff3c0',20,t*.5,.7))
  const chao=t-TL-.16;if(chao>0)voa(t,TL+.16,LX+20,LY+18,12,['#f3d3a0','#e0b478'],.6)
  lagarto(LX-34*a,LY+26*a+pu,s,t,{olho:t<TL?.8:1.3,px:0,py:.1,boca:t<TL-.05?'sorriso':'riso',baba:0,bo:.3*a,hy:-10*a,gira:-.1*sin(PI*cl((t-TL)/.4))+.05*a,anda:t<TL+.2&&t>TL-.1?1:0,sono:.45-TL+3.1*4,lingua:1.1*sin(PI*cl((t-TL-.55)/.36))});baba(t)})
 A(1-cl((t-SAI)/.07),()=>liquido(t))}
function cena(t,le){if(t>=SAI)return deserto(t);if(t>=TS2)return liquido(t)
 const[sx,sy]=tremor(t),[cx,cy,z]=camera(CAM,t,ENTRA);R(0,0,540,960,'#8fc9ac')
 G(sx,sy,1,0,()=>{
  vista(mix(270,cx,.7),mix(480,cy,.7),max(1.02,mix(1,z,.7)),()=>{X.c.drawImage(fundo,-6,-6,552,972)
   const r=1000*ease((t-TC+.06)/.36);if(r>1){X.c.save();X.c.beginPath();X.c.arc(CX+30,CY,r,0,PI*2);X.c.clip();R(-30,-30,600,1020,V(0,960,'#f2873a','#ffcf6e','#d9552f'));raios(CX+30,CY,'#fff3c0',20,t*.7,.65);X.c.restore();if(r<990)E(CX+30,CY,r,r,'#fff8dc',10)}
   if(t>TS-.02&&t<TP)A(.38*cl((t-TS+.02)/.12)*(1-cl((t-TP+.2)/.2)),()=>R(-30,-30,600,1020,'#16255a'))})
  vista(cx,cy,z,()=>{
   const v=bigode(le,t,{boca,olho,mE,mD}),sobe=ease((t-CAI+.06)/.24)
   if(sobe>0)caramelo(446,mix(790,640,sobe),.86,le,t,{abana:16,lingua:t>CAI+.32})
   if(t>TP-.1){const px=270+v.hx+v.lx,py=560+v.hy+v.ly;segura(px,py,-.5*(1-out((t-TP)/.34))+.05*exp(-max(0,t-TC)*7)*cos((t-TC)*30),26,1,()=>g.caneta(0,-58,EC,0))
    const b=t-TC-.02;if(b>0&&b<.34)for(const[a,q,w]of[[26,-160,1.9],[-34,-120,1.2]])brilho(px+a,py+q,w*sin(PI*b/.34))}
   g.mesa()
   g.prato(300,566,.72,t)
   voa(t,T1,280,384,5,COMIDA,.75);voa(t,T2,280,384,6,COMIDA,.75)
   // garfo na mão até JO; depois voa girando
   const hx=270+v.hx+v.rx,hy=560+v.hy+v.ry,bx=270+v.hx+v.cx+250*sin(v.tl),by=384+v.hy-34+v.cy,cheio=t<T1||t>E1&&t<T2||t>E2&&t<CAI
   if(t>TP+.04)g.garfo(432,592,-1.25,1.15);else{const mira=atan2(bx-hx,hy-by),r=mix(mira,-2.2,ease((hy-466)/34));g.garfo(hx,hy,r,1.3,cheio?1:0);E(hx,hy,17,15,'#e8a878');for(let i=0;i<3;i++)L(hx-9+i*8,hy-9,hx-10+i*8,hy+3,'#c47f56',2.2)}
   const c=(t-CAI)/.4;if(c>0&&c<1)G(mix(326,440,c),mix(414,548,c)-90*4*c*(1-c)*.6,1,c*9,()=>{E(0,0,23,17,'#8d4a30');E(-5,-4,12,8,'#b5643e')})
   if(c>=1)voa(t,CAI+.4,440,545,3,COMIDA,.45)
   A(ss((t-TS2+.08)/.08),()=>R(CX-60,CY-80,120,120,AM))})})}
hit(TL+.02,6)
const F=p.liga({cena,sobre:()=>{},rapido:t=>(t>TD+.1&&t<TS2)||(t>SAI&&t<SAI+.24)})
module.exports={marcas:{T1,E1,T2,E2,SO,TS,CAI,TP,TC,TD,TS2,SAI,TL,CG},HIT:p.HIT,N:p.N}
if(require.main===module)F.cli()
