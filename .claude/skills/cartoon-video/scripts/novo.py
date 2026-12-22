# python novo.py NN-nome [roteiro.md] [número]  -> cria <cartoon>/episodios/NN-nome com o motor pronto
# número: qual roteiro usar quando o .md traz vários, cada um com título "# 3. Nome"
# <cartoon>: variável CARTOON_HOME, ou a pasta cartoon/ do projeto onde a skill está, ou a do diretório atual, ou ~/edicao/cartoon
# Com roteiro.md (feito pela cartoon-roteiro), já preenche roteiro.txt com a fala.
import os,sys,re,shutil,subprocess as sp
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8');A=Path(__file__).resolve();B=A.parent.parent/'base'
K=Path(os.environ['CARTOON_HOME']) if os.environ.get('CARTOON_HOME') else next((p/'cartoon' for p in [*A.parents,Path.cwd(),Path.home()/'edicao'] if (p/'cartoon/sfx').is_dir()),None)
if not K:raise SystemExit('não achei a pasta cartoon/. Rode da raiz do projeto ou defina CARTOON_HOME')
EP=K/'episodios'
if len(sys.argv)<2:raise SystemExit('uso: python novo.py NN-nome [roteiro.md] [número]')
D=EP/sys.argv[1]
if D.exists():raise SystemExit(f'já existe: {D}')
fala=None
if len(sys.argv)>2:
    md=Path(sys.argv[2]).read_text(encoding='utf-8-sig');V=re.findall(r'^# (\d+)\. (.+?)\s*$(.*?)(?=^# |\Z)',md,re.S|re.M)
    if len(V)>1:
        alvo=[v for v in V if len(sys.argv)>3 and v[0]==sys.argv[3]]
        if not alvo:raise SystemExit('este arquivo tem vários roteiros, diga o número: '+' | '.join(f'{v[0]} {v[1]}' for v in V))
        print('roteiro',alvo[0][0],alvo[0][1]);md=alvo[0][2]
    m=re.search(r'^## Roteiro\s*$(.*?)(?=^#{1,2} |\Z)',md,re.S|re.M)
    if not m:raise SystemExit('o roteiro precisa de uma seção "## Roteiro"')
    fala=' '.join(l.strip() for l in m[1].splitlines() if l.strip() and not l.startswith('#'));n=re.findall(r'\d+',fala)
    if n:print('aviso: escreva por extenso antes de gravar:',n)
if not (EP/'node_modules/@napi-rs/canvas').exists():
    EP.mkdir(parents=True,exist_ok=True);sp.run('npm install --prefix . @napi-rs/canvas@1.2.1',cwd=EP,shell=True,check=True)
shutil.copytree(B,D)
if fala:(D/'roteiro.txt').write_text(fala+'\n',encoding='utf-8')
print('criado',D);print('próximo:','python voz.py --provisoria' if fala else 'escrever roteiro.txt e rodar python voz.py --provisoria')
