# Decupagem: quem aparece em cada plano

Pedido do criador do estilo em 2026-12-19, sobre o vídeo do pote: o personagem apareceu demais, sem cortes de cena, sem raio X mostrando o que acontece dentro do corpo e sem cenas só de explicação. A folha confirmou: Seu Bigode em todos os planos, quase sempre na mesma sala. O músculo se desfazendo virou uma lupa pequena no canto.

## Os quatro tipos

| Tipo | O que é | Exemplo |
|---|---|---|
| `ator` | Personagem vivendo a cena | Ele tenta abrir o pote |
| `explica` | Tela cheia mostrando como funciona, **sem o personagem em pé na sala** | Dentro do braço, fibras do músculo sumindo |
| `detalhe` | Close em objeto, mão ou bicho | A tampa que não gira |
| `lugar` | Outro lugar ou outra pessoa | Laboratório, deserto, mercado |

## Regras

1. **Personagem em 40 a 60% do tempo.** Acima disso o relatório avisa.
2. **Plano novo a cada 2 a 4 s.** Nenhum passa de 5 s. Na referência a média é 2 s.
3. **Frase que explica vira plano `explica`.** Se a fala diz o que acontece dentro do corpo, a câmera entra no corpo e fica lá a frase inteira. Nada de lupa, balão ou ícone flutuando ao lado dele.
4. **A explicação tem ação.** Algo entra, anda, acende, encolhe ou some, na palavra certa. Desenho parado com seta é aula.
5. **Poucos rótulos**, de até três palavras, e só se o desenho não bastar.
6. **Não mais que dois planos seguidos no mesmo cenário e enquadramento.** Repita um cenário só quando a cena volta com outro resultado.
7. **Volte ao personagem depois da explicação**, com a reação dele ao que foi mostrado.
8. **Corpo é diagrama de desenho animado**, sem sangue nem nojo. O caminho mostrado tem que estar certo.
9. **A ação principal fica na área livre do Instagram**: x de 65 a 475, y de 125 a 760. Ver a tabela no `SKILL.md`.

## Entradas

- `corte`: o normal.
- `mergulho`: a câmera acelera para um ponto e corta no auge. Use para entrar no corpo, numa gota ou numa lupa. `x,y` é o ponto na tela.
- `circulo`: abre a partir de um objeto. Bom para mudar de lugar.
- `chicote`: empurra para o lado. Use para contraste ou passagem de tempo.

Duas ou três entradas especiais por vídeo. O resto é corte seco.

## No código

```js
const {planos}=require('./planos.js'),{dentro}=require('./dentro.js')
const pl=planos([
 {i:0, tipo:'ator',   nome:'sofá',      f:(t,le)=>salaComBigode(t,le)},
 {i:9, tipo:'explica',nome:'estômago',  f:(t,le,d,u)=>dentro(t,{cheio:u}), entra:'mergulho', x:270, y:560},
 {i:15,tipo:'lugar',  nome:'laboratório',f:(t,le,d,u)=>laboratorio(t,d)},
],p)
const F=p.liga({cena:pl.cena, sobre, rapido:pl.rapido})
if(process.argv[2]==='planos')pl.relatorio();else if(require.main===module)F.cli()
```

`d` são os segundos desde o começo do plano e `u` vai de 0 a 1. Cada função pinta a tela inteira, inclusive o fundo. `node filme.js planos` lista os planos, os tempos e a divisão.

`dentro.js` traz o corpo em raio X com estômago, intestino, cérebro e mensageiros. Use como padrão de capricho e desenhe outras visões (músculo, gordura, veia, joelho), em vez de repetir sempre a mesma.

## Bicho ou personagem novo

Faça primeiro uma folha só dele: parado, de lado, duas expressões, um movimento e um close. Olhe ampliado e corrija. Precisa ser simpático, reconhecível só pela silhueta e ter peso, piscada e respiração próprios. Não anime a cena antes disso.
