// Cortes entre planos. Cada plano é uma função que pinta a TELA INTEIRA; o personagem só existe nos planos que o desenham.
// const pl=planos([{i:0,tipo:'ator',nome:'sofá',f:cenaSala},{i:12,tipo:'explica',nome:'estômago',f:dentro,entra:'mergulho',x:270,y:560}],p)
// i = palavra em que o plano começa (ou t = segundos). x,y = ponto da tela de onde sai o círculo ou para onde a câmera mergulha.
const {X,cl,ease,A,P,E,R,V,G}=require('./motor.js'),{PI,max}=Math
const TIPOS={ator:'personagem',explica:'explicação sem personagem',detalhe:'close de objeto ou bicho',lugar:'outro lugar ou outra pessoa'}
const DUR={corte:0,circulo:.32,mergulho:.24,chicote:.22}
function planos(lista,{at,FIM}){
 const L=lista.map(o=>({entra:'corte',x:270,y:480,...o,ini:Math.ceil(((o.t??at(o.i))-(o.i===0?0:.06))*60)/60-.006}));L[0].ini=0
 L.forEach((o,j)=>{if(!TIPOS[o.tipo])throw Error('tipo desconhecido: '+o.tipo);if(!(o.entra in DUR))throw Error('entrada desconhecida: '+o.entra);o.fim=L[j+1]?.ini??FIM;if(o.fim<=o.ini)throw Error('plano fora de ordem: '+o.nome)})
 const pinta=(o,t,le)=>{X.c.save();const z=1+(o.empurra??.018)*max(0,t-o.ini);X.c.translate(270,430);X.c.scale(z,z);X.c.translate(-270,-430);o.f(t,le,t-o.ini,cl((t-o.ini)/(o.fim-o.ini)));X.c.restore()} // f(t, le, segundos no plano, 0 a 1); empurra = aproximação lenta da câmera por segundo, no lugar de balançar o personagem
 const zoom=(x,y,z,f)=>{X.c.save();X.c.translate(x,y);X.c.scale(z,z);X.c.translate(-x,-y);f();X.c.restore()}
 function cena(t,le){let j=L.length-1;while(j&&t<L[j].ini)j--;const o=L[j],v=L[j+1],a=L[j-1],d=t-o.ini
  if(v?.entra==='mergulho'&&v.ini-t<DUR.mergulho){const u=1-(v.ini-t)/DUR.mergulho;return zoom(v.x,v.y,1+4*u**3,()=>pinta(o,t,le))} // acelera e corta no auge
  if(a&&o.entra==='mergulho'&&d<.34)return zoom(270,480,1+.45*(1-cl(d/.34))**3,()=>pinta(o,t,le))
  if(a&&o.entra==='circulo'&&d<DUR.circulo){const r=1150*ease(d/DUR.circulo);pinta(a,t,le);X.c.save();X.c.beginPath();X.c.arc(o.x,o.y,r,0,PI*2);X.c.clip();pinta(o,t,le);X.c.restore();return E(o.x,o.y,r,r,'#fff8dc',10)}
  if(a&&o.entra==='chicote'&&d<DUR.chicote){const u=ease(d/DUR.chicote)*540;G(-u,0,1,0,()=>pinta(a,t,le));return G(540-u,0,1,0,()=>{X.c.beginPath();X.c.rect(0,0,540,960);X.c.clip();pinta(o,t,le)})}
  pinta(o,t,le)}
 const rapido=t=>L.some(o=>o.entra==='chicote'&&t>=o.ini&&t<o.ini+DUR.chicote||o.entra==='mergulho'&&t>o.ini-.12&&t<o.ini+.08)
 function relatorio(){const s={};for(const o of L){const d=o.fim-o.ini;s[o.tipo]=(s[o.tipo]||0)+d;console.log(`${o.ini.toFixed(1).padStart(5)}s ${d.toFixed(1).padStart(4)}s ${o.tipo.padEnd(8)} ${o.entra.padEnd(9)} ${o.nome}${d>5?'   <- longo, divida':''}`)}
  for(const k in TIPOS)console.log(`${TIPOS[k].padEnd(28)} ${Math.round(100*(s[k]||0)/FIM)}%`)
  if((s.ator||0)/FIM>.6)console.log('AVISO: personagem em mais de 60% do tempo, troque planos por explicação ou detalhe');if(!s.explica)console.log('AVISO: nenhum plano de explicação')}
 return{cena,rapido,relatorio,lista:L}}
module.exports={planos}
