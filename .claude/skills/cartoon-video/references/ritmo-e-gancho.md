# Ritmo e gancho

Aprovado pelo criador do estilo em 2026-12-21, depois de seis versões do mesmo gancho. Modelo: `exemplos/gancho-lagarto/` (vídeo em `<cartoon>/final/11-gancho-aprovado.mp4`). A outra referência que ele curtiu é o começo de `final/00-piloto-bigode-v2.mp4`.

## Ritmo: uma ação por frase

| Versão | Como era | O que ele disse |
|---|---|---|
| Molas soltas, tudo balançando | movimento sem motivo | "tudo se remexe demais" |
| Uma ação por palavra, 12 em 5 s, voz 25% mais rápida | movimento 10,7 | "ficou rapidão, nem entendi nada" |
| **Uma ação por frase, com pausa para ler, voz 8% mais rápida** | movimento 6,3 e 10% de quadros parados | **aprovado** |

- **Repouso é parado:** só respiração leve e piscada. O motor já vem assim (`CALMO=1` em `mola.js`). Não some balanço em mão, cabeça, legenda ou título.
- **Ação é grande:** corpo inteiro, com preparo, golpe e acomodação. Impacto e zoom só na batida principal da frase.
- **Segure a pose que conta a história** por uns 0,5 s. No aprovado, o garfo trava na frente da boca e nada mais acontece.
- **Entre ações, a câmera só empurra devagar.**
- Faixa de `conferir.py`: movimento de 5,5 a 7,5 e menos de 15% de quadros quase parados. O número aponta problema; quem aprova é ele.

## Abertura padrão: pergunta falada + pista na tela

Definido em 2026-12-21. A voz pergunta "O que acontece com [parte do corpo] se você [ação] por trinta dias?" e, **no mesmo segundo**, a tela já mostra a pista:

- O personagem fazendo a ação da pergunta, desde o quadro 0.
- A parte do corpo citada aberta em raio X **sobre ele**, com o problema visível: fígado amarelado, tendão vermelho, disco apertado.
- No máximo uma etiqueta de até três palavras. Vermelho é problema, verde é melhora.

A pista mostra **onde** acontece e nunca **o que** acontece. O raio X da abertura volta na semana 4, melhor que no começo e sem prometer cura.

## Gancho: os primeiros 7 segundos

1. **Quadro 0 já é a ação no meio**, com o rosto grande. Nada de abertura com objeto girando.
2. **A pessoa se reconhece na primeira frase:** "Você dá duas garfadas, e a fome some." Pergunta morna ("Sabe essas canetas...?") foi reprovada.
3. **Uma coisa por vez na tela**, com o fundo desfocado.
4. **A revelação chega por uma ligação lógica**, nunca só porque estava ao lado.

O texto do gancho é da `cartoon-ideias` e da `cartoon-roteiro`. Se vier fraco, avise antes de animar.

## Transição tem que explicar

Reprovado: a câmera deslizava pela mesa até um lagarto sentado nela ("ficou sem sentido"). Aprovado: a câmera entra no líquido da caneta e sai de dentro da baba do lagarto, no deserto. A cor e a forma iguais dizem "isto veio daquilo".

Antes de escolher a entrada, complete: "A leva a B porque ___". Procure a coisa que existe nos dois lugares (líquido, forma, cor, gesto) e passe por ela.

```js
const {ss,vista,camera,saida}=require('./camera.js')
const CAM=[[0,0,278,402,1.5],[1.2,.16,274,382,1.75]]          // [início, duração, x, y, zoom]
const ENTRA={t:TD,dur:.5,x:128,y:352,z:48}                    // mergulha no visor da caneta
vista(...camera(CAM,t,ENTRA),()=>{ /* cena de saída */ })
vista(...saida(t-SAI,.56,gotaX,gotaY,[282,505,1.12]),()=>{ /* cena de chegada */ })
```

Cubra a troca com a tela cheia da cor comum por 0,2 a 0,5 s.

## Mão segurando objeto

Quatro dedos soltos desenhados por cima do objeto foram apontados por ele como "bugado". Use sempre:

```js
const {segura}=require('./segura.js')
segura(px,py,giro,26,1,()=>g.caneta(0,-58,.9,0)) // px,py = canal da mão; 26 = metade da largura; 1 = braço vem da direita
```

- Desenhe **antes** da mesa quando a mão sobe de trás dela.
- Quem larga um objeto deixa ele apoiado em algum lugar. Nada fica flutuando.
- Amplie os quadros da mão a 480 px ou mais. Na folha pequena o defeito não aparece.

## Voz

- Will, `eleven_multilingual_v2`, já configurado em `voz.py`. No `eleven_v3`, com etiquetas de emoção, ele não reconheceu a voz.
- Aceleração de 1,08 a 1,1. Pausa máxima de uns 0,3 s entre frases.
- Para mais emoção, mexa em pontuação e, com cuidado, em `stability` e `style`. Com .28 e .5 ficou mais expressivo, mas "usa a caneta" saiu embolado, e isso passou para o vídeo aprovado.
- Rode `confere_voz.py` antes de animar.

## Corpo em raio X

Frase que fala do corpo mostra o corpo por dentro (pedido dele). Regras em `decupagem.md` e desenho em `dentro.js`.
