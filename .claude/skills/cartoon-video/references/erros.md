# Erros que já aconteceram

## No desenho

- **Rosto borrado demais:** o borrão usa 36% do tempo do quadro. Acima disso o rosto vira fantasma nos agachamentos.
- **Contorno com espessura 0 vira preenchimento.** A função `E` pinta a forma inteira se a espessura for 0; teste antes de desenhar.
- **Objeto no chão escondido atrás do pé ou da legenda:** coloque na frente do personagem, com o centro acima de y 680. Abaixo de 760 o Instagram cobre.
- **Objeto na frente da boca** na hora da reação. Segure mais baixo e para o lado.
- **Cabeça passando da etiqueta do dia:** pulo com zoom acima de 1.2 encosta nela. Baixe o zoom ou mude `cY`.
- **Faixa preta na borda:** zoom menor que 1 mostra o fim do fundo. Todo cenário novo pinta a tela toda antes.
- **Pés parados no chão enquanto o corpo cai:** em queda para fora da tela, as pernas precisam ir junto (`bigode.js` já trata acima de `hy` 125).
- **Palavra grande do título saindo da tela** quando quica: use amortecimento .5 nas palavras longas.

- **Expressão errada na palavra:** vale sempre a última `cara()` no tempo. Se a reação de uma cena entra depois do começo da próxima, ela apaga a nova. Confira o rosto na primeira palavra de cada cena.

## Na área do Instagram

- **Título ou contador em cima da cabeça.** Eles começam abaixo de y 125, então a cabeça precisa ficar mais baixa nesses planos: diminua o zoom ou desça o personagem até sobrar espaço, inclusive no pulo.
- **Bicho ou objeto importante embaixo dos botões da direita.** No lagarto, o escorpião e o hambúrguer passaram de x 475. Puxe a ação para dentro e confira com `guia`.

## Nos planos (reprovado pelo criador do estilo no vídeo do pote)

- **Personagem em todas as cenas.** Faltaram cortes, raio X e cenas só de explicação. Ver `decupagem.md`.
- **Explicação em lupa ou ícone do lado dele.** Vira enfeite. A explicação ocupa a tela toda.

## Bicho e câmera (reprovado pelo criador do estilo na v1 do lagarto, 2026-12-19)

- **Bicho que só mexe os olhos parece imagem estática.** Ele precisa do corpo inteiro atuando: anda, freia, pula, vira, abana o rabo, reage a alguém em cena.
- **Close que cobre metade da tela ou mais.** Cabeça de bicho até uns 45% da largura; deixe ver o corpo e o lugar.
- **"Movimento de câmera", para ele, é 2.5D:** a câmera dá a volta no personagem (da frente para o lado) com o cenário em profundidade. Balançar e entortar a imagem plana não é o que ele pediu. Exige personagem com volume; adiado em 2026-12-19, oferecer num próximo vídeo.
- Exemplo aceito de bicho e deserto em camadas: `base/lagarto.js` e `deserto` em `base/lugares.js`.

## No cenário (reprovados pelo criador do estilo no piloto v1)

- **Cortina balançando inteira, como fita.** Ela é presa em cima: o balanço cresce para baixo, com dobras em tempos diferentes e barra embaixo.
- **Ventilador com a haste por cima da grade e hélice piscando.** Ordem: base, haste, motor, grade, hélice, grade da frente. Hélice com rastro e cerca de 25 graus por quadro.
- **Cachorro com rabo solto e orelha fora da tela.** O rabo nasce atrás do quadril, e o bicho inteiro tem que caber no quadro.

Objeto de fundo recebe o mesmo cuidado do personagem: amplie e olhe antes de entregar.

## Na produção

- Render com blocos de 200 quadros acabou com a memória e gerou um MP4 cortado que parecia normal. `render.py` usa blocos de 40 e confere a contagem. Nunca entregue sem ver "ok N quadros".
- Pouco quadro parado não significa vídeo bom. O número só detecta trecho morto; quem julga a graça é o usuário.
- O áudio é conferido por medida e transcrição. Diga isso na entrega.

## Gancho do lagarto (2026-12-21)

- **3D no visual de outro canal:** "ficou trash". Ele quer 2D.
- **Transição sem ligação, mão sem palma, ritmo rápido demais e voz trocada:** ver `ritmo-e-gancho.md`.
- **Prato virando bandeja:** a ordem é `prato(x,y,resto,t,escala)`. Passar `t` no lugar da escala faz o objeto crescer com o tempo.
