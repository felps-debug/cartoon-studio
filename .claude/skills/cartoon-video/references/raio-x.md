# Raio X: corpo no lugar certo

Pedido do criador do estilo em 2026-12-22: todos os vídeos têm raio X, com o formato certo do corpo e os órgãos certos. Leia antes de desenhar qualquer visão de dentro.

## O que já existe e o que falta

- `raiox.js`: abre o próprio Seu Bigode, na mesma pose e no mesmo lugar. `varredura` passa a faixa de luz, `corpoRaiox` desenha a silhueta. Use para a abertura e a volta na semana 4.
- `dentro.js`: corpo em tela cheia, sem o personagem. Use para a explicação.
- Os dois só têm cérebro, costelas, coluna, esôfago, estômago e intestino, e simplificados. **O estômago está espelhado:** de frente, a curva maior fica à direita da tela. Corrija antes de usar.
- `cotovelo.js`: **aprovado em 2026-12-22** ("lindo demais"). Ossos, músculo e tendão presos no lugar certo, com força e dor de 0 a 1. A mesma peça serve na tela cheia e em cima dele, acompanhando a dobra do braço. Use como modelo para as outras.
- Pés fora do chão: `bigode(le,t,{...,solto:1})`.
- Não existem ainda: abdômen em camadas, joelho, punho, gordura visceral, parte de trás da coxa, coração e interior do músculo. **Cada vídeo abaixo precisa da sua peça nova.** Não troque por estômago ou intestino só porque estão prontos.

## Onde o raio X entra

1. **Abertura:** a parte da pergunta aberta sobre ele, fazendo a ação.
2. **Toda frase que explica o corpo:** tela cheia, com algo acontecendo na palavra certa.
3. **Semana 4:** o mesmo raio X da abertura, um pouco melhor. Sem mostrar cura.

O resto é cena normal. O personagem fica em 40 a 60% do tempo, e raio X o vídeo inteiro esconde a história e o rosto dele.

## Regras de anatomia

- **De frente, o lado esquerdo dele é a direita da tela.** Coração puxa para a direita da tela, fígado fica à esquerda, estômago à direita. **De costas, não inverte:** o esquerdo dele é a esquerda da tela.
- Escolha a vista em que a peça aparece: joelho de lado, coxa de costas, barriga em corte de lado.
- O personagem é cartum, então o tamanho pode ser estilizado. **Posição, forma, camadas e onde cada coisa se prende não podem.**
- A peça fica presa ao corpo e acompanha o movimento. Dobrou o joelho, os ossos dobram na articulação.
- Antes de desenhar, procure duas referências anatômicas confiáveis da mesma vista e anote os links no episódio. Não desenhe de memória e não copie a ilustração.
- Sem sangue nem nojo. Vermelho é problema, verde é melhora.

## Peça de cada roteiro aprovado em 2026-12-22

| Roteiro | Vista | O que tem que estar certo | O que acontece |
|---|---|---|---|
| 04 abdômen | frente e corte de lado | Reto abdominal: duas colunas, das costelas ao púbis, com linha no meio e faixas atravessando. A gordura fica **na frente** do músculo, logo abaixo da pele | O músculo engrossa atrás do "cobertor"; na semana 4 o cobertor afina um pouco |
| 05 joelho | lado, na escada | Fêmur em cima, tíbia embaixo, patela na frente, fíbula por fora. Cartilagem nas pontas e menisco entre fêmur e tíbia | O peso desce pelo fêmur e aperta a articulação a cada degrau |
| 06 cotovelo (pronto) | braço de frente, palma para a frente | Úmero em cima; rádio do lado do polegar, ulna do lado do mindinho. Tendão dos músculos do antebraço preso na ponta óssea **de dentro** do cotovelo | O músculo engrossa e o tendão fica vermelho nessa ponta |
| 07 ossos | perna no pulo; punho de frente | Osso com casca dura e malha por dentro. A quebra do punho é no **rádio, perto da mão**, lado do polegar | A malha fraca tem buracos maiores; células começam a tapar, devagar. Osso ainda não curado na semana 4 |
| 08 barriga | corte de lado | Ordem, de fora para dentro: pele, gordura de baixo da pele, músculo, gordura de dentro em volta do intestino | A batucada balança; a gordura **de dentro** é a que empurra o músculo |
| 09 coxa | **costas** | Três músculos longos, do osso de sentar até logo abaixo do joelho: um por fora (bíceps femoral) e dois por dentro | Esticam no alongamento; no pique, a fisgada acende no de fora |
| 10 coração | frente | Entre os pulmões, quase no centro, ponta para baixo e para a direita da tela. Quatro câmaras, com os vasos saindo por cima | Bate rápido com a mensagem; o sinal sai do cérebro e chega nele. Desacelera na respiração |
| 11 perna | lado, pedalando; depois dentro da fibra | Quadríceps na frente da coxa, preso na patela. As "usininhas" são mitocôndrias: ovais, com dobras por dentro, **dentro da fibra** do músculo | Poucas e cansadas na ladeira; aparecem mais com o treino. O peptídeo não faz isso na tela, porque em gente não está provado |

## Folha de aprovação, antes de animar

1. Desenhe a peça e monte uma imagem: raio X sobre o personagem, tela cheia, e a peça na posição do movimento.
2. Compare com as referências: lado certo, ordem das camadas, onde prende, proporção.
3. **Mostre ao usuário e espere o ok.** Só depois anime o vídeo.
4. Peça aprovada volta para `base/`, com o nome da parte do corpo, para os próximos.
