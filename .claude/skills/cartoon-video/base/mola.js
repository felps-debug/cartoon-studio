// Animação por molas. Cada canal tem frequência (rapidez), amortecimento (quique) e atraso (sobreposição) próprios.
const HZ=240,{PI,max,min,abs,floor}=Math
const CH={ // [inicial, freq Hz, amortecimento, atraso s]
 hx:[0,3.2,.5,0],hy:[0,3.7,.45,0],tl:[0,3,.42,.02],st:[0,5.5,.28,0],
 cx:[0,3.5,.5,.045],cy:[0,3.7,.4,.045],hr:[0,3.1,.38,.055],ht:[0,5,.6,-.02],hn:[0,5,.55,-.01],
 lx:[-88,4,.5,.03],ly:[-52,4,.46,.03],rx:[88,4.4,.46,.06],ry:[-52,4.4,.42,.06],
 o:[1,10,.5,-.03],px:[0,11,.7,-.05],py:[0,11,.7,-.05],sb:[0,7,.42,-.01],bt:[0,7,.5,0],sa:[0,6,.5,.02],
 inc:[0,4,.2,.02],ve:[0,2,.95,0],pa:[38,4.5,.6,0],gel:[0,3,.9,0],dor:[0,5,.7,0],pr:[0,5,.5,0],
 cz:[1.15,1.9,.72,0],cX:[270,1.8,.75,0],cY:[470,1.8,.75,0],
 qd:[0,1.15,.1,0],so:[0,3.2,.2,0],dy:[0,4.2,.3,.07],dt:[0,3.2,.5,.1],dn:[0,4,.5,.1]}
// CALMO: 0 = molas soltas (quica muito, tudo balança), 1 = passa do ponto uma vez e para. Reprovado em 0 no lagarto.
const CALMO=1,firme=z=>z+(Math.max(z,.72)-z)*CALMO
function estudio(DUR){
 const K={},cortes=[];for(const k in CH)K[k]=[]
 // pose(t,{canal:valor},{f,z,d,ant,snap,g}): f/z multiplicam; ant = recuo antes de ir; g = queda com gravidade
 const pose=(t,o,q={})=>{for(const k in o){if(!CH[k])throw Error('canal '+k);K[k].push({t:q.snap?t:t+CH[k][3]*(q.d??1),v:o[k],f:CH[k][1]*(q.f||1),z:firme(CH[k][2])*(q.z||1),ant:q.ant,snap:q.snap,g:q.g})}if(q.snap)cortes.push(t)}
 const chute=(t,k,v)=>K[k].push({t,imp:v})
 function roda(){const n=Math.ceil((DUR+.3)*HZ),S={},dt=1/HZ
  for(const k in CH){let L=K[k].sort((a,b)=>a.t-b.t),v=CH[k][0],ex=[];for(const q of L){if(q.imp!==undefined)continue;if(q.ant)ex.push({t:q.t-.16,v:v-q.ant*(q.v-v),f:CH[k][1]*.9,z:.85});v=q.v}
   L=[...L,...ex].sort((a,b)=>a.t-b.t);const a=S[k]=new Float64Array(n);let x=CH[k][0],u=0,al=x,f=CH[k][1],z=firme(CH[k][2]),g=0,i=0
   for(let s=0;s<n;s++){const t=s*dt;while(i<L.length&&L[i].t<=t){const q=L[i++];if(q.imp!==undefined){u+=q.imp;continue}al=q.v;f=q.f;z=q.z;g=q.g||0;if(q.snap){x=al;u=0}}
    if(g){u+=g*dt;x+=u*dt;if(x>=al){x=al;u*=-.22;g=0}}else{const w=2*PI*f;u+=(w*w*(al-x)-2*z*w*u)*dt;x+=u*dt}a[s]=x}}
  // massas penduradas: perseguem o corpo com atraso e quicam sozinhas
  const segue=(nome,f,z,fn)=>{z+=(.5-z)*CALMO;const a=S[nome]=new Float64Array(n);let x=fn(0),u=0,c=0;const ct=[...new Set(cortes)].sort((p,q)=>p-q);for(let s=0;s<n;s++){const al=fn(s);while(c<ct.length&&ct[c]<=s*dt){x=al;u=0;c++}const w=2*PI*f;u+=(w*w*(al-x)-2*z*w*u)*dt;x+=u*dt;a[s]=x-al}}
  const hy=s=>S.hy[s]+S.cy[s]-S.st[s]*170,hX=s=>S.hx[s]+S.cx[s]+S.tl[s]*230+S.ht[s]*16+S.hr[s]*60
  segue('by',3.1,.15,s=>S.hy[s]-S.st[s]*70);segue('bx',2.9,.15,s=>S.hx[s]+S.tl[s]*120)
  segue('gy',5,.16,hy);segue('gx',4.4,.16,hX);segue('ky',3.6,.12,hy);segue('kx',3.1,.12,hX);segue('oy',3.8,.14,s=>S.dy[s])
  return (k,t)=>{const p=max(0,min(n-1.001,t*HZ)),i=floor(p);return S[k][i]+(S[k][i+1]-S[k][i])*(p-i)}}
 return{pose,chute,roda}}
module.exports={estudio,CH}
