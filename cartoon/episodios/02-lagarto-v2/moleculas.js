// Explicações de dentro: hormônio do corpo (colar amarelo) e o do lagarto (colar laranja e preto).
const m=require('./motor.js'),{X,cl,mix,ease,out,G,A,P,E,R,L,V,rad,clip,cache,txt,brilho}=m,{sin,cos,PI,max,min,abs,floor}=Math
const TIN='#242038'
const conta=(x,y,r,c,d)=>{E(x+1,y+2,r+2.5,r+2.5,'#1b163055');E(x,y,r,r,d);E(x-r*.08,y-r*.1,r*.86,r*.86,c);E(x-r*.34,y-r*.4,r*.24,r*.18,'#ffffffcc')}
const COR={corpo:i=>['#ffd84a','#c98d12'],lagarto:i=>i%3===1?['#57495f','#2c2534']:['#f99a4a','#c95f22']}
// f(i) -> [x,y] de cada conta; a última é a cabeça. some(i) 0..1 = conta já foi embora
function colar(f,n,tipo,t,{r=19,some=()=>0,olho=1,boca='sorriso',cab=30}={}){const p=Array.from({length:n},(_,i)=>f(i))
 for(let i=0;i<n-1;i++)if(some(i)<.1&&some(i+1)<.1)L(p[i][0],p[i][1],p[i+1][0],p[i+1][1],tipo==='corpo'?'#8c6210':'#7a3a1a',7)
 for(let i=0;i<n;i++){const z=some(i),[x,y]=p[i],h=i===n-1;if(z>=1)continue;const[c,d]=COR[tipo](i);if(z>0)for(let k=0;k<6;k++)E(x+46*z*cos(k*1.05+i),y-26*z+46*z*sin(k*1.05+i),9*(1-z),9*(1-z),'#fff4cf')
  A(1-z,()=>{conta(x,y-20*z,(h?cab:r)*(1-.4*z),h&&tipo!=='corpo'?'#f99a4a':c,h&&tipo!=='corpo'?'#c95f22':d);if(!h)return
   G(x,y-20*z,cab/30,.08*sin(t*3),()=>{const pisca=(t+1)%2.7<.1;for(const j of[-1,1]){E(j*11,-4,8,9,'#fffdf2');if(pisca)E(j*11,-4,8.5,9.5,c);else{E(j*11+1,-3,4.2,5.2,TIN);E(j*11+2.5,-5,1.6,1.8,'#fff')}
     if(olho<1&&!pisca)clip(`M${j*11-9} -14h18v19h-18Z`,()=>R(j*11-9,-14,18,19*(1-olho),'#c95f22'))}
    if(boca==='sorriso')P('M-8 10Q0 17 8 10',TIN,3.5);if(boca==='o')E(0,13,5,6,TIN);if(boca==='triste')P('M-7 15Q0 9 7 15',TIN,3.5);if(boca==='reta')L(-7,12,7,12,TIN,3.5)})})}
 return p}
function liquido(t,a,b,c){R(0,0,540,960,rad(270,400,680,a,b,c));for(let i=0;i<16;i++){const u=(t*.16*(1+i%3*.4)+i*.137)%1,x=(i*83)%540+14*sin(t*1.5+i),r=5+i%4*5;A(.5*sin(PI*u),()=>{E(x,960-1000*u,r,r,'#ffffff33');E(x,960-1000*u,r,r,'#ffffff88',2);E(x-r*.35,960-1000*u-r*.35,r*.25,r*.25,'#fff')})}}
function rotulo(s,x,y,k,cor,tx='#fff'){if(k<=.01)return;G(x,y,k,0,()=>{X.c.font='27px Inter';const w=X.c.measureText(s).width+34;R(-w/2,-22,w,46,'#1b163055',14);R(-w/2,-25,w,46,cor,14);txt(s,0,-1,27,tx)})}
module.exports={conta,colar,liquido,rotulo}
