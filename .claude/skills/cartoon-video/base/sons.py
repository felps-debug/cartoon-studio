# Caixa de sons. Use em som.py: from sons import *
import numpy as np,subprocess as sp,json
from pathlib import Path
S=48000;K=Path.cwd().parent.parent;BIB=str(K/'sfx')+'/';MUSICA=str(K/'musicas/comica-118bpm.mp3');T=json.load(open('timeline.json',encoding='utf-8'));W=T['words'];N=T['N'];L=N*1600
at=lambda i:W[i][1]
F=json.loads(sp.check_output(['node','-e',"const f=require('./filme.js');console.log(JSON.stringify(f))"])) # exports do filme: marcas, HIT, REPS...
fx=np.zeros(L);rng=np.random.default_rng(4);mem={}
def load(f,*x):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',f,*x,'-ac','1','-ar',str(S),'-f','f32le','-']),'<f4').copy()
def poe(x,t):
    a=int(t*S)
    if a<0:x=x[-a:];a=0
    x=x[:max(0,L-a)];fx[a:a+len(x)]+=x
def sfx(n,t,vol,dur=None): # arquivo da biblioteca, com o silêncio inicial cortado
    if n not in mem:
        x=load(BIB+n+'.mp3');x=x[np.argmax(np.abs(x)>.02*np.abs(x).max()):];mem[n]=x/np.abs(x).max()
    x=mem[n].copy()
    if dur:x=x[:int(dur*S)]
    k=min(len(x)//2,1800);x[-k:]*=np.linspace(1,0,k);poe(x*vol,t)
def whoosh(t,d=.3,vol=.08,lo=350,hi=2600): # vento; t é o meio do movimento
    n=int(d*S);x=rng.normal(size=n);f=np.fft.rfftfreq(2048,1/S);o=np.zeros(n+2048);w=np.hanning(2048)
    for i in range(0,n-2048,512):
        cf=lo+hi*np.sin(np.pi*i/n);X=np.fft.rfft(x[i:i+2048]*w)*np.exp(-((f-cf)/(cf*.55))**2);o[i:i+2048]+=np.fft.irfft(X)*w
    o=o[:n]*np.sin(np.pi*np.arange(n)/n)**1.5;poe(o*vol/np.abs(o).max(),t-d/2)
def tom(t,d,f0,f1,vol,vib=0,dec=4): # tom cômico que sobe ou desce; vib = tremor
    q=np.arange(int(d*S))/S;f=f0+(f1-f0)*q/d+vib*np.sin(2*np.pi*14*q);fa=2*np.pi*np.cumsum(f)/S;y=np.sin(fa)+.25*np.sin(2*fa);k=min(200,len(y));y[:k]*=np.linspace(0,1,k);poe(vol*y*np.exp(-q*dec),t)
def baque(t,vol):
    q=np.arange(int(.28*S))/S;poe(vol*np.sin(2*np.pi*(52*q+9*(1-np.exp(-q*22))))*np.exp(-q*15),t)
def fecha(musica=None,abaixo=19): # mixa voz + efeitos + música (dB abaixo da voz) em mix.wav
    rms=lambda x:np.sqrt(np.mean(x**2))+1e-9;voz=np.zeros(L)
    if Path('voz.wav').exists():v=load('voz.wav');voz[:min(L,len(v))]=v[:L]
    y=voz+fx
    if musica and voz.any():
        mu=load(musica,'-t',str(N/30+1))[:L];mu=np.pad(mu,(0,L-len(mu)));env=np.convolve(np.abs(voz)>.02,np.ones(9600)/9600,'same');g=10**(-abaixo/20)*rms(voz)/rms(mu)*np.where(env>.02,1,1.5);y=y+mu*np.convolve(g,np.ones(4800)/4800,'same')
    y[-4800:]*=np.linspace(1,0,4800);sp.run('ffmpeg -loglevel error -y -f f32le -ar 48000 -ac 1 -i pipe:0 -af alimiter=limit=0.8:level=false mix.wav'.split(),input=y.astype('<f4').tobytes(),check=True);print('mix.wav pronto, pico antes do limitador',round(float(np.abs(y).max()),2))
