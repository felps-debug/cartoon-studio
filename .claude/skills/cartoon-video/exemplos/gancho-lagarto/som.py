from sons import *
M=F['marcas'];D=N/30
for t,p in F['HIT']:baque(t,.02*p)
for t in(M['T1'],M['T2']):sfx('corpo/squish-1',t,.18,.25);sfx('corpo/squish-2',t+.16,.07,.2)
for t in(M['E1'],M['E2']):sfx('objetos/garfo-prato',t-.05,.12,.35)
tom(M['TS'],.4,480,120,.07,0,3);tom(M['CAI'],.3,700,300,.03,0,2);sfx('corpo/squish-2',M['CAI']+.4,.13,.25)
sfx('objetos/caneta',M['TP']+.05,.12,.25);whoosh(M['TC']-.02,.34,.09);sfx('ui/brilho',M['TC']+.05,.1,.5)
sfx('camera/zoom-mergulho',M['TD'],.16,.6);sfx('corpo/borbulhas',M['TS2']-.08,.12,M['SAI']-M['TS2']+.2);whoosh(M['SAI']+.16,.4,.1,500,3000)
tom(M['TL']-.06,.22,240,620,.045,0,4);tom(M['TL']+.03,.4,150,90,.08,24,3);tom(M['CG'],.12,900,380,.03,0,3);sfx('ep06/gota',M['CG']+.18,.15,.35)
v=load('voz.wav');rms=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean())
mu=load(MUSICA,'-t',str(D+1))[:L];q=np.arange(len(mu))/S
mu=mu*(.16*rms(v)/rms(mu))*np.where(q<M['TS'],1,np.clip((q-M['TC'])*20,0,1)*1.15);k=np.ones(240)/240;fx[:len(mu)]+=np.convolve(mu,k*0+0,'same')*0+mu
fecha(None)
