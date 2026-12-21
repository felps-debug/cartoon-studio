# Som do lagarto: um efeito por acontecimento visível, preso às marcas do filme.
from sons import *
M=F['marcas'];MUS='../../musicas/comica-118bpm.mp3'
for t,p in F['HIT']:baque(t,.018*p)
pop=lambda t,v=.09:sfx('ui/pop-suave-1',t,v,.2)
# abertura: caneta gira, tampa salta, hambúrguer foge
whoosh(.12,.3,.09);whoosh(.45,.35,.06);tom(at(2),.26,420,900,.05,0,8)
sfx('ui/pop-suave-2',at(4)+.04,.16,.3);whoosh(at(4)+.2,.3,.08)
for i in range(7):tom(at(4)+.12+i*.085,.05,300+i*12,240,.04,0,30)
whoosh(at(7)+.05,.3,.1)
# lagarto: corre, freia, bote, mosca, baba, pulo, rosnado, estações
K=M['TL']
for i in range(11):baque(K['entra']+.08+i*.1,.035);tom(K['entra']+.08+i*.1,.03,300+40*(i%2),220,.022,0,50)
q=np.arange(int((K['solta']+1.0-K['entra']-.35)*S))/S;poe(.013*np.sign(np.sin(2*np.pi*np.cumsum(205+38*np.sin(2*np.pi*1.7*q)+14*np.sin(2*np.pi*6*q))/S))*(.6+.4*np.sin(2*np.pi*2.3*q))*np.minimum(1,q*5)*np.minimum(1,(q[-1]-q)*5),K['entra']+.35)
whoosh(K['freia']+.1,.34,.08,700,3200);sfx('molecula/ricochete',K['bote'],.12,.3);whoosh(K['bote']+.04,.16,.08)
pop(K['pousa'],.08);tom(K['pousa']+.06,.16,600,820,.03,0,10)
tom(K['solta']+.1,.85,260,640,.035,12,.6);tom(K['cai'],.28,900,260,.05,0,3);whoosh(K['cai']+.1,.3,.07)
sfx('corpo/squish-1',K['bate'],.2,.35);tom(K['bate']+.05,.3,1200,700,.03,40,5)
whoosh(K['corre']+.12,.36,.09)
for i in range(5):baque(K['corre']+.05+i*.07,.04)
tom(K['pula']-.02,.34,260,880,.055,0,3);baque(K['chao'],.3);sfx('corpo/squish-2',K['chao']+.01,.15,.35)
tom(at(21)-.1,.42,420,210,.04,16,2)
for i in range(9):tom(K['corre']+.35+i*.085,.03,1000+90*(i%2),820,.025,0,60)
for i in range(4):tom(K['chega']+i*.14,.04,1500,1100,.04,0,45)
x=rng.normal(size=int(.6*S));q=np.arange(len(x))/S;x=np.convolve(x,[1,-.9],'same');poe(.07*x/np.abs(x).max()*3*np.minimum(1,q*40)*np.exp(-q*4.5),K['rosna']);tom(K['rosna'],.36,150,90,.10,26,4)
sfx('molecula/ricochete',K['rosna']+.1,.12,.35);whoosh(K['foge']+.1,.36,.1)
for i in range(8):tom(K['foge']+i*.045,.03,1050,820,.03,0,60)
whoosh(K['volta']+.05,.36,.09)
sfx('objetos/calendario',K['e1'],.12,1.7);pop(K['e1'],.1)
for k in('e2','e3'):whoosh(K[k],.24,.08);tom(K[k]-.08,.22,400,800,.035,0,6);baque(K[k]+.16,.12)
sfx('ui/brilho',K['e3']+.06,.09,.5);sfx('ui/pop-suave-2',K['e4'],.12,.3);tom(K['e4']+.15,.4,130,95,.04,22,1.5);whoosh(K['fim']+.05,.28,.09)
# relógio e barriga
tom(at(33)+.02,.05,1500,1400,.04,0,40);tom(at(33)+.24,.05,1300,1200,.04,0,40);sfx('corpo/estomago-ronco',M['tR'],.2,1.0)
# almoço
sfx('corpo/engolir',at(38)-.12,.11,.4);sfx('objetos/garfo-prato',at(39)+.12,.12,.5);whoosh(at(39)+.15,.28,.07)
for i in range(4):whoosh(at(44)+.08+i*.17,.14,.035,500,1800)
sfx('ui/brilho',at(48)+.12,.06,.7)
# geladeira: porta, zumbido, olhar andando
for i,d in((50,4),(159,4.4)):
    t0=at(i)-.06;sfx('ui/pop-suave-3',t0,.12,.2);whoosh(t0+.14,.3,.06)
    q=np.arange(int(d*S))/S;poe(.011*(np.sin(2*np.pi*60*q)+.5*np.sin(2*np.pi*120*q))*np.minimum(1,np.minimum(q*5,(d-q)*5)),t0+.1)
for i in(52,54,57,60,161,162,164,166):tom(at(i),.1,520,620,.025,0,18)
tom(at(172),.3,500,1000,.035,0,4);sfx('ui/brilho',at(173),.07,.7)
# corpo por dentro
sfx('camera/zoom-mergulho',at(64)-.28,.16,.7)
for i in range(4):sfx('corpo/squish-2',at(64)+.22+i*.22,.05,.15)
sfx('molecula/particulas',at(69)-.02,.13,.9)
for i in range(3):tom(at(72)+.15+i*.2,.12,1500,1480,.03,0,14)
sfx('molecula/ativacao',at(74)-.03,.15,.9)
for i in range(6):tom(at(74)+.05+i*.11,.09,1900+80*(i%2),1900,.02,0,20)
for i in range(8):tom(at(77)+.05+i*.2,.03,1800,1600,.025,0,60)
for i in range(4):whoosh(at(80)+.2+i*.2,.2,.04,900,3500)
sfx('molecula/desliga',at(83)+.05,.14,.8)
# laboratório
sfx('objetos/laboratorio',at(85)+.15,.09,1.2);tom(M['tV'],.15,900,400,.04,0,5);sfx('corpo/borbulhas',M['tV']+.14,.12,.5);sfx('objetos/frasco-vidro',M['tV']+.16,.09,.4)
# gota
sfx('camera/zoom-mergulho',at(94)-.28,.16,.7);sfx('corpo/borbulhas',at(95),.06,1.5);whoosh(at(94)+.25,.4,.06);whoosh(at(98)+.12,.4,.06);pop(at(96));pop(at(99))
k=0
for i in range(9):
    if i in(3,6):continue
    tom(at(100)+.25+i*.055,.12,700*2**(k/12*2),700*2**(k/12*2),.035,0,16);k+=1
# minutos x horas
pop(at(107),.1)
for i in range(10):tom(at(110)+.1+i*.06,.08,900-50*i,700-40*i,.03,0,20)
sfx('objetos/relogio-rapido',at(114)-.03,.15,1.1)
# esteira
for t in M['tB']:sfx('molecula/encaixe-1',t+.15,.085,.15)
whoosh(M['tJ']+.2,.4,.06);sfx('molecula/encaixe-2',M['tT']+.2,.16,.4);sfx('ui/brilho',M['tT']+.3,.07,.8);sfx('objetos/carimbo',M['tS']+.03,.14,.3)
# almoço com a caneta
sfx('objetos/garfo-prato',at(127)+.1,.08,.4)
for i in(131,133):tom(at(i),.16,500,760,.035,0,12)
tom(at(134)+.02,.4,330,250,.04,14,4)
# prato de cima
for d in(.22,.67):sfx('objetos/garfo-prato',at(135)+d,.07,.25)
sfx('ui/pop-suave-2',at(140),.12,.3);sfx('objetos/garfo-prato',M['tD']+.19,.16,.6)
# churrasco: chiado da grelha, cochicho sem palavra, canetas no alto
whoosh(at(143)+.05,.3,.1);x=rng.normal(size=int(4.2*S));x=np.convolve(x,[1,-.95],'same');q=np.arange(len(x))/S;poe(.006*x*(.7+.3*np.sin(2*np.pi*3.1*q))*np.minimum(1,np.minimum(q*6,(4.2-q)*6)),at(143))
for i in range(12):whoosh(at(147)+.1+i*.19,.12,.018,1800,5200)
whoosh(M['tC'],.2,.08)
for d in(0,.05):sfx('ui/pop-suave-2',M['tC']+.05+d,.13,.3)
tom(M['tC']+.12,.5,900,300,.03,0,2);sfx('corpo/squish-1',M['tC']+.62,.09,.2)
# final: folha de março, arroto, gota crescendo
whoosh(at(179)+.2,.5,.06);tom(at(181),.3,220,340,.03,0,1)
q=np.arange(int(.38*S))/S;f=105-38*q/.38+9*np.sin(2*np.pi*23*q);y=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/S))*(.65+.35*np.sign(np.sin(2*np.pi*31*q)));y=np.convolve(y,np.ones(40)/40,'same');poe(.12*y*np.sin(np.pi*q/.38)**.6,M['tA'])
tom(M['tA']+.45,1.1,260,620,.03,12,.6);sfx('ui/brilho',M['tA']+.5,.04,.6)
Z=M['Z'];pop(Z['olha'],.07);tom(Z['corte']+.12,.12,700,520,.03,0,12)
whoosh(Z['arr']+.15,.4,.08,500,2400);tom(Z['arr']+.12,.6,1300,380,.035,30,2.5)
q=np.arange(int((N/30-Z['mosca'])*S))/S;poe(.012*np.sign(np.sin(2*np.pi*np.cumsum(205+38*np.sin(2*np.pi*1.7*q)*np.exp(-q*2))/S))*np.minimum(1,q*5)*np.where(q<.55,1,.35),Z['mosca'])
fecha(MUS)
