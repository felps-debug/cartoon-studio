# Som do episódio: um efeito por evento visível, preso às marcas do filme. Troque esta lista no vídeo novo.
from sons import *
M=F['marcas']
for t,p in F['HIT']:baque(t,.02*p)
whoosh(.42,.24,.06);whoosh(M['tS']-.12,.24,.06);sfx('corpo/squish-1',M['tS'],.1,.4);tom(M['tS']+.04,.4,150,95,.05,25)
for i in range(3):tom(at(6)+.06+i*.27,.2,330+i*90,430+i*110,.035,18,7)          # tecido esticando
sfx('ui/pop-suave-2',M['tV'],.2);tom(M['tV'],.36,300,1300,.05,0,5);whoosh(M['tV']+.12,.3,.1)
for t,f in[(M['tQ'],1500),(M['tV']+.6,1150),(M['tV']+.8,900),(M['tV']+.95,820)]:tom(t,.14,f,f*.8,.05,0,28)
whoosh(M['tD'],.36,.11);sfx('ui/brilho',M['tD'],.06,.8)
for i in(11,12,13,15):sfx('ui/pop-suave-1',at(i)-.02,.08,.15)
for t,d in F['REPS']:whoosh(t+.08,.2,.03,250,900);whoosh(t+d*.5+.08,.2,.04,350,1500)
for t in F['R1']:sfx('ui/pop-suave-3',t,.1,.2)
whoosh(M['t1'],.3,.09)
tom(M['tG'],M['tF']-M['tG']-.25,210,150,.05,60,.7);whoosh(M['tF']-.18,.3,.1);sfx('corpo/squish-2',M['tF']-.02,.12,.5)
whoosh(M['t2']+.05,.34,.09);tom(M['t2']+.26,.12,620,500,.03,0,12)
for d in(0,.2,.4):whoosh(M['tc']+d+.05,.16,.05,500,2200);tom(M['tc']+d,.09,500+d*500,800+d*500,.035,0,14)
tom(M['tc']+.42,M['tH']-M['tc']-.42,1300,420,.035,0,1);sfx('ui/pop-suave-2',M['tH'],.14,.2);tom(M['tH']+.2,.07,700,600,.05,0,30)
tom(M['tE']+.27,.16,700,950,.04,30,8);whoosh(M['tX'],.24,.05);sfx('ui/pop-suave-3',M['tL'],.1,.2)
for i in range(4):tom(M['tL']+.5+i*.24,.2,[1180,1400,1320,1050][i],[1200,1390,1300,1060][i],.022,10,3)  # assobio
for k in range(int((N/30-M['tL'])*S/4800)):
    t=M['tL']+k*.1
    if np.sin(t*9)>.2:poe(.02*np.sign(np.sin(2*np.pi*150*np.arange(4300)/S))*np.hanning(4300),t)
fecha(MUSICA)
