// Câmera de um plano contínuo e mergulho de um lugar para outro.
// CAM = [[início, duração, x, y, zoom], ...]: vai para o alvo em curva suave e depois só empurra devagar (nunca balança)
const {X,cl,mix,G}=require('./motor.js'),{max}=Math
const ss=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)}
const vista=(x,y,z,f)=>G(270,480,z,0,()=>{X.c.translate(-x,-y);f()}) // desenha f() vista pela câmera; para o fundo, use parte do movimento
// entra = {t, dur, x, y, z}: a partir de t, mergulha até o ponto x,y ocupar a tela (z ~50 num visor de 13 px)
function camera(CAM,t,entra,empurra=.03){let c=CAM[0].slice(2),q=0
 for(const[i,d,x,y,z]of CAM){if(t<i)break;const u=d?ss((t-i)/d):1;c=[mix(c[0],x,u),mix(c[1],y,u),mix(c[2],z,u)];q=t-i-d}
 c[2]*=1+empurra*max(0,q);if(!entra||t<=entra.t)return c
 const u=(t-entra.t)/entra.dur,z=c[2]*(entra.z/c[2])**(u*u),k=(1-ss(u/.8))*c[2]/z;return[entra.x+(c[0]-entra.x)*k,entra.y+(c[1]-entra.y)*k,z]}
// saida: sai de dentro de um ponto (gx,gy) até o enquadramento final fim=[x,y,z]. dt = segundos desde a saída
function saida(dt,dur,gx,gy,fim,z0=50,empurra=.05){const e=1-(1-cl(dt/dur))**3,z=z0*(fim[2]/z0)**e*(1+empurra*max(0,dt-dur)),k=e<1?(1-ss(1-e))*fim[2]/z:1;return[gx+(fim[0]-gx)*k,gy+(fim[1]-gy)*k,z]}
module.exports={ss,vista,camera,saida}
