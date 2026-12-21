# python conferir.py video.mp4 -> quadros, volume, movimento, sincronia da voz e folha60.jpg
import sys,json,re,subprocess as sp,numpy as np,unicodedata
sys.stdout.reconfigure(encoding='utf-8');f=sys.argv[1];T=json.load(open('timeline.json',encoding='utf-8'))
p=lambda *a:sp.run(a,capture_output=True,text=True,encoding='utf-8',errors='replace')
v=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',f,'-vf','fps=60,scale=108:192','-pix_fmt','rgb24','-f','rawvideo','-']),np.uint8).reshape(-1,192,108,3).astype(np.int16)
print('quadros',len(v),'de',T['N']*2,'|',p('ffprobe','-v','error','-show_entries','stream=codec_type,width,height,duration,r_frame_rate,nb_frames','-of','csv=p=0',f).stdout.split())
d=np.abs(np.diff(v,axis=0)).mean((1,2,3));par=d<1;run=mx=ini=0
for i,x in enumerate(par):
    run=run+1 if x else 0
    if run>mx:mx,ini=run,i-run+1
print(f'movimento médio {d.mean():.1f} (referência 30fps 5,7 a 7,3; piloto 9,2) | quase parados {par.mean():.1%} | maior trecho parado {mx} quadros'+(f' em {ini/60:.1f} s' if mx else ''))
e=p('ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-').stderr;print('volume',re.findall(r'I:\s+(-?[\d.]+ LUFS)',e)[-1:],'pico',re.findall(r'Peak:\s+(-?[\d.]+ dBFS)',e)[-1:])
try:
    from faster_whisper import WhisperModel;import difflib
    a=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-']),'<f4');n=lambda s:re.sub(r'\W','',unicodedata.normalize('NFD',s.lower()))
    h=[(n(w.word),w.start) for s in WhisperModel('small',compute_type='int8').transcribe(a,language='pt',word_timestamps=True)[0] for w in s.words];b=[(n(w[0]),w[1]) for w in T['words']]
    c=[h[j+k][1]-b[i+k][1] for i,j,l in difflib.SequenceMatcher(None,[x[0] for x in b],[x[0] for x in h],False).get_matching_blocks() for k in range(l)];print(f'voz: {len(c)} de {len(b)} palavras casaram, desvio mediano {np.median(c):+.2f} s' if c else 'voz: nenhuma palavra casou')
except ImportError:print('voz: faster_whisper não está neste Python, sincronia não conferida')
q=max(1,round(len(v)/48));sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f"select='not(mod(n,{q}))',scale=200:-1,tile=12x5",'-fps_mode','vfr','-frames:v','1','folha60.jpg']);print('abra folha60.jpg')
