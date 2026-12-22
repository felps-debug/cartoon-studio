---
name: cartoon-video
description: Anima e renderiza vídeo vertical flat cartoon (2D chapado, personagem muito expressivo com uma ação clara por frase) a partir de um roteiro pronto. Terceira etapa da família cartoon (cartoon-ideias, cartoon-roteiro, cartoon-video). Use quando o usuário pedir para montar, animar ou produzir o vídeo do roteiro, vídeo com o Seu Bigode, "nesse estilo cartoon", "no estilo do thedawgfacts", "animação com gráfico de velocidade", ou quando um vídeo cartoon ficou parado, robótico ou sem expressão. Serve para qualquer marca ou assunto. Não use para ideias ou texto (as outras duas), outros estilos de vídeo.
---

# Cartoon: vídeo

O vídeo prende por duas coisas: o personagem **reage a cada frase, com uma ação clara por vez**, e a imagem **corta para fora dele** para mostrar a explicação em tela cheia. Cortar mais rápido não resolve: medimos, e o nosso vídeo que parecia parado se mexia tanto quanto a referência. Faltava atuação.

Tudo é desenhado em JavaScript (canvas) e juntado no ffmpeg. 1080x1920, 60 fps (os números de quadro das folhas também são a 60). `<skill>` é a pasta deste arquivo. `<cartoon>` é a pasta de trabalho: `cartoon/` na raiz do projeto ou, se ela não existir ali, `~/edicao/cartoon`.

Leia `references/ritmo-e-gancho.md`, `references/decupagem.md`, `references/raio-x.md` e `references/atuacao.md` antes de animar e `references/erros.md` antes de conferir. O gancho aprovado, com código completo, está em `exemplos/gancho-lagarto/`: use como padrão de ritmo, câmera e transição, sem repetir a história.

## Fluxo

1. **Roteiro.** Aprovado por ele, em qualquer duração de 30 a 90 s. Não mude a fala para encaixar piada. O roteiro vem da skill `cartoon-roteiro`, em `<cartoon>/roteiros/`. Se ele pedir vídeo sem roteiro, faça o texto por ela e espere o ok.
2. **Crie o episódio:** `python <skill>/scripts/novo.py NN-nome roteiro.md`. Se o arquivo trouxer vários roteiros, ponha o número no fim: `novo.py 05-tambor roteiros.md 4`. A pasta sai em `<cartoon>/episodios/`, já com a fala em `roteiro.txt`. Trabalhe nela; nunca edite `base/` nem episódio aprovado.
3. **Tempos provisórios.** Rode `python voz.py --provisoria`. Sai a lista `índice:palavra@segundo` sem gastar crédito.
4. **Lista de planos**, antes de tudo. Se o roteiro tiver a seção `## Planos`, parta dela. Siga `references/decupagem.md`: personagem em 40 a 60% do tempo, explicação em tela cheia sem ele, plano novo a cada 2 a 4 s. Monte com `planos.js` e confira com `node filme.js planos` (o comando só existe depois de ligar o `planos.js` no `filme.js`, com o código de `decupagem.md`; o piloto da base não usa). Não comece a animar com aviso no relatório.
   **Tabela de reações** para os planos com personagem. É aqui que entram a graça visual e o exagero, não na fala. Uma linha por grupo de palavras: o que ele sente, o que faz com o corpo, o que mais reage (cachorro, objeto, cenário). Uma ação principal por frase, com pausa para ler; olho, sobrancelha e cachorro reagem a ela. Se a ação não dá para entender sem ler a legenda, troque a ação.
5. **Anime em `filme.js`.** O arquivo vem com o piloto inteiro como exemplo: troque `grupos`, a seção ATUAÇÃO, os objetos, a CENA e as `marcas`. Os índices de palavra são do texto antigo, então refaça todos.
6. **Folhas de conferência:** `node filme.js folha f.jpg 0-840-10 200 11` (início-fim-passo, largura, colunas) e depois quadros grandes dos momentos delicados: `node filme.js folha f.jpg 64,76,312 540 3`. Olhe e corrija. Rode também com `guia` no fim e tire da área vermelha tudo que importa (ver Área segura do Instagram).
7. **Raio X aprovado antes de animar.** Todo vídeo tem. Faça a folha de `references/raio-x.md` com a anatomia conferida, mostre e espere o ok.
   **Piloto primeiro.** Em personagem, cenário ou estilo novo, mostre 10 a 15 s antes de animar o resto.
8. **Voz:** `python voz.py 1.1`. Grava com o Will uma vez e reaproveita. Logo depois rode `python confere_voz.py`: se apontar trecho embolado, avise e peça para ele ouvir antes de animar em cima. Os tempos mudam e a animação acompanha sozinha. Olhe as folhas de novo.
9. **Som:** troque a lista de eventos em `som.py` e rode. Um som por acontecimento visível, usando as `marcas`.
10. **Render e conferência:** `python render.py <cartoon>/final/NN-nome-v1.mp4` e `python conferir.py` no mesmo arquivo. Abra a `folha.jpg`.
11. **Entrega.** Diga o caminho, o que foi medido e que o áudio não foi ouvido por você. Versão nova ganha número novo; não sobrescreva a anterior.

## Arquivos do episódio

| Arquivo | Papel | Mexe? |
|---|---|---|
| `filme.js` | Atuação, objetos e cena | sempre |
| `som.py` | Lista de sons | sempre |
| `roteiro.txt` | Texto da voz, números por extenso | sempre |
| `cenario.js` | Sala, sofá, cortina, quadro, ventilador. `sala(le,t,'dia'\|'tarde'\|'noite')` | para lugar novo |
| `bigode.js` | `bigode()` e `caramelo()` | para rosto, mão ou roupa nova |
| `planos.js` | Cortes, entradas e relatório de planos | não |
| `dentro.js` | Corpo em raio X, tela cheia | para outra visão de dentro |
| `raiox.js` | Raio X sobre o próprio personagem, na mesma pose | para parte do corpo nova |
| `cotovelo.js` | Raio X aprovado do cotovelo: `telaCotovelo` em tela cheia, `bracoNele` sobre o personagem. É o padrão de capricho e de anatomia para as próximas peças | para outra articulação |
| `mola.js` | Canais do corpo e suas molas | raramente |
| `palco.js` | Legenda, título, contador, tremor, borrão, comandos | raramente |
| `camera.js` | Câmera de plano contínuo e mergulho de um lugar para outro | não |
| `segura.js` | Mão segurando objeto, com palma e dedos | para pegada nova |
| `lugares.js` | Deserto, copa, mesa, prato, garfo, caneta, geladeira, laboratório, quintal | para lugar novo |
| `lagarto.js` | Monstro-de-gila, corpo inteiro e rosto | para bicho novo |
| `motor.js`, `sons.py`, `voz.py`, `confere_voz.py`, `render.py`, `conferir.py` | Ferramentas | não |

## Identidade padrão

- **Seu Bigode** é o protagonista padrão, escolhido pelo criador do estilo: careca com três fios, bigode, regata branca, bermuda verde, chinelo azul. Não use faixa vermelha na cabeça, que é a marca do personagem da referência.
- Para cliente ou marca com outro personagem, crie um arquivo novo a partir de `bigode.js`, mantendo os mesmos canais. Mostre o desenho em várias poses e espere a escolha.
- **Caramelo** acompanha e reage com atraso. Ele comenta a cena, não rouba a piada.
- Legenda de 2 a 3 palavras em y=726, com até 400 de largura, falada em amarelo, palavra ruim em vermelho claro. Some quando o título grande diz a mesma coisa.
- Fundo laranja com raios só para anunciar o desafio.
- Piadas já usadas: botão da bermuda, perna de gelatina, celular no chão, meia de 89 reais, padaria, garfo travado na boca, cachorro pegando a carne. Crie outras.

## Área segura do Instagram

O Instagram cobre partes da tela. Nas medidas do código (540x960):

| Parte | Fica coberta | Em pixels do vídeo |
|---|---|---|
| Topo | y menor que 125 | 250 px de cima |
| Rodapé (nome, descrição, áudio) | y maior que 760 | 400 px de baixo |
| Botões à direita | x maior que 475, entre y 450 e 760 | 130 px da direita |

- Rosto, ação principal, objeto que a fala cita, título, contador e legenda ficam **fora** dessas partes. Componha a ação entre x 65 e 475.
- Pés, chão, céu e cenário podem ir até a borda. A tela continua toda pintada; não encolha a cena nem deixe moldura.
- Vale para o movimento inteiro: quem entra ou sai pode cruzar a borda, mas a pose em que a pessoa entende a cena acontece na área livre.
- Confira com `guia` no fim do comando: `node filme.js folha f.jpg 0-840-10 200 11 guia` pinta de vermelho o que fica coberto. O render final não leva a guia.
- São medidas aproximadas, com folga: o Instagram muda a interface e não achamos medida oficial para post normal. Anúncio pede mais espaço embaixo, cerca de 35% da tela.

## Limites

- Só 2D chapado, animado em código. 3D e vídeo gerado por IA foram recusados em 2026-12-21.
- Conteúdo gravado na ElevenLabs gasta crédito. Uma gravação por roteiro aprovado; regravar (`--nova`) só com motivo.
- A chave fica no `.env`, em `<cartoon>` ou na pasta acima dela. Nunca mostre o valor.
- Pouca memória na máquina: um render por vez. `render.py` usa blocos de 40 quadros, dois por vez; com mais de 2,3 GB livres, `JUNTOS=3` acelera.

## Quando ele aprovar ou reprovar algo

Registre em `references/atuacao.md` ou `references/erros.md`, com o motivo. Cenário, objeto ou personagem novo que ficou bom volta para `base/`, e o histórico do vídeo vai para a nota do projeto ou cliente no vault.
