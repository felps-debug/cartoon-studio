# renderiza em blocos curtos (memória), 2 por vez, e confere a contagem de quadros
import subprocess as sp,json,sys,os
from concurrent.futures import ThreadPoolExecutor
N=json.load(open('timeline.json',encoding='utf-8'))['N']*2;B=40;N=min(N,int(os.environ.get('ATE',N)));saida=sys.argv[1];assert not os.path.exists(saida) or '--troca' in sys.argv,'já existe: '+saida
def conta(f):
    r=sp.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True);return int(r.stdout.strip().strip(',') or 0)
def bloco(a):
    b=min(N,a+B);f=f'p{a:04d}.mp4'
    for _ in range(3):
        n=sp.Popen(['node','filme.js',str(a),str(b)],stdout=sp.PIPE,stderr=sp.DEVNULL)
        sp.run(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','60','-c:v','mjpeg','-i','pipe:0','-vf','noise=alls=2:allf=t','-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-crf','16',f],stdin=n.stdout);n.stdout.close()
        if n.wait()==0 and conta(f)==b-a:return f
    raise SystemExit(f'bloco {a} falhou')
with ThreadPoolExecutor(int(os.environ.get('JUNTOS',2))) as e:P=list(e.map(bloco,range(0,N,B)))
open('l.txt','w').write(''.join(f'file {p}\n' for p in P))
sp.run(['ffmpeg','-loglevel','error','-y','-f','concat','-i','l.txt','-i','mix.wav','-c:v','copy','-t',f'{N/60:.4f}','-af',f'afade=t=out:st={N/60-.12:.3f}:d=0.12','-c:a','aac','-b:a','192k','-movflags','+faststart',saida],check=True)
assert conta(saida)==N;[os.remove(p) for p in P+['l.txt']];print('ok',N,'quadros')
