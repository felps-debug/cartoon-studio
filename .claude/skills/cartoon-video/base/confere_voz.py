# python confere_voz.py -> transcreve voz.wav e aponta palavra embolada, ANTES de animar em cima dela
import json,re,sys,subprocess as sp,unicodedata,difflib,numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding='utf-8');n=lambda s:re.sub(r'\W','',unicodedata.normalize('NFD',s.lower()))
W=json.load(open('timeline.json',encoding='utf-8'))['words'];a=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i','voz.wav','-ac','1','-ar','16000','-f','f32le','-']),'<f4')
h=[w for s in WhisperModel('small',compute_type='int8').transcribe(a,language='pt',word_timestamps=True)[0] for w in s.words];ruim=0
for op,i,j,k,l in difflib.SequenceMatcher(None,[n(w[0]) for w in W],[n(w.word) for w in h],False).get_opcodes():
    if op=='equal' or ''.join(n(w[0]) for w in W[i:j])==''.join(n(w.word) for w in h[k:l]):continue
    ruim+=1;print(f"{W[min(i,len(W)-1)][1]:.1f}s  roteiro: \"{' '.join(w[0] for w in W[i:j])}\"  ouviu: \"{' '.join(w.word.strip() for w in h[k:l])}\"")
print('voz clara' if not ruim else f'{ruim} trecho(s) para o usuário ouvir antes de animar. Pode ser erro do reconhecedor, mas "usa a caneta" foi avisado assim e estava embolado mesmo.')
