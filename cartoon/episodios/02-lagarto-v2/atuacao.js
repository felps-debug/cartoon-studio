// Atuação do Seu Bigode e do Caramelo. Índices = palavras da voz.
const {palco}=require('./palco.js'),{min}=Math
const p=palco({grupos:[0,2,4,7,9,10,12,15,18,20,23,25,27,29,31,33,35,37,39,42,44,47,48,50,53,55,58,61,62,64,66,67,69,71,72,74,75,77,79,81,83,85,88,90,92,94,96,98,100,102,104,105,107,110,112,114,116,118,120,122,123,125,127,129,130,132,134,135,136,138,140,141,143,145,147,150,152,155,156,157,159,161,164,166,168,171,172,174,175,177,179,181,184],ruim:/fome|venenoso|some|minutos/i})
const {at,pose,chute,cara,mao,hit,boca,olho,mE,mD}=p
const base={hx:0,hy:0,tl:0,st:0,cx:0,cy:0,hr:0,ht:0,hn:0,lx:-106,ly:-50,rx:106,ry:-50,o:1,px:0,py:0,sb:0,bt:0,sa:0,ve:0,inc:4,pa:40,pr:0,gel:0,dor:0,cz:1.08,cY:470,cX:270,dt:1,dn:0}
const em=(t,b,o={},e='n',q={})=>{pose(t,o,q);cara(t,b,e)},beat=(i,...r)=>em(at(i),...r)
const cut=(i,b,o={},e='n')=>{const t=Math.ceil((at(i)-.06)*60)/60-.0105;pose(t,{...base,...o},{snap:1});boca.push([t,b]);olho.push([t,e]);mE.push([t,'aberta']);mD.push([t,'aberta'])}
// estado inicial das listas (o primeiro plano com ele é na palavra 31)
cara(0,'sorriso');mao(0,'aberta')
// 31: relógio e barriga
cut(31,'sorriso',{cz:1.16,cY:440,inc:14,lx:-96,ly:-60})
beat(32,'assobio',{px:.8,py:-.4,ht:.5,hr:.07,sb:-6},'n',{f:1.4})
beat(33,'seria',{lx:-34,ly:-176,px:-.6,py:1,hn:.7,ht:-.25,hr:-.08,bt:.15,o:1},'n',{ant:.2,f:1.3});mao(at(33),'punho','aberta')
beat(34,'duvida',{sa:1,cy:8});pose(at(33)+.06,{cz:1.85,cY:405,cX:256},{f:1.7})
const tR=at(35)+.1
em(tR,'o',{inc:22,o:1.45,sb:-18,lx:-120,ly:-120,rx:124,ry:-120,py:1.1,hn:1,ht:0,hr:0,sa:0,bt:-.2,st:.05,cz:1.95,cY:535,cX:270},'n',{f:1.4})
for(let i=0;i<5;i++)chute(tR+i*.13,'inc',i%2?-420:460)
chute(tR+.12,'dy',-420);hit(tR,4);pose(tR+.1,{dt:1.2,dn:-.2})
beat(36,'triste',{lx:-44,ly:-34,rx:44,ry:-30,hy:22,tl:.05,hr:.11,bt:-.5,sb:2,st:-.04},'n',{f:1.2});pose(at(36)+.12,{cz:1.14,cY:462},{f:1.4});pose(at(36)+.34,{tl:-.04,hr:-.1,px:0,py:0,hn:0,dn:.4})
// 37: almoço e juramento
cut(37,'ofega',{hy:34,inc:30,cz:1.14,cY:440,lx:-70,ly:-30,rx:98,ry:-140,dt:-.9,dn:.6});mao(at(37),'aberta','punho')
beat(38,'riso',{st:-.06,hr:.1,lx:-40,ly:-40,rx:60,ry:-36,cy:10},'feliz');chute(at(38)+.15,'inc',380);chute(at(38)+.42,'inc',260);mao(at(38),'aberta')
em(at(38)+.5,'sorriso',{tl:-.06,hr:-.06},'feliz')
beat(39,'dente',{hy:-22,st:.07,lx:-120,ly:10,rx:112,ry:6,tl:.08,bt:.3,hr:0,cy:0},'n',{ant:.35,f:1.3});hit(at(39)+.1,4);chute(at(39)+.1,'dy',-260)
beat(40,'seria',{hy:-4,st:0,rx:60,ry:-6,lx:-128,ly:-60,tl:-.05,ht:-.6,px:-.4})
beat(42,'assobio',{rx:142,ry:-170,hr:.1,ht:.4,px:0,o:.65,sb:2})
for(let k=0;k<5;k++)pose(at(44)+k*.17,{ht:k%2?.95:-.95,hr:k%2?.08:-.08,rx:k%2?132:78,ry:-150},{f:1.5,d:.4})
cara(at(44),'torta','feliz')
beat(47,'dente',{ht:0,hr:0,px:0,o:1.1,bt:.3,sb:4,cz:1.26,cY:415},'n',{d:2})
beat(48,'seria',{lx:14,ly:-104,rx:128,ry:-318,st:.05,hn:-.5,bt:-.2,sb:-12,hr:-.05},'feliz',{f:1.2,ant:.2});mao(at(48),'aberta');hit(at(48)+.12,5);pose(at(48)+.2,{dt:0,dn:-.4})
beat(49,'sorriso',{cy:-4,hr:.06},'feliz')
// 50: de dentro da geladeira
cut(50,'seria',{cz:1.42,cY:360,o:1.35,sb:-12,rx:150,ry:-150,lx:-80,ly:-40,inc:16,dt:.6,hn:.1});mD.push([at(50),'punho'])
beat(52,'o',{px:-.9,ht:-.6,o:1.1,sb:-4,hr:-.05,cz:1.5})
beat(54,'seria',{px:.9,ht:.6,hr:.05});pose(at(54)+.25,{dt:1.2})
beat(57,'duvida',{px:0,py:1,hn:.9,ht:0,sa:1,hr:-.07,cz:1.58});pose(at(57)+.3,{dt:0,dn:1})
beat(60,'assobio',{py:-1,hn:-.8,sa:0,sb:-12,lx:-30,ly:-198,hr:.08});mao(at(60),'pinca',0);pose(at(60)+.3,{dn:-1})
beat(62,'torta',{py:.1,hn:0,o:.62,sb:3,lx:-84,ly:-42,tl:.03,hr:.02,cz:1.7,cY:345});mao(at(62),'aberta',0);pose(at(62)+.3,{dn:0,dt:0})
pose(at(63)+.12,{px:-.5});pose(at(63)+.4,{px:.5})
// 125: garfo no ar
cut(125,'o',{hy:34,cz:1.14,cY:440,rx:82,ry:-158,lx:-96,ly:-12,inc:12,dt:-.8,dn:.5});mao(at(125),'punho')
beat(127,'dente',{cy:8,hr:.06,rx:104,ry:-40},'feliz',{f:1.3});beat(128,'torta',{cy:-2,hr:-.05,rx:98,ry:-110});pose(at(128)+.2,{cy:8});pose(at(128)+.4,{cy:0})
beat(129,'seria',{rx:104,ry:-176,o:1.25,sb:-8,px:.9,py:0,ht:.55,hr:.06,cz:1.22},'n',{f:1.3});pose(at(129)+.2,{dt:-1.1,dn:-.6})
beat(131,'duvida',{sa:1,o:.75,bt:.1,hr:.13,ht:.75,cz:1.34,cX:284,cY:400,tl:.05})
beat(133,'o',{px:-.1,py:1,hn:1,ht:0,sa:0,sb:-14,o:1.3,hr:-.04,tl:.02})
beat(134,'torta',{px:0,py:0,hn:0,o:.8,sa:1,sb:0,hr:-.12,tl:-.05,cz:1.46,cX:270,cY:380},'n',{f:1.2});chute(at(134)+.1,'dy',-160);pose(at(134)+.25,{dt:-.3,dn:-.3})
// 143: churrasco aberto
cut(143,'riso',{cz:.8,cY:372,rx:128,ry:-190,lx:-120,ly:-80,dt:1});mao(at(143),'aberta','punho')
beat(144,'sorriso',{ht:-.7,px:-.9,hr:-.06,sb:-6})
beat(145,'o',{ht:.7,px:.9,hr:.06,sb:-12,o:1.3,ry:-230,st:.04})
em(at(146)+.25,'duvida',{ht:0,px:0,sa:1,o:.8,hr:-.08,st:0})
// 147: mais perto, cochicho dos dois lados
cut(147,'seria',{cz:1.2,cY:430,rx:124,ry:-214,lx:-104,ly:-70,o:1.2,ht:-.7,px:-1,sb:-8,hr:-.06});mao(at(147),'aberta','punho')
beat(149,'o',{hr:.05,tl:-.04,sb:-14});beat(151,'duvida',{ht:.8,px:1,hr:.08,tl:.04,sa:1,sb:-4},'n',{f:1.3})
beat(153,'seria',{ht:-.6,px:-.9,sa:0,hr:-.07,tl:0},'n',{f:1.4});beat(155,'torta',{ht:0,px:0,o:.6,sb:3,hr:0,cz:1.28,cY:420})
const tC=at(158)-.02
em(tC,'dente',{o:1.5,sb:-20,st:.07,lx:-128,ly:-190,hy:-16,cz:1.12,cY:440,hn:-.1},'n',{f:1.4});hit(tC,7);pose(tC+.2,{hy:0,st:0});cara(tC+.3,'o')
// 159: geladeira de novo, agora ele pensa
cut(159,'torta',{cz:1.5,cY:352,o:.62,sb:3,rx:150,ry:-150,lx:-84,ly:-40,inc:16,dt:0,dn:0,px:0});mD.push([at(159),'punho'])
beat(161,'seria',{px:-.8,ht:-.4,o:.9});beat(162,'duvida',{px:.8,ht:.5,hr:.06,sa:.6});pose(at(162)+.25,{dt:1.1})
beat(164,'triste',{px:0,ht:0,sa:0,bt:-.45,hr:.1,cy:8,cz:1.56});beat(166,'ofega',{o:.7,py:1,hn:.8,cy:12,hr:-.08});pose(at(166)+.25,{dt:0,dn:1})
beat(168,'seria',{lx:-26,ly:-182,py:0,hn:0,cy:0,bt:0,hr:-.1,o:.8});mao(at(168),'pinca',0);pose(at(169),{lx:-38});pose(at(170),{lx:-20});pose(at(170)+.25,{lx:-38})
beat(172,'assobio',{px:.7,py:-1,hn:-.8,ht:.35,hr:.12,o:1.1,sb:-10,cz:1.64,cY:338,lx:-24,ly:-176});pose(at(172)+.3,{dn:-1,dt:.8})
beat(173,'sorriso',{o:1.35,sb:-18,hr:-.05,py:-1.1,ht:0,px:.2},'n',{f:1.3})
module.exports={p,tR,tC,atores:{boca,olho,mE,mD}}
