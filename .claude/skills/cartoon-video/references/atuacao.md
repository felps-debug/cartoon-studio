# Atuação

## A curva de velocidade

Medido quadro a quadro no espirro da referência: a cabeça sobe 20 px em 11 quadros, desce 72 px em **2**, volta 23 px e leva uns 10 para se acomodar.

Todo movimento forte segue isso:

1. **Prepara** devagar, no sentido contrário (agacha antes de pular).
2. **Age** em 2 a 4 quadros.
3. **Passa do ponto** e volta.
4. **Acomoda** e fica quieto, só respirando e piscando. Balançar no repouso foi reprovado (2026-12-21).

As molas fazem os passos 3 e 4. O passo 1 é seu: uma pose contrária 0,15 a 0,2 s antes, ou `{ant:.15}`.

## Cada parte no seu tempo

Ordem de chegada: olhos, sobrancelha, quadril, tronco, cabeça, mão esquerda, mão direita. Já está em `mola.js`. Barriga, bigode, cabelo e orelhas do cachorro são massas penduradas: não anime, elas reagem ao corpo.

## Comandos

```js
pose(at(3), {hy:-64, st:.09, ly:-300, ry:-310}, {f:1.35})  // vai para a pose, 35% mais rápido
pose(t, {hy:64}, {g:4700, d:0})    // queda com gravidade
pose(t, {...}, {snap:1})           // corta direto, só em troca de cena
chute(t, 'inc', 400)               // empurrão: a mola quica e volta
cara(t, 'grito', 'n')              // boca e olho
mao(t, 'aberta', 'punho')          // mão esquerda, mão direita
hit(t, 9)                          // tremor da câmera, de 3 (leve) a 13 (tombo)
```

Opções: `f` rapidez, `z` amortecimento (maior quica menos), `d` atraso entre as partes (0 = tudo junto), `ant` recuo.

| Canal | O que é | Faixa útil |
|---|---|---|
| `hy` `hx` | quadril; `hy` positivo desce | -70 pulo, 64 sentado, 85 agachado |
| `st` | esticar (+) e achatar (-) | -.13 a .13 |
| `tl` | inclinação do tronco | -.15 a .15 |
| `cx` `cy` `hr` | cabeça: deslocamento e giro | 26 px, .17 |
| `ht` `hn` | rosto virado e olhando para cima (-) ou baixo (+) | -1 a 1 |
| `lx` `ly` `rx` `ry` | mãos, medidas a partir do quadril | cintura 88,-52; rosto 90,-205; alto 125,-340 |
| `o` `px` `py` | abertura do olho e direção do olhar | `o` .6 tédio, 1.4 susto |
| `sb` `bt` `sa` | sobrancelha: altura, raiva (+) ou tristeza (-), uma só | -18 susto; .48 bravo; -.5 triste |
| `inc` `ve` `dor` `gel` | barriga, vermelhidão, dor na coxa, perna mole | `inc` 0 a 44; resto 0 a 1 |
| `pa` `pr` | abertura dos pés, pé direito levantado | 38 a 62; 0 a 1 |
| `cz` `cX` `cY` | zoom e centro da câmera | 1.14, 270, 470 padrão |
| `qd` `so` | quadro na parede e sofá | com `chute` |
| `dy` `dt` `dn` | cachorro: pulo (-), olhar para o lado, para baixo | `chute` de -240 a -760 |

Bocas: `riso sorriso duvida torta seria triste assobio o grito dente ofega`. Olhos: `n` normal, `zig` dor, `feliz`. Mãos: `punho aberta pinca`.

## Como escrever uma cena

Exemplo do piloto, que é o limite de densidade (não use em toda frase; ver `ritmo-e-gancho.md`). "O celular cai no chão" virou: sorri olhando a tela, leva susto, joga o peso para a esquerda e quase pega, joga para a direita e quase pega de novo, boca aberta vendo cair, fecha os olhos no impacto, cachorro pula, cara triste. Nove reações em 1,5 s.

- O olhar vai antes do corpo. Ele olha para o objeto, depois age.
- Alterne o tamanho: reação pequena, pequena, grande. Tudo grande cansa.
- Um close por ideia (barriga na palavra "bermuda"), depois volta.
- Cena que volta com outro resultado repete o mesmo cenário e enquadramento. Fora isso, varie.
- Estas regras valem para os planos em que ele aparece. Os outros planos estão em `decupagem.md`.
- Continue a pose de um fundo para o outro (agachando na sala, o fundo vira laranja) em vez de cortar.
- Ligue o fim ao começo, para o vídeo recomeçar sem susto.

## Som

Tecido esticando sobe de tom, queda desce de tom, batida fica grave. Voz na frente, música uns 19 dB abaixo, efeitos discretos.
