"""python medir.py roteiro.md  -> palavras e tempo de cada bloco (### Nome) dentro de '## Roteiro'."""
import re,sys
sys.stdout.reconfigure(encoding='utf-8');t=open(sys.argv[1],encoding='utf-8-sig').read()
m=re.search(r'^## Roteiro\s*$(.*?)(?=^## |\Z)',t,re.S|re.M)
if not m:sys.exit("falta a seção '## Roteiro'")
b=re.findall(r'^### (.+?)\s*$(.*?)(?=^### |\Z)',m[1],re.S|re.M)
if not b:sys.exit("nenhum bloco '### Nome' dentro de '## Roteiro'")
longo=not re.search(r'^formato:\s*curto',t,re.I|re.M);R=3.3;T=0 # 3,3 palavras por segundo, medido nos nossos vídeos e na referência
for i,(n,x) in enumerate(b):
    p=len(re.findall(r'[\w$%]+(?:[-,.]\w+)*',x));print(f'{n:<26}{p:>4} palavras {T/R:5.1f} a {(T+p)/R:5.1f} s');T+=p
    if i==0 and p>18:print('   aviso: abertura com mais de 18 palavras')
lim=80 if longo else 40;print(f"{'Total':<26}{T:>4} palavras {T/R:5.1f} s (limite {lim} s, formato {'história' if longo else 'curto'})")
if T/R>lim:print('   aviso: passou do limite, corte')
if re.search(r'\d',''.join(x for _,x in b)):print('   aviso: há número em algarismo, escreva por extenso')
