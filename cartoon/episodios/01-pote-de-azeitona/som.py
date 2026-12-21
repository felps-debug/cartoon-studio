from sons import *
M=F['marcas']
for t,p in F['HIT']:baque(t,.013*p)
for i in [10,15,20,25,38,44,58,72,90,108,122,143,148,160,172,179,203,212,229]:
    whoosh(at(i)+.08,.25,.047)
for i in [19,46,48,59,94,133,154,162,174,177,214,232]:
    sfx('ui/pop-suave-1',at(i)+.04,.083,.2)
for i in [13,24,68,201,211]:
    sfx('ui/brilho',at(i),.046,.62)
for j,t in enumerate(M['bites']):
    sfx('corpo/squish-1',t,.092,.14)
    tom(t,.095,450+j*95,690+j*92,.035,0,21)
for t in M['steps']:
    baque(t,.07)
    whoosh(t-.1,.18,.031,370,1300)
for i in [18,26,83,148,185]:
    sfx('corpo/squish-2',at(i)+.06,.095,.32)
for i in [100,102,104,183,190,220]:
    tom(at(i),.32,162,230,.033,41,4)
for i in [113,223]:
    sfx('ui/pop-suave-2',at(i),.18,.29)
    tom(at(i),.24,450,1350,.052,0,13)
    whoosh(at(i)+.12,.22,.06)
for i in range(4):tom(at(125)+.18*i,.14,490+105*i,600+105*i,.038,0,16)
for i in [182,193,198,201]:
    tom(at(i),.19,1050,880,.044,0,26)
tom(at(41),.39,710,190,.04,11,3)
tom(at(62),.61,860,270,.034,23,3)
tom(at(158),.42,391,116,.035,22,4)
fecha('../../musicas/comica-118bpm.mp3')
