# Chamada da ElevenLabs. A chave vem do .env (na pasta cartoon ou na pasta acima dela) e nunca é impressa.
import json,sys,os,pathlib,urllib.request
def cfg(nome,padrao=None):
    c=pathlib.Path.cwd().parent.parent
    for f in(c/'.env',c.parent/'.env'):
        if f.exists():
            for l in f.read_text(encoding='utf-8-sig').splitlines():
                if l.strip().startswith(nome+'=') and l.split('=',1)[1].strip():return l.split('=',1)[1].strip().strip('"').strip("'")
    return os.environ.get(nome) or padrao
def key():return cfg('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY não está no .env')
def call(path,body=None):
    r=urllib.request.Request('https://api.elevenlabs.io'+path,method='POST' if body else 'GET',headers={'xi-api-key':key(),'Content-Type':'application/json'},data=json.dumps(body).encode() if body else None)
    with urllib.request.urlopen(r,timeout=300) as q:return json.loads(q.read())
def words(al): # junta letras em palavras com início e fim
    out,cur=[],None
    for c,s,e in zip(al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds']):
        if c.isspace():cur=None
        elif cur is None:cur={'w':c,'s':s,'e':e};out.append(cur)
        else:cur['w']+=c;cur['e']=e
    return out
