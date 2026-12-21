# Cartoon Studio

Skills do Claude Code para criar vídeos verticais em flat cartoon: ideia, roteiro, animação, voz e MP4 pronto para o Instagram. O desenho é feito em código, sem IA de imagem.

**Veja o resultado:** [piloto do Seu Bigode](cartoon/final/00-piloto-bigode-v2.mp4), [gancho aprovado](cartoon/final/11-gancho-aprovado.mp4), [o pote de azeitona](cartoon/final/01-pote-de-azeitona-v2-60fps.mp4) e [o lagarto](cartoon/final/02-lagarto-v2.mp4).

## Instalar

1. Instale [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org) 20 ou mais novo, [Python](https://python.org) 3.10 ou mais novo e [ffmpeg](https://ffmpeg.org/download.html). `node`, `python` e `ffmpeg` precisam funcionar no terminal.
2. Clone o repositório, entre na pasta e rode:
   ```
   python -m pip install -r requirements.txt
   ```
3. Copie `.env.example` para `.env` e coloque a **sua** chave da ElevenLabs.
4. Abra o Claude Code **dentro desta pasta**. As três skills carregam sozinhas.

A voz padrão é o Will, da biblioteca da ElevenLabs. Se der erro de voz, adicione uma voz à sua conta e ponha o ID dela em `ELEVENLABS_VOICE_ID`.

## Fazer um vídeo

| Peça ao Claude | O que sai |
|---|---|
| "Me dá ideias de vídeo cartoon" | Perguntas de abertura, com a cena e o peptídeo de cada uma |
| "Monta o roteiro da 1" | Texto falado, medido em segundos e com fontes |
| "Anima os primeiros 15 segundos" | Prévia com tempos provisórios, sem gastar crédito |
| "Pode gravar a voz e terminar" | MP4 em 1080x1920, 60 fps |

Para testar sem chave, peça: "monta o vídeo do roteiro 03 com voz provisória". O vídeo sai sem voz.

## O que tem aqui

- `.claude/skills/cartoon-ideias`: ideias e ganchos.
- `.claude/skills/cartoon-roteiro`: formatos, roteiros aprovados e os recusados com o motivo.
- `.claude/skills/cartoon-video`: motor de animação, personagens, câmera, som, render e conferência.
- `cartoon/episodios/`: dois vídeos completos, com código e voz gravada, para estudar e refazer. São anteriores ao ritmo atual: para vídeo novo, siga a skill.
- `cartoon/`: roteiros, sons, música, banco de ideias e vídeos prontos.

As skills guardam o que já foi aprovado e reprovado. Quando algo der certo ou errado, peça ao Claude para registrar.
