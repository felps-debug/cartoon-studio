# roteiro.txt -> voz.wav + timeline.json
#   python voz.py --provisoria   tempos estimados, sem voz e sem gastar crédito (para animar antes)
#   python voz.py [1.1]          voz do Will; só chama a ElevenLabs se voz-bruta.mp3 não existir
#   python voz.py 1.1 --nova     regrava (gasta crédito)
import sys,json,base64,re,subprocess as sp,numpy as np
from pathlib import Path
T=' '.join(Path('roteiro.txt').read_text(encoding='utf-8').split());W=T.split();S=48000
ar=[a for a in sys.argv[1:] if not a.startswith('--')];VEL=float(ar[0]) if ar else 1.1
def grava(tl,fim=1.0):
    N=int(np.ceil((tl[-1][2]+fim)*30));json.dump(dict(words=tl,N=N),open('timeline.json','w',encoding='utf-8'),ensure_ascii=False)
    print('duração',round(N/30,1),'s |',len(W),'palavras');print(' '.join(f'{i}:{x[0]}@{x[1]}' for i,x in enumerate(tl)))
if '--provisoria' in sys.argv:
    t=0;tl=[]
    for w in W:
        d=.11+.034*len(re.sub(r'\W','',w));tl.append([w,round(t,3),round(t+d,3)]);t+=d+(.36 if w[-1] in '.?!' else .16 if w[-1] in ',:;' else .03)
    grava(tl);raise SystemExit
mp3,js,tx=Path('voz-bruta.mp3'),Path('voz-bruta.json'),Path('voz-bruta.txt')
if '--nova' in sys.argv or not mp3.exists():
    import eleven as v
    r=v.call('/v1/text-to-speech/'+v.cfg('ELEVENLABS_VOICE_ID','IKpiSijWzlhOL6uX83EH')+'/with-timestamps?output_format=mp3_44100_128',dict(text=T,model_id='eleven_multilingual_v2',seed=17,voice_settings=dict(stability=.4,similarity_boost=.75,style=.25,use_speaker_boost=True,speed=1.1)))
    mp3.write_bytes(base64.b64decode(r['audio_base64']));js.write_text(json.dumps(v.words(r['alignment'])));tx.write_text(T,encoding='utf-8')
elif tx.read_text(encoding='utf-8')!=T:raise SystemExit('roteiro.txt mudou depois da gravação. Rode com --nova para regravar (gasta crédito).')
w=json.loads(js.read_text());assert len(w)==len(W),(len(w),len(W))
a=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(mp3),'-af',f'atempo={VEL},aresample=48000','-ac','1','-f','f32le','-']),'<f4')
out=[];tl=[];cur=max(0,w[0]['s']/VEL-.06);pos=0.0
def junta(x):
    x=x.copy();n=min(240,len(x)//2);x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);out.append(x)
for i,x in enumerate(w):
    s,e=x['s']/VEL,x['e']/VEL
    if i:
        p=w[i-1]['e']/VEL;m=.32 # pausa máxima entre palavras
        if s-p>m:
            c1,c2=p+m*.55,s-m*.45;junta(a[int(cur*S):int(c1*S)]);pos+=int(c1*S)/S-int(cur*S)/S;cur=int(c2*S)/S
    tl.append([W[i],round(pos+s-cur,3),round(pos+e-cur,3)])
junta(a[int(cur*S):int((w[-1]['e']/VEL+.25)*S)]);y=np.concatenate(out)
sp.run('ffmpeg -loglevel error -y -f f32le -ar 48000 -ac 1 -i pipe:0 -af highpass=f=64,loudnorm=I=-16:TP=-2:LRA=8,aresample=48000 voz.wav'.split(),input=y.tobytes(),check=True);grava(tl)
