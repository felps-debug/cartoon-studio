// Parte que não muda de um vídeo para outro: tempo por palavra, troca de rosto, impacto, legenda, título, contador, borrão e linha de comando.
const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),m=require('./motor.js'),{estudio}=require('./mola.js')
const {X,cl,out,make,G,A,E,R,L,rad,txt}=m,{sin,cos,PI,abs,max,min,floor,round,exp}=Math
const molaT=(t,f=3.1,z=.3)=>t<=0?0:1-exp(-z*2*PI*f*t)*cos(2*PI*f*t) // entrada de texto com quique
// Área coberta pelo Instagram, na tela de 540x960: topo, rodapé e coluna de botões à direita. Nada importante aqui.
const COBERTO=[[0,0,540,125],[0,760,540,200],[475,450,65,310]]
const guia=c=>{c.save();c.fillStyle='#ff000055';for(const r of COBERTO)c.fillRect(...r);c.restore()}
function palco({grupos,ruim=/$^/,mudo=[],yLegenda=726,yPilula=156}){
 const T=JSON.parse(fs.readFileSync(__dirname+'/timeline.json')),W=T.words,N=T.N*2,FIM=N/60,at=i=>i<W.length?W[i][1]:FIM,est=estudio(FIM)
 const boca=[],olho=[],mE=[],mD=[],HIT=[],GR=[...grupos,W.length]
 const cara=(t,b,o='n')=>{boca.push([t,b]);olho.push([t-.03,o])},mao=(t,e,d=e)=>{if(e)mE.push([t,e]);if(d)mD.push([t,d])},hit=(t,p)=>HIT.push([t,p])
 const ordena=()=>[boca,olho,mE,mD,HIT].forEach(l=>l.sort((a,b)=>a[0]-b[0]))
 function tremor(t){let x=0,y=0;for(const[h,p]of HIT){const d=t-h;if(d>=0&&d<.5){const a=.55*p*exp(-d*17);x+=a*sin(d*94+h);y+=a*cos(d*94)}}return[x,y]}
 function legenda(t){const j=GR.findIndex(i=>at(i)-.05>t),g=GR[(j<0?GR.length-1:j)-1];if(g===undefined||mudo.includes(g))return;const f=W.slice(g,GR[GR.indexOf(g)+1]),fi=f[f.length-1][2];if(t>fi+.5)return
  const c=X.c;c.font='42px Inter';const w=f.map(q=>c.measureText(q[0]).width+12),tot=w.reduce((a,b)=>a+b),e=molaT(t-f[0][1]+.08,3.6,.42),sai=cl((t-fi-.38)/.12)
  A((1-sai)*cl(e*1.5),()=>G(270,yLegenda+26*(1-e)+8*sai,min(1,400/tot)*(.8+.2*e),0,()=>{let x=-tot/2;f.forEach(([a,s],i)=>{const d=t-s+.03,on=d>=0&&(i===f.length-1||t<f[i+1][1]-.03),p=d>0?exp(-d*11)*cos(d*30):0;G(x+w[i]/2,0,1+.05*p,0,()=>txt(a,0,0,42,ruim.test(a)&&d>=0?'#ff7a74':on?'#ffdf42':'#ffffff',10));x+=w[i]})}))}
 // linhas: [índice da palavra, texto, x, y, tamanho, cor, amortecimento]; pulo = deslocamento que acompanha o corpo
 function titulo(t,linhas,sai,pulo=0){const s=cl((t-sai)/.12);if(s>=1)return;A(1-s,()=>G(270,max(-5,min(14,pulo))-60*s,1,0,()=>{for(const[i,a,x,y,n,c,z=.3]of linhas){const u=t-at(i)+.05;if(u<=0)continue;const k=molaT(u,3.1,z);G(x,y+30*(1-molaT(u,2.4,.4)),max(.01,k),.16*(1-k),()=>txt(a,0,0,n,c,n*.2))}}))}
 // pílula: {ini,sai,nome,num} ou com repetições {reps:[tempos],de,total,ruim}
 function pilula(t,o){if(t<o.ini)return;const s=o.sai?cl((t-o.sai)/.12):0;if(s>=1)return;const k=molaT(t-o.ini+.02,2.8,.34),r=o.reps,fe=r?r.filter(x=>x<=t):[],ul=fe.length?fe[fe.length-1]:o.ini,n=fe.length,pu=r&&n?exp(-(t-ul)*9)*cos((t-ul)*26):0,mal=o.ruim&&t>o.ruim,cor=mal?'#ff6b68':'#ffffff'
  A(1-s,()=>G(270+(mal&&t<o.ruim+.25?5*sin(t*70):0),yPilula-90*(1-k),1+.13*pu,(1-k)*.2,()=>{const w=r?248:128;R(-w/2,-27,w,54,'#191528f2',13);txt(o.nome,r?-92:-18,1,21,'#d9d4ea');txt(String(o.num),r?-57:32,0,32,'#ffdf42')
   if(r){L(-30,-14,-30,14,'#ffffff33',2);const q=cl((t-ul)/.12),tr=n?40*(1-out(q)):0;X.c.save();X.c.beginPath();X.c.rect(-24,-24,60,48);X.c.clip();txt(String(o.de+n),8,tr,34,cor);if(n&&q<1)txt(String(o.de+n-1),8,tr-40,34,cor);X.c.restore();txt('/'+o.total,72,3,22,mal?'#ff6b68':'#a9a3bf')}}))}
 // rápido(t): true nos trechos em que um objeto (não o corpo) se move rápido
 function liga({cena,sobre,rapido=()=>false}){ordena();const le=est.roda()
  const vel=t=>{const e=1/120;let s=abs(le('cz',t+e)-le('cz',t-e))*400;for(const[k,p]of[['hy',1],['hx',1],['cy',.6],['cx',.6],['lx',.7],['ly',.7],['rx',.7],['ry',.7]])s=max(s,abs(le(k,t+e)-le(k,t-e))*p);return rapido(t)?max(s,36):s}
  function quadro(n){const t=n/60,k=max(1,min(10,round(vel(t)/6))),o=make();for(let i=0;i<k;i++){X.c=make();X.t=max(0,t-(i/k)*.36/60);cena(X.t,le);o.globalAlpha=1/(i+1);o.drawImage(X.c.canvas,0,0,540,960)}
   o.globalAlpha=1;X.c=o;X.t=t;R(0,0,540,960,rad(270,460,660,'#20153100','#20153100','#1c122a55'));sobre(t,le);legenda(t);return o.canvas}
  return{le,vel,quadro,N,W,HIT,
   cli(){const a=process.argv
    if(a[2]==='folha'){const l=/^\d+-\d+-\d+$/.test(a[4])?(([p,q,s])=>{const r=[];for(let i=p;i<min(q,N);i+=s)r.push(i);return r})(a[4].split('-').map(Number)):a[4].split(',').map(Number),w=+a[5]||200,q=+a[6]||10,g=a.includes('guia'),s=createCanvas(w*q,Math.ceil(l.length/q)*w*16/9),x=s.getContext('2d');l.forEach((n,j)=>{const k=quadro(n);if(g)guia(k.getContext('2d'));x.drawImage(k,j%q*w,floor(j/q)*w*16/9,w,w*16/9)});fs.writeFileSync(a[3],s.toBuffer('image/jpeg',92))}
    else if(a[2]==='palavras')console.log(W.map((w,i)=>`${i}:${w[0]}@${w[1]}`).join(' '),'| N',N)
    else (async()=>{for(let n=+a[2];n<+a[3];n+=+(process.env.PASSO||1))if(!process.stdout.write(quadro(n).toBuffer('image/jpeg',95)))await new Promise(r=>process.stdout.once('drain',r))})()}}}
 return{at,W,N,FIM,...est,boca,olho,mE,mD,cara,mao,hit,HIT,tremor,legenda,titulo,pilula,liga}}
module.exports={palco,molaT}
