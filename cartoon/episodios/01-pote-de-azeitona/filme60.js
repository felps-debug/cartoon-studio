const m=require('./motor'),{palco,molaT}=require('./palco60'),{bigode,caramelo}=require('./bigode'),{sala,sofa,mundo}=require('./cenario')
const {X,cl,ease,out,mix,G,A,P,E,R,L,V,txt,brilho,estouro}=m,{sin,cos,PI,abs,min,max}=Math
const p=palco({grupos:[0,3,5,7,9,12,14,17,19,22,25,27,30,32,35,37,39,41,44,47,49,51,53,55,58,60,62,64,67,69,72,75,78,80,82,84,86,88,90,93,95,97,99,101,103,105,107,109,111,114,116,118,120,123,125,127,130,133,135,137,140,143,145,147,150,153,156,158,160,163,165,168,170,172,175,177,179,181,184,186,188,191,194,197,200,203,205,208,210,212,215,217,219,222,224,227,229,232],ruim:/não|humilhante|parar|nada/i})
const {at,FIM,pose,chute,cara,mao,hit,tremor,boca,olho,mE,mD}=p
const base={hx:0,hy:0,tl:0,st:0,cx:0,cy:0,hr:0,ht:0,hn:0,lx:-106,ly:-50,rx:106,ry:-50,o:1,px:0,py:0,sb:0,bt:0,sa:0,ve:0,pa:40,pr:0,cz:1.08,cY:470,cX:270,dt:1,dn:0}
const beat=(i,b,o={},eye='n',q={})=>{pose(at(i),o,q);cara(at(i),b,eye)}
const cut=(i,b,o={})=>{beat(i,b,{...base,...o},'n',{snap:1});mao(at(i),'aberta')}
const bump=(i,k)=>{hit(at(i),k);chute(at(i)+.08,'dy',-55*k)}
const marks={bites:[],steps:[]}
cut(0,'duvida',{inc:32,sa:1,cz:1.33,cY:391})
beat(2,'o',{hr:-.14,ly:-163,ry:-118,sb:-12,o:1.23})
beat(5,'torta',{py:1,hn:1,tl:.09,hr:.1,lx:-60,rx:62,ly:-31,ry:-31,cz:1.12,cY:460})
chute(at(6),'inc',360)
beat(8,'duvida',{px:1,ht:1,py:0,hn:0,tl:0,ry:-90})
beat(10,'riso',{ry:-226,rx:146,ly:-72,hr:-.1,sa:0,cz:1.26,cY:408},'n',{ant:.15})
mao(at(10),'aberta','punho')
beat(13,'sorriso',{inc:5,st:.08,ht:0,px:0,hy:-22},'feliz')
beat(15,'assobio',{st:0,hy:4,lx:-145,ly:-160,ry:-154,o:.67,cz:1.05,cY:470})
mao(at(15),'aberta')
beat(18,'sorriso',{hy:64,hr:.16,ly:-73,ry:-70,st:-.08},'feliz')
chute(at(18),'so',490);bump(18,6)
beat(19,'o',{hr:0,hy:74,st:-.11,o:1.25,py:-1})
beat(20,'riso',{hy:-21,st:.04,ly:-301,ry:-316,py:0,pa:53},'n',{f:1.25})
beat(22,'sorriso',{hy:0,st:0,ly:-177,ry:-175,hr:-.12})
beat(24,'riso',{ly:-249,ry:-283,tl:.06,cz:1.14},'feliz');bump(24,4)
beat(25,'o',{py:1,hn:1,tl:0,hr:0,ly:-108,ry:-110})
beat(26,'sorriso',{hy:62,st:-.06,cz:1.26,cY:472})
chute(at(26),'so',500);bump(26,5)
beat(28,'assobio',{st:0,ht:-.6,px:-1,cy:14,sb:-6})
beat(31,'riso',{ht:0,px:0,cy:-6,o:1.4,sb:-14,rx:97,ry:-118})
mao(at(31),'aberta','punho')
for(let j=0;j<3;j++){let d=(at(36)-at(32))/3,t=at(32)+j*d
 marks.bites.push(t+d*.48);pose(t,{rx:74,ry:-61,hr:.07,cy:10,hn:1},{f:1.9,d:0});cara(t,'o')
 pose(t+d*.44,{rx:60,ry:-144,cy:-6,hr:-.05,hn:0},{f:1.9,d:0});cara(t+d*.55,'dente','feliz')}
beat(36,'o',{inc:18,cy:-12,ry:-99,rx:131,py:0,hr:0,ly:-54,lx:-34})
beat(38,'sorriso',{o:.7,hy:60,hr:.13,ry:-156,rx:157},'feliz')
cut(39,'duvida',{inc:-8,py:1,hn:1,cz:1.29,cY:423})
beat(40,'o',{sa:1,tl:-.05,ly:-3,ry:-3,cz:1.34,cY:435})
beat(42,'grito',{sb:-17,o:1.4,ly:48,ry:47,lx:-81,rx:81,hy:32,st:-.07,cz:1.1,cY:460})
beat(43,'dente',{ly:-25,ry:-24,hy:0,st:0,ve:.5},'zig',{f:1.5});bump(43,5)
cut(44,'sorriso',{inc:-9,ht:-1,px:-1,hr:-.12})
beat(46,'riso',{ly:-160,ry:-88,st:.04})
beat(48,'o',{px:1,ht:1,sa:1,ly:-60,ry:-138})
beat(50,'duvida',{ht:-.8,px:-1,hr:.15,hy:15})
beat(53,'sorriso',{ht:0,px:0,ry:-106,rx:22,ly:-108,ve:.28})
beat(55,'assobio',{hn:-.6,py:-1,ly:-154,lx:-135,rx:138,ry:-156,hr:-.09})
cut(58,'duvida',{hn:1,py:1,pa:54})
beat(61,'o',{ly:-16,ry:-13,hy:23,tl:.07,o:1.3,cz:1.17,cY:505})
beat(63,'riso',{inc:-21,st:.04,hy:0,tl:0,sb:-14})
beat(65,'sorriso',{hn:-.5,py:0,ly:-80,ry:-80,cz:1.15,cY:440})
beat(68,'riso',{ly:-228,ry:-236,lx:-142,rx:142,hr:.12,o:.65},'feliz')
mao(at(68),'punho')
beat(69,'torta',{hr:0,o:1.2,sa:1,ht:1,px:1,st:0})
for(let [i,j,n] of [[72,83,4],[203,211,6]]){
let win=i===203
cut(i,win?'sorriso':'seria',{rx:141,lx:-141,ry:-37,ly:-43,hy:22,ht:.4})
mao(at(i),'punho')
for(let k=0;k<n;k++){let h=(at(j)-at(i))/n,t=at(i)+k*h,r=k%2?1:-1
 marks.steps.push(t+h*.62);pose(t,{pr:r*1.8,hx:r*13,hy:win?-20:3+k*5,tl:r*.066,hr:-r*.12,ly:win?-99-r*21:-58+r*13,ry:win?-99+r*21:-58-r*13,bt:.26,ve:win?0:k*.25},{f:1.32})
 pose(t+h*.55,{pr:0,hy:win?5:18+k*7,st:win?.02:-.04},{f:1.4});cara(t,win?k%2?'riso':'sorriso':['sorriso','o','dente','ofega'][k])}}
beat(83,'grito',{hy:68,st:-.11,ly:12,ry:10,tl:0,ve:1,hr:0,sb:-14},'zig');bump(83,8)
beat(85,'ofega',{o:.64,py:-1,hn:-.6,st:-.03,bt:-.4,cy:-8})
beat(87,'dente',{hy:53,st:-.06,cy:11,hr:.13,cz:1.23,cY:483})
beat(89,'ofega',{hy:71,cy:21,st:-.11,hn:1,py:1,hr:-.14})
beat(211,'riso',{hy:-15,ly:-158,ry:-165,bt:0,tl:0,hr:0},'feliz');bump(211,4)
for(const [i,w,h,j]of [[90,94,98,106],[212,214,218,223]]){
let win=i>200
cut(i,win?'sorriso':'ofega',{hy:win?0:34,hr:-.15,ve:win?0:.6,o:win?1:.6})
beat(w,'o',{ht:1,px:1,tl:-.07,hx:-34,hy:0,o:1.26,sa:1,hr:0,ve:0,ry:-114})
beat(w+2,win?'sorriso':'duvida',{hn:.7,py:1,rx:142,ry:-100,ly:-83,lx:38,st:.03})
beat(h,win?'seria':'sorriso',{ly:-65,lx:19,ry:-140,rx:74,ht:.55,tl:-.03,sa:0,bt:.24})
mao(at(h),'punho')
beat(h+2,'dente',{hr:-.15,tl:-.12,hy:22,bt:.54,ve:win?.26:.74,ry:-134,rx:51,cz:1.14,cY:440},'zig')
if(!win){
beat(102,'grito',{tl:.06,hy:0,st:.05,ve:1,rx:84,hr:.12},'zig')
beat(104,'dente',{hy:31,st:-.08,rx:40,tl:-.12,hr:-.17},'zig')
beat(106,'triste',{ly:-33,ry:-108,hy:42,cy:15,tl:0,hr:.1,bt:-.4,o:.6})
beat(108,'o',{ry:-80,rx:137,lx:41,ly:-32,ht:1,ve:0,o:1.2,cz:1.05,cY:470})
mao(at(108),'aberta')
beat(111,'duvida',{hy:5,cy:0,st:0,ry:-51,lx:-94,ly:-63,hr:-.09,sa:1,py:0})
beat(113,'grito',{hy:1,ry:-46,rx:85,ly:-158,o:1.4,bt:0,sb:-18,py:-1,hn:-.6});bump(113,7)
}else{
beat(222,'dente',{hy:34,ry:-134,rx:61,tl:.06},'zig')
beat(223,'riso',{hy:-12,st:.05,ry:-267,rx:132,ly:-68,ve:0,py:-1,hn:-.6,bt:0,tl:0,hr:0},'feliz');bump(223,7)
beat(224,'o',{hy:0,st:0,px:1,ht:1,py:0,ry:-94,hn:0,sa:1})
beat(226,'assobio',{rx:26,ry:-191,ht:.16,px:0,o:.68,hr:-.15,cz:1.26,cY:403});mao(at(226),'punho','pinca')
beat(228,'torta',{ht:.75,px:1,ry:-54,rx:95})
beat(230,'sorriso',{ht:0,py:1,px:0,hr:.14,ve:.36})
beat(232,'assobio',{px:-1,py:-1,hr:-.06,sb:-8})
}}
cut(114,'duvida',{py:1,hn:1,ly:-33,lx:-41,ry:-40,rx:51,sa:1})
beat(116,'seria',{hr:-.12,ht:-.6,px:-1})
beat(119,'o',{ly:-78,lx:-112,rx:115,ry:-79,ht:0,px:0,inc:7})
beat(122,'triste',{inc:-24,py:-1,hn:-1,ly:-146,ry:-155,bt:-.37})
beat(123,'o',{hy:56,st:-.06,ly:-76,ry:-70,ht:-.84,px:-1,hr:0})
for(let i=0;i<4;i++)pose(at(125)+i*.18,{ht:-.9+.6*i,px:-1+i*.65,hr:(i-2)*.064,sb:-5*i})
beat(129,'triste',{ly:-175,ry:-170,bt:-.2})
beat(131,'duvida',{sa:1,o:.7,ly:-58,hr:-.13})
beat(133,'o',{o:1.3,ry:-280,rx:141,bt:0,hr:.14})
beat(136,'seria',{ly:-117,ry:-116,sa:0,py:0,hn:0})
beat(139,'dente',{rx:141,ry:-220,bt:.39,hy:35,tl:-.08})
beat(141,'triste',{ry:-17,bt:-.4,py:1,hn:1,hy:61,tl:0})
cut(143,'duvida',{py:1,hn:1,ly:-63,ry:-90})
beat(145,'o',{rx:29,ry:-187,hr:.11});mao(at(145),'aberta','pinca')
beat(146,'torta',{o:.68,ry:-124,hr:-.08})
beat(148,'assobio',{hy:61,st:-.05,lx:-151,rx:146,ly:-103,ry:-110,py:0,hn:0})
beat(150,'duvida',{ht:1,px:1,ry:-177,sa:1})
beat(152,'sorriso',{ry:-38,ly:-41,hr:.17},'feliz')
beat(155,'o',{px:-1,ht:-1,ly:-211,hr:-.1,o:1.2})
beat(158,'triste',{ly:-92,bt:-.45,sa:0,py:1,hr:.08})
cut(160,'seria',{hy:58,bt:.3})
beat(162,'sorriso',{hy:0,ly:-110,ry:-100})
beat(164,'o',{px:1,ht:.8,hr:.09})
beat(166,'sorriso',{ry:-225,rx:143,hr:-.08});mao(at(166),'aberta','punho')
beat(168,'seria',{ry:-52,ht:0,px:0,ly:-50})
beat(170,'riso',{ly:-202,ry:-209,lx:-140,rx:145,bt:0})
mao(at(170),'aberta')
beat(172,'o',{ly:-58,ry:-59,py:1,hn:1})
beat(174,'sorriso',{px:-1,ht:-.5,hr:-.11})
beat(177,'riso',{px:1,ht:.55,hr:.1})
beat(178,'dente',{ht:0,px:0,hr:0,cy:14},'feliz')
cut(179,'duvida',{px:1,py:1,hn:1,ht:1})
beat(182,'seria',{hy:78,tl:.13,ry:70,rx:135,ly:-133,bt:.31})
mao(at(182),'aberta','punho')
beat(183,'dente',{hy:55,ry:43,ve:.45,tl:-.04},'zig')
beat(185,'o',{hy:78,ry:65,tl:.08,bt:-.3})
beat(187,'triste',{ht:0,px:0,py:0,hr:-.14,ve:.8,ly:-57})
beat(189,'dente',{hy:33,tl:-.12,ry:-15,bt:.52,ve:1,hr:.14},'zig')
beat(190,'grito',{hy:0,ry:-85,ly:-182,st:.05},'zig');bump(190,5)
beat(193,'ofega',{ht:1,px:1,py:1,hr:0,st:0,ry:-100,ly:-43,cz:1.25,cX:305,cY:393})
beat(195,'torta',{o:.7,sa:1,bt:-.25,tl:0,ve:.5,ry:-75})
beat(197,'seria',{bt:.24,o:1,sa:0,ry:-24,cz:1.07,cX:270,cY:470})
beat(198,'dente',{ry:-154,hy:16})
beat(199,'sorriso',{ry:-47,ve:0,hy:0})
beat(201,'riso',{ry:-222,ht:0,py:0,px:0,hn:0,bt:0},'feliz')
pose(FIM-.52,{...base,sa:1,cz:1.33,cY:391});cara(FIM-.52,'duvida')


const ink='#242038',white='#fff9e9',gold='#ffcf39'
function pen(x,y,t){G(x,y,1,.32+.08*sin(t*7),()=>{R(-14,-99,28,128,ink,9);R(-11,-96,22,119,'#55cecf',6);R(-11,-53,22,41,white);R(-7,-44,14,23,'#3697b9',3);R(-13,-95,26,34,'#42529d',5);L(-6,-90,-6,-70,'#989def',3);R(-8,26,16,9,'#5350ab',3);brilho(12,-96,.8+.38*sin(t*9))})}
function plate(x,y,t,mode){G(x,y,1,0,()=>{E(0,10,124,34,'#3a1f3544');E(0,3,121,31,'#7395be');E(0,-4,121,31,white);E(0,-5,102,22,'#c4dcee')
if(!mode){E(0,-10,98,24,'#48262a');for(let i=0;i<52;i++){let a=i*2.4,r=Math.sqrt(i/52);E(87*r*cos(a),-20+19*r*sin(a),10,6,i%5?'#281b28':'#974638')}
for(let i=0;i<5;i++){E(i*30-64,-26+8*sin(i*4),14,9,'#be4932');E(i*30-64,-29+8*sin(i*4),10,5,'#fe9262')}
for(let i=0;i<3;i++){let u=(t+i/3)%1;A(1-u,()=>G(-55+i*50,-37-u*55,1,0,()=>P('M0 0Q15 -9 0 -18T0 -37',white,5)))}}})}
function bag(x,y,j,t){G(x,y,j,.13*sin(t*10+j),()=>{
P('M-37 55Q-10 -54 33 55',white,7)
G(23,52,1,.3,()=>{R(-12,-59,25,75,'#c67136',12);for(let k=0;k<3;k++)L(-8,-47+15*k,1,-42+15*k,'#ffda86',5)})
for(let k=0;k<4;k++)E(-29+k*10,37-12*sin(k),12,22,k%2?'#409850':'#95c54b')
P('M-49 38Q0 52 49 38L44 124Q0 135 -44 124Z',j>0?'#f3ac37':'#38bcb5')
P('M-49 38L-30 46L-24 127L-44 124Z','#43253633');E(0,86,22,22,white);P('M0 97Q-26 77 -5 77L0 81Q21 66 13 86Z','#ed5554')})}
function jar(x,y,s,r,d,tilt=0){G(x,y,s,r,()=>{
R(-36,-42,72,93,'#204247',14);R(-32,-40,64,87,'#c7f3de',12);R(-30,-28,60,72,'#aec256',10)
for(let k=0;k<9;k++){let a=k%3*18-18,b=Math.floor(k/3)*22-15;E(a,b,10,12,'#537725');E(a+2,b-2,8,9,'#799626');E(a+4,b-6,4,4,'#ec5b34')}
R(-28,-26,6,53,'#fffffaaa',3);R(-31,-47,62,9,white,4)
G(tilt===.001?d*.54:-d*.85,-47-d,1,tilt+d*.009,()=>{R(-38,-11,76,20,ink,6);R(-35,-9,70,14,'#e74639',4);L(-27,-5,23,-5,'#ff9c55',3);for(let k=-3;k<4;k++)L(k*9,0,k*9,4,'#b42b3f',2)})})}
function props(t,v,x,y,a,b,on,u){
if(on(44,58)){
for(let j of [-1,1]){let i=j<0?46:48
if(t>at(i)){let k=u(i),z=270+j*(354-145*k)
m.pessoa({x:z,y:590,flip:j>0,pal:j<0?{...m.AMIGO,faixa:null}:{...m.HEROI,faixa:null},s:.62,face:'fala',pes:m.pesEmPe,maos:[[65,-143,'aberta'],[78,-66]],lean:.08})
txt('?',z,311+8*sin(t*8+j),58,gold,8)}}
G(103,637,1,-.22,()=>{L(0,0,0,-180,ink,6);for(let i=0;i<5;i++){R(-18,-162+i*28,36,26,i%2?'#944336':'#ce603e',6);L(-13,-156+i*28,9,-150+i*28,'#692c32',4)}})}
if(on(58,69)){G(270,651,1,0,()=>{R(-66,-34,132,68,ink,21);R(-61,-30,122,56,white,17)
for(let i=-4;i<=4;i++)L(41*sin(i*.34),16-38*cos(i*.34),46*sin(i*.34),16-43*cos(i*.34),ink,3)
let r=1.15-2.18*u(62,.64);L(0,16,42*sin(r),16-42*cos(r),'#ef4140',6);E(0,16,7,7,ink)})}
if(on(72,90)||on(203,212)){bag(a,b,1,t);bag(x+v.lx,y+v.ly,-1,t)}
if(on(93,114)||on(213,229)){
let win=on(213,229),i=win?214:94,z=599-145*u(i-1,.4)+157*(win?u(222,.41):0),pop=win?223:113
let k=u(win?217:97,.38)*(win?1:1-u(108,.43)),xx=mix(z-81,x+53,k),yy=mix(490,y+v.ly-23,k),d=t-at(pop)
if(win&&t>=at(224)){xx=x+34;yy=y-74;d+=u(224)*3}
let tilt=win&&t<at(219)?-.115:win?.001:0
jar(xx,yy,1,(!win&&on(100,106))?.1*sin(t*49):.025*sin(t*5),win&&t>=at(224)?160+500*u(224):d<0?0:win?126*out(d/.25)+29*sin(cl(d/.55)*PI):35*out(d/.18),tilt)
estouro(xx,yy-54,d/.38,60,9)
if(k>.7&&(!win||t<at(223)))for(let n=0;n<3;n++)L(xx+34,yy-48+n*7,xx+17,yy-48+n*7,"#e8a878",6);if(k>.7)for(let n=0;n<3;n++)L(xx-37,yy-7+n*9,xx-21+n*2,yy-7+n*9,'#e8a878',8)
}
if(on(119,123))for(let j of [-1,1]){let q=u(120,.85);A(1-q,()=>E(x+j*(82+91*q),y-41-221*q,29,22,gold))}
if(on(123,143)){
for(let j=0;j<4;j++){let d=t-at(125)-j*.18;if(d<0)continue
let special=j===3&&t>=at(133),k=u(133)
G(110+j*106-(special?0*k:0),136+(special?10*k:0),molaT(d,3.1,.55)*(special?1.09:1),.045*sin(t*6+j),()=>{
E(0,-31,18,18,ink,9);R(-41,-24,82,65,ink,14);R(-38,-22,76,59,special?'#4bdad1':gold,12);txt('1 kg',0,7,25,ink)})}
if(t>=at(133)){txt('≈ 1 kg de massa magra',270,66,30,white,8);if(t>=at(139))txt('inclui músculo',270,221,21,'#84ffdb',7)}}
if(on(143,148)){plate(270,537,t,1);E(272,529,10,6,'#b34929')}
if(on(154,160))G(133,473,molaT(t-at(154),3,.6),0,()=>{L(48,48,99,99,ink,21);E(0,0,82,82,ink);E(0,0,75,75,'#382744')
for(let j=-3;j<=3;j++)A(j%2?1:1-u(157,.54),()=>{let h=j*14;L(-51,h+10,52,h-10,'#ed5258',13);L(-49,h+7,48,h-12,'#ff9991',3)})})
if(on(166,168))pen(a,b,t)
if(on(172,179)){plate(270,522,t,1)
if(on(174,179))G(224,499,molaT(t-at(174),3,.45),0,()=>{E(0,0,49,24,white);E(2,-6,21,16,'#ffad15');E(-3,-11,7,4,gold)})
if(on(177,179))G(311,489,molaT(t-at(177),3,.5),-.55,()=>{L(0,0,64,0,white,14);E(64,5,9,9,white);E(64,-6,9,9,white);E(0,0,41,26,'#9f3f26');E(0,-5,39,22,'#df702a');E(-8,-12,18,5,'#ffa14b')})}
if(on(179,203)){let k=u(182,.24)
G(mix(405,a,k),mix(704,b,k),1,.06*sin(t*32),()=>{L(-63,0,63,0,ink,15)
for(let j of [-1,1]){R(j*44-17,-37,34,74,ink,8);R(j*44-12,-32,24,64,'#555481',5);L(j*44-6,-25,j*44+6,-25,'#9494bd',5)}
txt('2 kg',0,0,21,white,5)})}
if(on(79,90)||on(100,107)||on(185,197))for(let j=0;j<6;j++){let k=(t*1.6+j*.34)%1,r=j%2?1:-1;A(1-k,()=>G(x+r*(94+47*k),y-284+95*k*k-j*7,1,-r*.6,()=>P('M0 -14Q12 6 0 10Q-12 6 0 -14','#bcf6ff')))}
if(on(65,69)||on(210,212))for(let j=0;j<5;j++)brilho(270+146*cos(j*1.25+t),302+140*sin(j*1.25+t),.83+.42*cos(9*t+j))
}
function stairs(t){
let d=marks.steps.reduce((a,h)=>a+ease((t-h+.21)/.23),0)
R(-60,-60,660,1100,V(0,960,'#648db9','#e1eafa'))
for(let j=-5;j<10;j++){let y=432+((d%1)+j)*78,w=132+(y-432)*.32
R(270-w,y,w*2,81,'#687692');R(270-w,y,w*2,39,'#b9c8da');L(270-w,y+39,270+w,y+39,'#f7eadc',6)
for(let k of [-1,1])L(270+k*w,y,270+k*w,y-141,'#40537b',7)}
for(let k of [-1,1]){L(270+k*33,-18,270+k*351,967,'#472d49',19);L(270+k*33,-23,270+k*351,962,'#ce7551',12)}}


function cena(t,le){
const on=(i,j)=>t>=at(i)&&t<at(j),u=(i,d=.3)=>ease((t-at(i))/d),[sx,sy]=tremor(t)
G(270+sx,480+sy,1.025,0,()=>{X.c.translate(-270,-480);const esc=on(72,90)||on(203,212);if(esc)stairs(t);else sala(le,t,t<at(58)?'dia':'tarde')
mundo(le,t,()=>{
if(on(148,162))sofa(le,t);if(on(15,39))G(0,460*(1-u(15)),1,0,()=>sofa(le,t))
if(!esc&&!on(25,58)&&!on(179,203)&&!on(93,114)&&!on(213,229))caramelo(max(115,270-205/le("cz",t)),755,.65,le,t,{lingua:on(28,39),abana:13})
if(on(93,114)||on(213,229)){
let win=on(213,229),i=win?214:94,z=599-145*u(i-1,.4)+157*(win?u(222,.41):0),pop=win?223:113
m.pessoa({x:z,y:536,flip:1,s:.87,pes:m.pesEmPe,lean:.05,pal:{...m.VOVO,faixa:null,cabelo:'#552e3a',cabeloB:'#864351',oculos:0},face:t>=at(pop)?'malandro':t<at(i+2)?'fala':'sorriso',maos:[[win&&t>at(218)?44:100,-87,'aberta'],[72,t>=at(pop)&&!win?-165:-104]]})
}
const v=bigode(le,t,{boca,olho,mE,mD,drop:on(39,44)?48*(u(41)-u(43,.14)):0,cos:w=>{if(on(39,44))G(0,w.drop,1,.04,()=>{R(-86,-7,172,28,'#166644',9);L(-81,-2,81,-2,white,3);P('M0 1Q-30 -10 -16 9L0 1Q30 -10 16 9Z',white,3)})}}),x=270+v.hx,y=560+v.hy,a=x+v.rx,b=y+v.ry
props(t,v,x,y,a,b,on,u);if(on(10,15))pen(a,b,t)
if(on(25,39)){let q=540*(u(38)-1+u(25))
G(q,0,1,0,()=>{R(102,602,336,225,'#a45339',16);R(78,576,384,46,'#71364a',15);R(78,570,384,38,'#ea9962',14);plate(270,561,t,0)})
if(on(31,38)){L(a+8,b+6,a-38,b-22,ink,8);L(a+8,b+4,a-38,b-24,'#bddfea',5);for(let i=0;i<3;i++)L(a-35+i*3,b-19-i*4,a-55+i*3,b-31-i*4,'#cbe4ff',4);if(on(32,36))E(a-49,b-33,12,8,'#522732')}}
if(on(22,25))for(let j=0;j<6;j++)brilho(270+149*cos(j*1.05+t),305+145*sin(j*1.05+t),.8+.4*sin(t*11+j))
})})}
function sobre(t){if(t>=at(229)&&t<FIM-.44){let k=cl((FIM-t-.44)/.24);A(k,()=>G(270,395,molaT(t-at(229),3,.56),0,()=>{E(0,0,213,213,ink);E(0,0,204,204,'#66bab9');jar(0,32+6*sin(5*t),2.46+.24*ease((t-at(230))/1.45),.036*sin(5*t),3+9*ease((t-at(231))/.61)+2*sin(9*t),-.12+.1*sin(7*t));estouro(-109,-108,(t-at(232))/.6,51,8);txt('REPLAY',0,-173,23,gold,6)}))}for(const [i,j,n]of [[19,58,1],[58,114,2],[160,212,3]])p.pilula(t,{ini:at(i),sai:at(j)-.13,nome:'MÊS',num:n})}
const F=p.liga({cena,sobre})
module.exports={marcas:marks,HIT:p.HIT,N:p.N}
if(require.main===module)F.cli()
