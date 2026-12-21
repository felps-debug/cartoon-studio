// Mão segurando objeto. O objeto é desenhado DENTRO da mão, então gira e anda junto, com palma atrás e dedos na frente.
// segura(x,y,ang,meia,lado,desenha): x,y = canal da mão na tela; ang = giro; meia = metade da largura do objeto; lado = de onde vem o braço (1 direita, -1 esquerda)
// desenha() usa 0,0 como ponto da pegada. Chame ANTES da mesa se a mão sobe de trás dela.
const {G,E,P,L}=require('./motor.js'),B='#e8a878',S='#c47f56'
function segura(x,y,ang,meia,lado,desenha){G(x,y,1,ang,()=>{
 G(0,0,lado,0,()=>E(meia*.75,2,21,25,S),1)
 desenha()
 G(0,0,lado,0,()=>{const w=meia+5,k=w+11 // dorso à direita, dedos dobrados sobre o objeto
  P(`M${k} -18Q${k+5} 4 ${k-3} 22Q${k-12} 29 ${w-14} 27L${-w+9} 26Q${-w-3} 25 ${-w-2} 14Q${-w-6} 9 ${-w-2} 3Q${-w-6} -2 ${-w-1} -9Q${-w-3} -22 ${-w+10} -22L${w-10} -23Q${k-4} -27 ${k} -18Z`,B)
  for(const v of[-9,3,14])P(`M${-w+1} ${v}Q${-w*.3} ${v+2} ${w*.35} ${v}`,S,2.6)
  P(`M${k-6} -16Q${w-12} -33 ${-w*.15} -27`,B,13);P(`M${w-6} -17Q${w*.3} -23 ${-w*.15} -20`,S,2.4)},1)})}
module.exports={segura}
