// Começo do lagarto num plano só: câmera viaja pelo deserto com ele (palavras 7 a 30).
const m=require('./motor.js'),{X,cl,ease,out,back,mix,G,A,P,E,R,L,V,rad,txt,poeira,estouro,brilho}=m,{sin,cos,PI,max,min,abs,floor,exp}=Math
const g=require('./lugares.js'),{mola,bicho,mosca}=require('./bicho.js'),{p}=require('./atuacao.js'),{at}=p
const T={entra:at(7)-.06,ve:at(9),freia:at(10)+.05,bote:at(11)-.05,pousa:at(11)+.22,solta:at(12)+.06,cai:at(16)+.02,bate:at(16)+.3,corre:at(18)-.12,pula:at(19)+.02,chao:at(19)+.4,chega:at(22)-.02,rosna:at(23)-.02,foge:at(24)+.3,volta:at(24)+.6,e1:at(25)+.02,e2:at(27)-.04,e3:at(28)-.02,e4:at(29)+.04,fim:at(31)-.06}
const CH=612,PX=520,PY=580 // chão; pedra
const tudo=(ks,f,z)=>mola(ks,f,z)
// ---------- lagarto
const xis=t=>t<T.corre?mix(-470,0,1-(1-cl((t-T.entra+.1)/(T.bote-T.entra+.05)))**1.7):t<T.pula?mix(0,250,cl((t-T.corre-.06)/(T.pula-T.corre-.06))**1.5):mix(250,PX-30,cl((t-T.pula)/(T.chao-T.pula)))
const ypi=t=>t<T.pula?CH:t<T.chao?mix(CH,PY,cl((t-T.pula)/(T.chao-T.pula)))-150*4*cl((t-T.pula)/(T.chao-T.pula))*(1-cl((t-T.pula)/(T.chao-T.pula))):PY
const C={ // canais: [quando, valor]
 alt:tudo([[0,52],[T.freia,40],[T.bote,56],[T.pousa,50],[T.corre,40],[T.pula-.04,36],[T.pula+.04,56],[T.chao,24,{f:5,z:.3}],[T.rosna-.14,24],[T.rosna,58,{f:5}],[T.volta,30],[T.e1,28],[T.e2-.1,24],[T.e2,44],[T.e3-.06,48],[T.e3+.06,28],[T.e4,29]],4,.42),
 pitch:tudo([[0,.04],[T.freia,-.16,{f:4}],[T.bote,.26,{f:5}],[T.pousa,.1],[T.solta,.12],[T.bate,-.02],[T.corre,-.12],[T.corre+.15,.06],[T.pula-.05,-.1],[T.pula+.02,.42,{f:5}],[T.pula+.22,-.22],[T.chao,.02],[T.rosna-.15,-.12],[T.rosna,.3,{f:5}],[T.volta,.02]],3.4,.4),
 arco:tudo([[0,0],[T.freia,.2],[T.bote,-.25],[T.pousa,0],[T.pula,-.5],[T.pula+.22,.5],[T.chao,0],[T.rosna,-.3],[T.volta,0],[T.e2,.25],[T.e3,0]],3.4,.42),
 cauda:tudo([[0,.15],[T.freia,.95],[T.bote,.2],[T.solta,.35],[T.corre,.5],[T.pula,-.6],[T.pula+.24,.9],[T.chao,-.05],[at(21),.45],[T.rosna,1.1,{f:4}],[T.volta,.1],[T.e2,.5],[T.e3,-.1],[T.e4,.3]],2.6,.3),
 abana:tudo([[0,.3],[T.freia,.12],[T.pousa,.34],[T.corre,.3],[T.chao,.13],[T.rosna,.5],[T.volta,.14],[T.e2,.3],[T.e3,.05],[T.e4,.16]],3,.7),
 est:tudo([[0,0],[T.freia,-.09],[T.bote,.14,{f:6}],[T.bote+.16,0],[T.corre,-.06],[T.pula-.05,-.12],[T.pula+.02,.18,{f:6}],[T.chao-.02,.02],[T.chao,.16,{f:7,z:.22}],[T.chao+.1,0,{f:5,z:.25}],[T.rosna-.14,-.1],[T.rosna,.12,{f:6}],[T.rosna+.2,.03],[T.volta,0],[T.e2-.06,-.08],[T.e2+.1,0],[T.e3-.06,-.08],[T.e3+.1,0],[T.e4-.05,-.05],[T.e4+.08,0]],5,.3),
 hx:tudo([[0,0],[T.freia,26,{f:4}],[T.bote-.1,-16],[T.bote,34,{f:6}],[T.pousa,0],[T.bate,4],[T.pula,14],[T.chao,0],[T.rosna-.15,-24],[T.rosna,36,{f:6}],[T.volta,0]],3.6,.38),
 hy:tudo([[0,0],[T.ve,-16],[T.freia,8],[T.bote,-26],[T.pousa,0],[T.solta,-6],[T.cai,6],[T.bate,10],[T.corre,0],[T.pula,-8],[T.chao,24,{f:6,z:.25}],[T.chao+.12,6],[at(21)-.1,-24],[at(22),0],[T.rosna-.14,8],[T.rosna,-14],[T.volta,12],[T.e4,14]],3.8,.35),
 hr:tudo([[0,0],[T.ve,-.18],[T.freia,.14],[T.bote,-.3,{f:5}],[T.pousa,0],[T.solta+.1,-.18],[T.solta+.42,.18],[T.cai-.16,-.05],[T.bate,.2],[T.corre,-.06],[T.pula,-.25],[T.pula+.25,.2],[T.chao,.06],[at(21)-.1,-.22],[at(22),.04],[T.rosna-.12,-.2],[T.rosna,.12,{f:6}],[T.volta,0],[T.e3,.12],[T.e4,.06]],3.2,.36),
 v:tudo([[0,.75],[T.ve,.4],[T.freia,.5],[T.pousa,0],[T.solta,.4],[T.solta+.3,-.2],[T.cai,.35],[T.corre,.8],[T.chao,.2],[at(21),-.5],[T.chega,.9],[T.rosna,.85],[T.volta,.1],[T.e3,-.2],[T.e4,0]],4,.6),
 abre:tudo([[0,0],[T.ve,.2],[T.freia,.1],[T.bote-.04,.65,{f:7}],[T.bote+.16,0],[T.solta,.16],[T.bate+.1,.5],[T.corre,.2],[T.pula,.6],[T.chao,0],[at(21)-.12,.95,{f:3}],[at(22)-.05,0],[T.rosna-.03,1,{f:7}],[T.foge+.1,.25],[T.volta,0]],5,.55),
 olho:tudo([[0,.8],[T.ve,1.25],[T.freia,1.1],[T.bote,1.3],[T.pousa,1.15],[T.solta,.9],[T.cai,.7],[T.bate,1.25],[T.corre,1],[T.pula,1.3],[T.chao,.1,{f:8}],[T.chao+.22,.7],[at(21)-.12,.05],[at(22),.8],[T.rosna-.12,.35],[T.rosna,1.1,{f:8}],[T.volta,.6],[T.e3,.1],[T.e4,.12]],5,.6),
 vesgo:tudo([[0,0],[T.pousa,1],[T.solta+.05,0]],6,.5),raiva:tudo([[0,0],[T.rosna-.1,1],[T.volta,0]],7,.6),
 giro:tudo([[0,0],[T.e2-.08,PI,{f:3.2,z:.55}],[T.e3-.08,2*PI,{f:3.2,z:.55}]],3.2,.55),hop:tudo([[0,0]],3,.5),
 pend:tudo([[0,0],[T.solta+.1,.35],[T.solta+.34,-.4],[T.solta+.6,.25],[T.cai,0]],2.6,.14)}
const pulinho=t=>[T.e2,T.e3,T.e4].reduce((a,q)=>a+(t>q-.1&&t<q+.16?-115*sin(PI*(t-q+.1)/.26)*(q===T.e4?.2:1):0),0)
function estado(t){const x=xis(t),vel=abs(xis(t+.01)-xis(t-.01))/.02,ar=t>T.pula&&t<T.chao?1:cl(abs(sin(C.giro(t)/2))*1.4),li=t>T.bote-.05&&t<T.bote+.22?sin(PI*(t-T.bote+.05)/.27):t>T.e1&&t<T.e3?.35:t>T.chao+.3&&t<T.chao+.5?sin(PI*(t-T.chao-.3)/.2)*.4:0,tr=t<T.foge&&t>T.rosna?sin(t*95)*3:t>T.e3&&t<T.e4?sin(t*80)*2.4:0
 const f=mosc(t),q={x:x+tr,y:ypi(t)+pulinho(t)+(t>T.chao?0:0),s:.9,passo:x*PI/46,anda:cl(vel/170)*(t<T.pula),ar,lingua:li,lang:t<T.bote+.3?-1.75:t>T.e2?.3:-.4,dentes:t>T.rosna-.1&&t<T.volta,baba:t<T.solta?0:t<T.cai?cl((t-T.solta)/(T.cai-T.solta-.1))*1.3:t<T.corre?.12:0,oculos:t>T.e1&&t<T.e2+.02,gorro:t>T.e3&&t<T.e4-.02,cachecol:t>T.e3&&t<T.e4-.02,abF:t>T.rosna&&t<T.volta?17:t<T.bote?9:4,semPisca:t<T.chao||t>T.rosna-.2&&t<T.volta}
 for(const k of['alt','pitch','arco','cauda','abana','est','hx','hy','hr','v','abre','olho','vesgo','raiva','giro','pend'])q[k]=C[k](t);q.alt=max(20,q.alt);q.olho=max(.04,q.olho);if(q.giro>6.2)q.giro=q.giro-2*PI
 // olhos seguem a mosca, a gota, o sol, o escorpião
 const bx=x+96,by=q.y-110;if(t<T.solta+.75){q.px=cl((f[0]-bx)/120+.5)*2-1;q.py=cl((f[1]-by)/90+.5)*2-1}else if(t<T.corre){q.px=.4;q.py=.9}else if(t>at(21)&&t<T.chega){q.px=-.5;q.py=-.6}else if(t>T.chega&&t<T.volta){q.px=.95;q.py=.5}else{q.px=.2;q.py=0}
 return q}
// ---------- mosca: entra, dá voltas, escapa do bote, pousa no focinho, provoca e some
function mosc(t){const hx=xis(t)+102,hy=ypi(t)-104;if(t<T.ve-.1)return[hx+420-560*cl((t-T.entra)/.6),hy-150+40*sin(t*9)]
 if(t<T.bote-.02){const a=(t-T.ve)*11;return[hx+60+110*cos(a),hy-60+52*sin(a*1.3)]}
 if(t<T.pousa){const u=(t-T.bote+.02)/(T.pousa-T.bote+.02);return[hx+mix(150,2,ease(u)),hy-mix(40,-4,ease(u))-120*sin(PI*u)]}
 if(t<T.solta)return[hx+2+sin(t*30),hy-3]
 const u=t-T.solta;return[hx+95*sin(u*6.2)+(u>.75?(u-.75)**2*900:0),hy-60-30*cos(u*8)-(u>.75?(u-.75)*260:0)]}
// ---------- escorpião
function esc(t){const y=664;if(t<T.cai+.1)return{x:mix(330,172,cl((t-T.solta+.1)/.95)),y,flip:1,anda:t<T.solta+.85?1:0,susto:0}
 if(t<T.corre+.1)return{x:172,y,flip:1,anda:0,susto:t<T.bate?0:cl((t-T.bate)/.3)||.01,molha:t>T.bate}
 if(t<T.chega)return{x:mix(172,742,ease((t-T.corre-.1)/(T.chega-T.corre-.1))),y:y+10,flip:0,anda:2,molha:1}
 if(t<T.rosna+.06)return{x:742-10*abs(sin(t*14)),y:y+8,flip:1,anda:1,susto:0,garra:1}
 if(t<T.foge)return{x:748+16*cl((t-T.rosna)/.1),y:y+8,flip:1,anda:0,susto:cl((t-T.rosna-.06)/(T.foge-T.rosna-.06))}
 return{x:764+max(0,t-T.foge)**1.4*1500,y:y+8,flip:0,anda:2,susto:1.6}}
// ---------- câmera
const cx=mola([[0,150],[T.entra,170,{snap:1}],[T.ve,70],[T.freia,50],[T.bote,96],[T.solta,96],[T.cai-.02,150,{f:3.6,z:.8}],[T.corre-.05,250,{f:2.6}],[T.pula,400],[T.chao,500],[at(21),500],[T.chega-.1,590],[T.rosna,640,{f:4.2}],[T.foge+.06,1010,{f:2.2,z:.9}],[T.volta+.06,540,{f:2.4,z:.8}],[T.e3,566]],1.7,.72)
const cy=mola([[0,330],[T.entra,330,{snap:1}],[T.entra+.2,470],[T.bote,512],[T.solta,520],[T.cai+.02,628,{f:4,z:.75}],[T.corre-.05,440,{f:2.4}],[T.pula,400],[T.chao,478,{f:3}],[at(21),430],[T.chega-.1,500],[T.rosna,540,{f:4}],[T.foge,500],[T.volta,510],[T.e4,505]],2,.68)
const cz=mola([[0,.8],[T.entra,.72,{snap:1}],[T.ve-.2,1.0],[T.freia,1.12],[T.bote,1.2],[T.solta,1.42,{f:1.5}],[T.cai,1.9,{f:3.4,z:.8}],[T.corre-.08,.84,{f:2.6,z:.65}],[T.chao,1.02],[at(21),1.12],[T.chega-.1,1.0],[T.rosna,1.34,{f:5,z:.42}],[T.foge+.04,.96,{f:3}],[T.volta,1.3,{f:2}],[T.e3,1.18],[T.e4,1.06]],2,.62)
const cr=mola([[0,0],[T.entra,-.1,{snap:1}],[T.ve,.03],[T.freia,-.05],[T.bote,.06,{f:3}],[T.solta,-.02],[T.solta+.4,.04],[T.cai,-.07],[T.bate,.05,{f:4}],[T.corre,0],[T.pula,-.07],[T.chao,.05,{f:4,z:.3}],[at(21),-.01],[T.rosna,-.1,{f:5,z:.35}],[T.foge,.07],[T.volta,-.03],[T.e2,.04],[T.e3,-.04],[T.e4,.03]],2.2,.5)
const BAQUE=[[T.bate,7],[T.chao,15],[T.rosna,11],[T.e2+.16,6],[T.e3+.16,6]]
const camera=t=>{let a=0,b=0;for(const[h,f]of BAQUE){const d=t-h;if(d>0&&d<.5){const k=f*exp(-d*10);a+=k*sin(d*80);b+=k*cos(d*71)}}return{x:(t<T.corre?xis(t):0)+cx(t)+6*sin(t*1.3)+a,y:cy(t)+5*sin(t*1.7)+b,z:cz(t),r:cr(t)+.008*sin(t*1.1)}}
const h=i=>{const q=sin(i*127.1+11.7)*43758.5453;return q-floor(q)}
// camada com profundidade k: 0 = céu, 1 = onde ele pisa, >1 = perto da lente
function camada(c,k,f){X.c.save();X.c.translate(270,480);X.c.rotate(c.r*(.5+.5*min(1,k)));const z=k>1?c.z*k:1+(c.z-1)*(.35+.65*k);X.c.scale(z,z);X.c.translate(-c.x*k,-(480+(c.y-480)*(.3+.7*min(1,k))));const w=340/z+80;f(c.x*k-w,c.x*k+w);X.c.restore()}
const rep=(a,b,passo,f)=>{for(let i=floor(a/passo)-1;i<=b/passo+1;i++)f(i*passo+h(i)*passo*.5,i)}
function cacto(x,y,s,i){G(x,y,s,0,()=>{const c='#4f9c62',d='#377a4c',l=h(i+9)>.5?1:-1;L(0,0,0,-150,d,40);L(4,0,4,-150,c,32);for(const[j,b,q]of[[l,-60,44],[-l,-84,40]]){P(`M0 ${b}L${j*46} ${b}L${j*46} ${b-q}`,d,24);P(`M0 ${b}L${j*45} ${b}L${j*45} ${b-q}`,c,17)}for(let k=0;k<7;k++)L(4,-8-k*21,4,-15-k*21,'#bfe6b0',3);E(4,-172,10,9,'#ff7d9c')})}
// estação: 0 nada, 1 verão, 2 vento, 3 neve, 4 flores
const est=t=>t<T.e1?0:t<T.e2?1:t<T.e3?2:t<T.e4?3:4
const MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'],DIA=[31,28,12,30,9,24,3,15,7,20,2,31]
function longe(c,t,dia){
 R(0,0,540,960,V(0,620,'#3f9fc4','#9ad4cf','#ffe3ac'))
 camada(c,.04,()=>{const x=mix(-190,230,dia),y=290-170*sin(PI*dia);X.c.save();X.c.globalCompositeOperation='screen';E(x,y,250,250,rad(x,y,250,'#fff0b4dd','#ffd27a00'));X.c.restore();G(x,y,1,t*.5,()=>{for(let i=0;i<10;i++){X.c.rotate(PI/5);L(60,0,76+6*sin(t*6+i),0,'#fff4c4',7)}});E(x,y,46,46,'#fff4c4')})
 camada(c,.1,(a,q)=>rep(a,q,230,(x,i)=>{const y=190+h(i+3)*170;E(x+t*9,y,60,15,'#ffffff88');E(x+18+t*9,y-11,32,15,'#ffffff88')}))
 camada(c,.22,(a,q)=>{rep(a,q,250,(x,i)=>{const w=70+h(i)*60,k=60+h(i+5)*80;P(`M${x-w-18} 540L${x-w} ${530-k}L${x+w} ${526-k}L${x+w+20} 540Z`,'#d98a63');P(`M${x-w} ${530-k}L${x+w} ${526-k}L${x+w+4} ${542-k}L${x-w-4} ${546-k}Z`,'#eba679');P(`M${x-w-18} 540L${x-w} ${530-k}L${x-w*.5} ${529-k}L${x-w*.6} 540Z`,'#b96d52')});R(a-300,528,q-a+600,500,'#e8a978')})
 camada(c,.5,(a,q)=>{rep(a,q,300,(x,i)=>{E(x,566,230,38+h(i)*16,i%2?'#eeb46d':'#f2bd79');if(h(i+2)>.35)cacto(x+60,556,.42+h(i)*.16,i)});R(a-300,560,q-a+600,500,'#eeb46d')})
}
function chao(a,q){P(`M${a-300} 1500L${a-300} 590`+Array.from({length:40},(_,i)=>{const x=a-300+(q-a+600)*i/39;return`L${x} ${586+7*sin(x*.011)}`}).join('')+`L${q+300} 1500Z`,'#e6a352')
  rep(a,q,110,(x,i)=>{const y=625+h(i+1)*210,w=30+h(i)*50;P(`M${x} ${y}q${w/2} -9 ${w} 0`,'#c07a36',3);if(h(i+7)>.55){E(x+40,y+26,13+h(i)*9,8,'#b5795c');E(x+37,y+23,8,4,'#d89b78')}});rep(a,q,520,(x,i)=>{if(abs(x-PX)>330)cacto(x+120,602,.95,i)})}
function comeco(t){const c=camera(t),e=est(t),b=estado(t),s=esc(t),f=mosc(t),nv=t>T.e3-.05?cl((t-T.e3+.05)/.1)*(1-cl((t-T.e4+.02)/.12)):0
 const pas=cl((t-T.e1)/(T.fim-T.e1)),dia=t<T.e1?.62:(.35+pas*3.3)%1
 longe(c,t,dia)
 camada(c,1,(a,q)=>{chao(a,q)
  if(nv)A(nv,()=>E(PX,PY+40,420,70,'#f4fbff'))
  g.pedra(PX,PY+6);if(nv)A(nv,()=>{P(`M${PX-196} ${PY+16}Q${PX-120} ${PY-22} ${PX} ${PY-12}Q${PX+120} ${PY-20} ${PX+196} ${PY+14}Q${PX+150} ${PY+40} ${PX+110} ${PY+20}Q${PX+60} ${PY+46} ${PX+10} ${PY+22}Q${PX-50} ${PY+44} ${PX-100} ${PY+20}Q${PX-150} ${PY+42} ${PX-196} ${PY+16}Z`,'#f4fbff')})
  if(e===4)for(let i=0;i<9;i++){const k=back((t-T.e4-i*.025)/.22);if(k>0)G(PX-190+i*47,PY+26+(i%3)*22,k,.15*sin(t*4+i),()=>{L(0,0,0,22,'#4f9c62',4);for(let j=0;j<5;j++)E(8*cos(j*1.257),8*sin(j*1.257),6.5,6.5,['#ff7d9c','#fff6dc','#b58cf0'][i%3]);E(0,0,5,5,'#ffcf39')})}
  // poeira dos passos, da freada, da queda
  if(t<T.bote)for(let i=0;i<7;i++){const q0=T.entra+i*.19;poeira(xis(q0)-70,CH-2,(t-q0)/.4,'#f6d7a4')}
  for(let i=0;i<4;i++)poeira(xis(T.freia+i*.06)+70,CH,(t-T.freia-i*.06)/.5,'#f6d7a4');for(let i=0;i<3;i++)poeira(60+i*80,CH,(t-T.corre-.1-i*.08)/.4,'#f6d7a4')
  if(t>T.chao)for(const j of[-1,1])G(PX-30+j*60,PY,j,0,()=>{for(let i=0;i<3;i++)poeira(-30*i,0,(t-T.chao-i*.03)/.6,'#f6d7a4')},1)
  for(const q of[T.e2+.16,T.e3+.16])for(const j of[-1,1])G(PX+j*70,PY,j,0,()=>poeira(-10,0,(t-q)/.35,nv?'#ffffff':'#f6d7a4'),1)
  m.sombra(b.x,t>T.pula&&t<T.chao?mix(CH,PY,.5):ypi(t)+2,1.05-.5*cl((ypi(t)-b.y+max(0,CH-b.y)*(t<T.chao))/160),1.5)
  bicho(b.x,b.y,b.s,t,b)
  if(t<T.solta+1.2){for(let i=1;i<9;i++){const q=mosc(t-i*.035);E(q[0],q[1],2.2,2.2,'#24203866')}mosca(f[0],f[1],1.25,t,t>T.pousa&&t<T.solta?.1:.3*sin(t*12))}
  // a gota viaja até a cabeça do escorpião
  if(t>T.cai&&t<T.bate){const u=(t-T.cai)/(T.bate-T.cai);G(mix(b.x+150,168,u),mix(b.y-52,640,u*u),1.5,0,()=>{P(`M0 ${-24-14*u}Q13 2 0 13Q-13 2 0 ${-24-14*u}`,'#a5ecf5');E(-3,3,2.5,4,'#fff')})}
  if(s.x<3000){g.escorpiao(s.x,s.y,1.2,t,s);const d=t-T.bate;if(d>0&&d<.6)for(let i=0;i<9;i++){const a=-PI*(i+.5)/9,v=150+60*h(i);G(168+v*cos(a)*d,638+v*sin(a)*d+420*d*d,1-d,0,()=>E(0,0,7,7,'#a5ecf5'))}if(s.molha)for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;A(1-u,()=>P(`M${s.x-26+i*24} ${s.y-34+46*u}q6 9 0 12q-6 -3 0 -12`,'#a5ecf5'))}}
  estouro(168,636,(t-T.bate)/.3,48,10,'#d8f8ff');if(t>T.rosna+.04&&t<T.foge+.1)txt('!',s.x-8,s.y-112-14*s.susto,74,'#ff5a4a',12)
  if(t>T.rosna&&t<T.foge)for(let i=0;i<5;i++){const u=((t-T.rosna)*3+i*.2)%1,a=-.5+i*.25;A(1-u,()=>L(b.x+205+70*u*cos(a),b.y-88+90*u*sin(a),b.x+225+95*u*cos(a),b.y-88+112*u*sin(a),'#fff4c8',7))}
  if(t>T.foge)for(let i=0;i<5;i++)poeira(764+i*95,680,(t-T.foge-.12-i*.05)/.5,'#f6d7a4')
  if(e===1)for(let i=0;i<3;i++){const u=(t*1.4+i/3)%1;A(1-u,()=>G(b.x+60+i*44,b.y-170-30*u,1,0,()=>P('M0 -10Q9 5 0 9Q-9 5 0 -10','#bcf6ff')))}
  if(e===4){for(let i=0;i<3;i++){const u=((t-T.e4)*1.5+i/3)%1;A(sin(PI*u),()=>txt('z',b.x+150+46*u,b.y-150-80*u,24+16*u,'#fff',6))}const bx=b.x+96+10*sin(t*3),by=b.y-158+6*sin(t*5);for(const j of[-1,1])G(bx,by,j,-.3,()=>{E(11*abs(cos(t*13)),-4,11*abs(cos(t*13)),13,'#b58cf0');E(9*abs(cos(t*13)),9,8*abs(cos(t*13)),8,'#ffcf39')},1);L(bx,by-9,bx,by+10,'#242038',4)}})
 // clima
 if(e===2)for(let i=0;i<16;i++){const u=(t*1.7+i*.137)%1;G(620-720*u,120+(i*97%560)+40*sin(u*9+i),1.1,t*8+i,()=>P('M-13 0Q0 -11 13 0Q0 11 -13 0Z',['#e5684f','#f2b340','#c9743f'][i%3]))}
 if(nv)A(nv,()=>{R(0,0,540,960,'#7fb6e83c');for(let i=0;i<44;i++){const u=(t*(.5+h(i)*.5)+h(i+50))%1;E(h(i+9)*580-40*u,-20+1000*u,3+h(i)*6,3+h(i)*6,'#fff')}})
 if(t>T.e1-.1){const n=cl(1-sin(PI*dia)*2.1);if(n>0)A(n*.32,()=>R(0,0,540,960,'#1d2258'));for(let i=0;i<12;i++){const u=(t-T.e1+.06-i*.135)/.62;if(u>0&&u<1){const k=.5+1.5*u*u*(i%3===0?1.25:.7);g.folhinha(mix(i%2?330:210,i%2?640:-100,u**1.6),mix(300,[60,690,180,420][i%4],u),k,(i%2?1:-1)*(.2+1.6*u),MES[i],DIA[i])}}}
 // planta passando perto da lente
 camada(c,1.55,(a,q)=>rep(a,q,620,(x,i)=>{if(t<T.e1)G(x+200,855,1.25,.05*sin(t*2+i),()=>{X.c.filter='blur(5px)';for(let j=-4;j<=4;j++)P(`M${j*7} 60Q${j*16} -40 ${j*36} ${-120+abs(j)*17}Q${j*20+12} -30 ${j*7+14} 60Z`,j%2?'#2f6b45':'#3d8455');X.c.filter='none'})}))}
// ---------- final: deitado na pedra, folha de março, arroto que varre o escorpião, mosca volta e a baba cresce
const Z={ini:at(174)-.06,olha:at(176)-.04,corte:at(177)-.06,mar:at(179)-.1,enche:at(181)-.02,arr:at(183)-.02,sol:at(183)+.4,mosca:at(185)+.25}
const ml=(ks,f,z)=>mola(ks,f,z,59)
const D={hy:ml([[0,14],[Z.olha,-12],[Z.corte+.1,2],[Z.mar,-12],[Z.enche,-4],[Z.enche+.1,-20],[Z.arr,10,{f:6}],[Z.arr+.3,-4],[Z.sol+.2,10],[Z.mosca+.5,2]],3.2,.35),hx:ml([[0,0],[Z.enche,-16],[Z.arr,30,{f:6}],[Z.arr+.32,0]],3.4,.35),
 hr:ml([[0,.08],[Z.olha,-.08],[Z.corte+.15,.1],[Z.mar,-.16],[Z.mar+.5,.1],[Z.enche,-.18],[Z.arr,.14,{f:6}],[Z.arr+.36,-.06],[Z.sol+.2,.07],[Z.mosca+.45,-.05]],3,.36),
 v:ml([[0,.1],[Z.olha,-.3],[Z.corte,.2],[Z.mar,.8],[Z.mar+.5,-.8],[Z.enche,.5],[Z.arr,.8],[Z.sol,.1]],4,.6),abre:ml([[0,0],[Z.arr-.02,.85,{f:8}],[Z.arr+.36,0]],5,.5),bo:ml([[0,0],[Z.enche,1.1],[Z.arr,.2],[Z.arr+.3,0]],4,.4),
 olho:ml([[0,.12],[Z.olha-.05,.75],[Z.mar,1],[Z.enche,1.2],[Z.arr,.1,{f:8}],[Z.sol,.6]],5,.6),est:ml([[0,0],[Z.corte+.1,.06],[Z.corte+.25,0],[Z.enche,-.11],[Z.arr,.13,{f:7,z:.25}],[Z.arr+.2,0]],5,.3),alt:ml([[0,28],[Z.enche,42],[Z.arr,32,{f:6}],[Z.arr+.3,27]],4,.35),
 cauda:ml([[0,.2],[Z.olha,.55],[Z.corte+.2,.1],[Z.enche,.9],[Z.arr,-.1],[Z.sol,.4]],2.6,.3),vesgo:ml([[0,0],[Z.mosca+.46,1]],6,.5)}
function fim(t){const u=cl((t-Z.corte)/(57.5-Z.corte)),perto=t>=Z.corte,k=perto?ease((t-Z.corte)/3):cl((t-Z.ini)/1.1),tr=t>Z.arr&&t<Z.arr+.36?1:0,c={x:perto?562:505,y:perto?505:470,z:perto?mix(1.32,1.46,k):mix(.98,1.06,k),r:0}
 if(t>Z.arr&&t<Z.arr+.5){const d=t-Z.arr;c.x+=7*exp(-d*9)*sin(d*80);c.y+=7*exp(-d*9)*cos(d*71)}
 longe(c,t,.62)
 camada(c,1,(a,q)=>{chao(a,q)
  // escorpião espia atrás da pedra e é varrido pelo arroto
  const sai=max(0,t-Z.arr-.1),sob=back((t-Z.corte-.1)/.3);if(sai<1)G(746+sai*760,640-max(0,(perto?sob:0)-.0)*0-230*sai+380*sai*sai,1,sai*13,()=>g.escorpiao(0,0,1.15,t,{flip:sai?0:1,anda:sai?2:perto?0:1,susto:sai?1:t>Z.enche?.5:0}))
  g.pedra(PX,PY+6);m.sombra(PX-40,PY+2,1.05,1.5)
  const o={abana:.2,abF:3,lingua:t>Z.olha+.25&&t<Z.olha+.5?sin(PI*(t-Z.olha-.25)/.25)*.4:0,px:t>Z.mar&&t<Z.mar+.75?mix(.9,-.9,ease((t-Z.mar)/.6)):t>Z.sol?.5:.2,py:t>Z.mar&&t<Z.mar+.75?-.7:0,baba:t>Z.sol+.1?cl((t-Z.sol-.1)/1.35)*1.2:0,pend:.16*sin(t*4)}
  for(const q of['hy','hx','hr','v','abre','bo','olho','est','alt','cauda','vesgo'])o[q]=D[q](t);o.olho=max(.04,o.olho);bicho(PX-40+tr*3*sin(t*90),PY,.95,t,o)
  const bx=PX+66,by=PY-76
  if(!perto||t<Z.mar)for(let i=0;i<3;i++){const w=(t*.8+i/3)%1;if(t<Z.olha)A(sin(PI*w),()=>txt('z',bx+50+46*w,by-60-80*w,24+16*w,'#fff',6))}
  for(let i=0;i<9;i++){const w=cl((t-Z.arr-i*.035)/.65);if(w>0&&w<1)A((1-w)*.85,()=>E(bx+112+190*w*(.5+h(i)),by+62+(h(i+4)-.5)*120*w,14+30*w,12+24*w,'#d2f0a6'))}
  for(let i=0;i<5;i++){const w=cl((t-Z.arr)/.4),n=-.5+i*.25;if(w>0&&w<1)A(1-w,()=>L(bx+118+90*w,by+58+120*n*w,bx+150+120*w,by+58+150*n*w,'#fff4c8',7))}
  if(t>Z.mosca){const w=cl((t-Z.mosca)/.55),fx=mix(bx+260,bx+4,ease(w)),fy=mix(by-190,by-6+D.hy(t)*.9,ease(w))+30*sin(w*PI*3)*(1-w);mosca(fx,fy,1.2,t,w<1?.3*sin(t*12):.05)}})
 const w=(t-Z.mar)/.85;if(w>0&&w<1)g.folhinha(mix(650,-120,w),255-80*sin(PI*w)+14*sin(w*9),1.2,-.35+.8*w,'MARÇO',12)}
// velocidade da câmera e do bicho, para o borrão
const veloz=t=>{const a=camera(t-.008),b=camera(t+.008);return Math.hypot(b.x-a.x,b.y-a.y)*a.z/.016>620||abs(b.z-a.z)/.016>2.4||(t>T.pula&&t<T.chao+.05)||(t>T.bote-.05&&t<T.bote+.12)}
module.exports={fim,Z,comeco,T,veloz,camera}
