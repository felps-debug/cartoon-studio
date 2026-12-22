// Cotovelo em raio X. Braço ESQUERDO dele, palma para a frente, mão para cima (pendurado na barra).
// Origem = linha da articulação. y negativo = antebraço e mão; y positivo = úmero. x positivo = lado de DENTRO do cotovelo (ulna, mindinho).
// Com o braço para cima e a palma para a frente, esse lado aponta para FORA do corpo, e os polegares apontam um para o outro.
// Referências: ncbi.nlm.nih.gov/books/NBK526051 (tendão flexor comum, epicôndilo medial) e learning.medicine.wsu.edu/gross-anatomy/textbook/10-arm/elbow (ossos)
const m=require('./motor.js'),{X,cl,mix,G,A,P,E,R,L,V,rad,clip,cache,ik,make}=m,{sin,cos,PI,atan2,hypot,abs,max}=Math
const OS='#eef7fb',OS2='#bcd7e4',OC='#6fa5bd'
const osso=(d,sombra)=>{P(d,OS);clip(d,()=>sombra&&P(sombra,OS2));P(d,OC,3.5)}
const UM='M-21 470L-21 170C-22 120 -36 84 -54 52C-62 38 -58 22 -46 16C-46 -4 -10 -8 -5 4C0 12 4 8 8 -2C18 -8 38 -8 48 -2C52 8 52 16 56 20C70 14 84 22 80 38C76 56 50 74 36 100C24 126 21 150 21 190L21 470Z'
const UL='M4 -6C14 -16 42 -14 50 -4C54 -22 50 -44 46 -62C40 -110 42 -200 44 -276C46 -290 42 -300 34 -300C26 -300 22 -292 24 -278C24 -200 18 -110 12 -62C10 -42 2 -24 4 -6Z'
const RA='M-46 -12C-46 -8 -8 -8 -8 -12L-9 -28C-12 -34 -16 -38 -16 -48C-10 -56 -6 -66 -8 -78C-12 -88 -16 -100 -15 -130C-14 -200 -4 -250 8 -286C12 -302 4 -312 -14 -312C-34 -312 -48 -304 -44 -286C-36 -240 -40 -180 -38 -120C-37 -90 -36 -60 -37 -42C-38 -36 -45 -32 -46 -28Z'
function umero(){A(.35,()=>osso('M6 24C6 2 46 2 46 24L42 52C36 64 16 64 10 52Z')) // olécrano, atrás do úmero
 osso(UM,'M-60 480L-9 480L-9 170C-8 120 -26 70 -44 40L-70 20Z');P('M-6 44C2 58 26 60 36 46',OC,3);P('M-42 10C-34 2 -18 2 -10 10',OC,2.5)}
function maoOssos(barra){
 for(const[x,y,a,b]of[[-30,-326,13,10],[-8,-328,12,11],[13,-325,12,10],[32,-322,9,10],[-34,-346,11,10],[-14,-349,12,10],[8,-349,13,12],[28,-345,12,11]]){E(x,y,a,b,OS);E(x,y,a,b,OC,2.6)}
 L(-42,-354,-66,-384,OC,17);L(-42,-354,-66,-384,OS,12);L(-69,-392,-58,-414,OC,15);L(-69,-392,-58,-414,OS,10) // polegar
 for(let i=0;i<4;i++){const x=-29+i*21;L(x*.86,-364,x,-398,OC,15);L(x*.86,-364,x,-398,OS,10)}
 if(barra)barra()
 for(let i=0;i<4;i++){const x=-29+i*21;L(x,-436,x,-424,OC,15);L(x,-436,x,-424,OS,10);L(x,-412,x,-400,OC,13);L(x,-412,x,-400,OS,9)}}
// forca 0..1 músculo mais grosso | dor 0..1 tendão irritado | th = dobra do cotovelo (rad) | biceps = mostra o bíceps
function braco({forca=0,dor=0,th=0,biceps=1,barra,simples=0,t=0}={}){
 const [ox,oy]=[70*cos(th)+30*sin(th),-70*sin(th)+30*cos(th)],f=forca,ca=()=>G(0,0,1,th,()=>{osso(UL,'M0 0L18 -10L26 -120L30 -300L0 -300Z');osso(RA,'M-50 0L-30 -14L-28 -120L-28 -320L-60 -320Z');if(!simples)maoOssos(barra)})
 umero();ca()
 if(biceps){const w=46+22*f;A(.8,()=>{const d=`M-12 118C${-w} 160 ${-w} 300 -18 400L18 400C${w} 300 ${w} 160 12 118Z`;P(d,'#d9605a');clip(d,()=>{for(let i=-3;i<4;i++)P(`M${i*4} 110C${i*14} 180 ${i*14} 300 ${i*5} 410`,'#ff9d8f66',3.5)});P(d,'#ffb3a666',3)})
  const q=[-14*cos(th)+74*sin(th),-14*sin(th)-74*cos(th)];P(`M0 124C2 70 ${q[0]*.6+4} ${q[1]*.3} ${q[0]} ${q[1]}`,'#f6ead0',11)} // tendão do bíceps, preso no rádio
 G(0,0,1,th,()=>{const w=30*f // massa de músculos que fecha a mão: sai da ponta de dentro e vira tendões até os dedos
  const d=`M${ox-10} ${oy-46}C${ox-46} ${oy-90} 0 -130 6 -196C8 -220 12 -240 14 -256L38 -256C46 -226 ${74+w} -196 ${82+w} -130C${84+w} -90 ${ox+16} ${oy-60} ${ox+6} ${oy-44}Z`
  A(.9,()=>{P(d,'#d9605a');clip(d,()=>{for(let i=-3;i<5;i++)P(`M${ox-2} ${oy-40}C${28+i*13} -70 ${26+i*(12+w*.2)} -170 ${26+i*3} -262`,'#ff9d8f88',4)});P(d,'#ffb3a688',3)})
  for(let i=0;i<4;i++)P(`M${17+i*6} -254C${10+i*8} -290 ${-14+i*13} -320 ${(-29+i*21)*.8} ${simples?-330:-362}`,'#f6ead0',4.5)
  // tendão comum: do osso até a barriga do músculo
  const T=`M${ox-7} ${oy+6}C${ox-12} ${oy-18} ${ox-20} ${oy-44} ${ox-34} ${oy-72}L${ox-26} ${oy-104}L${ox-17} ${oy-78}L${ox-8} ${oy-124}L${ox+1} ${oy-80}L${ox+9} ${oy-108}L${ox+15} ${oy-64}C${ox+16} ${oy-40} ${ox+14} ${oy-14} ${ox+10} ${oy+4}Q${ox+2} ${oy+13} ${ox-7} ${oy+6}Z`
  const pul=.5+.5*sin(t*7);if(dor>.02)A(dor,()=>E(ox-2,oy-22,104+10*pul,104+10*pul,rad(ox-2,oy-22,104+10*pul,'#ff2f3fcc','#ff2f3f55','#ff2f3f00')))
  P(T,'#f6ead0');if(dor>.02)A(dor,()=>P(T,'#ff4a4a'));clip(T,()=>{for(let i=0;i<4;i++)P(`M${ox-5+i*4} ${oy+8}C${ox-8+i*5} ${oy-20} ${ox-16+i*9} ${oy-44} ${ox-25+i*12} ${oy-92}`,dor>.5?'#ffb0a0':'#cdb98c',2.4)});P(T,dor>.5?'#c4303a':'#c9b684',2)
  if(dor>.45)for(const[a,b,c]of[[-16,-34,-1],[14,-26,1],[13,-46,1]])A(cl((dor-.45)*3),()=>P(`M${ox+a} ${oy+b}q${c*9} -7 ${c*15} 3`,'#ffd9d0',3.5)) // fibras arrepiadas, sem rasgar
 })}
const fundo=cache(()=>{R(0,0,540,960,rad(270,430,640,'#1d5a78','#123c58','#0a2238'));for(let i=0;i<14;i++)L(i*42,0,i*42,960,'#7fe3ff0c',2);for(let i=0;i<24;i++)L(0,i*42,540,i*42,'#7fe3ff0c',2)})
// tela cheia: do punho na barra até o meio do braço
const PELE='M-88 640L-84 200C-86 130 -90 90 -92 50C-96 10 -100 -60 -92 -120C-84 -200 -62 -260 -58 -318C-66 -336 -92 -376 -88 -410C-82 -436 -52 -436 -48 -414L-44 -452C-20 -466 34 -466 54 -450C66 -430 62 -372 54 -318C66 -250 112 -200 120 -110C122 -50 116 0 104 40C96 80 94 130 96 200L100 640Z'
function telaCotovelo(t,o={}){X.c.drawImage(fundo,0,0,540,960)
 G(o.x??262,o.y??545,o.z??.9,0,()=>{P(PELE,'#2f86a6');clip(PELE,()=>P('M-120 660L-40 660L-50 100L-56 -330L-120 -440Z','#ffffff12'));P(PELE,'#8deaff',5)
  braco({...o,t,barra:()=>{R(-460,-428,920,24,'#8fa6b5',12);R(-460,-424,920,7,'#dbe9f1',4)}})})}
// raio X sobre o próprio personagem: chame logo depois de bigode(), na mesma transformação. v = retorno de bigode(); j = -1 esquerda da tela, 1 direita
function bracoNele(v,j,o={}){G(270,560,1,0,()=>{
 const hx=v.hx+(j<0?v.lx:v.rx),hy=v.hy+(j<0?v.ly:v.ry),sx=v.hx+j*72*cos(v.tl)+140*sin(v.tl),sy=v.hy-(140+v.st*150)*cos(v.tl)+j*72*sin(v.tl),d=hypot(hx-sx,hy-sy),l=max(mix(66,92,cl(d/170)),d/1.97)
 const a=ik(sx,sy,hx,hy,l,1),b=ik(sx,sy,hx,hy,l,-1),n=q=>q[0]*j+q[1]*.35,[ex,ey]=n(a)>n(b)?a:b
 L(sx,sy,ex,ey,'#8deaff',47);L(ex,ey,hx,hy,'#8deaff',41);L(sx,sy,ex,ey,'#1f6d8f',40);L(ex,ey,hx,hy,'#1f6d8f',34)
 const s=hypot(hx-ex,hy-ey)/372,r=atan2(sy-ey,sx-ex)-PI/2,fx=hx-ex,fy=hy-ey,lx=(fx*cos(r)+fy*sin(r))*j,ly=-fx*sin(r)+fy*cos(r)
 X.c.save();X.c.beginPath();for(const[p,q,u,w,g]of[[sx,sy,ex,ey,22],[ex,ey,hx,hy,24]]){const k=atan2(w-q,u-p);X.c.moveTo(p+g*cos(k+PI/2),q+g*sin(k+PI/2));X.c.arc(p,q,g,k+PI/2,k+PI*1.5);X.c.arc(u,w,g,k-PI/2,k+PI/2);X.c.closePath()}
 if(!o.vaza)X.c.clip()
 G(ex,ey,s*j,r,()=>braco({simples:1,biceps:0,...o,th:atan2(lx,-ly)}),s);X.c.restore()
 if(o.dor>.02){const px=ex+(70*j*cos(r)-20*sin(r))*s,py=ey+(70*j*sin(r)+20*cos(r))*s;A(o.dor*.75,()=>E(px,py,46,46,rad(px,py,46,'#ff2f3fdd','#ff2f3f00')))}
 })}
module.exports={braco,telaCotovelo,bracoNele}
