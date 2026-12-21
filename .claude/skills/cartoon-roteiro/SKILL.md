---
name: cartoon-roteiro
description: Escreve ou revisa o roteiro falado de vídeo curto flat cartoon, contado como um caso que a pessoa reconhece, com cenas que dão para animar. Segunda etapa da família cartoon (cartoon-ideias, cartoon-roteiro, cartoon-video). Use quando o usuário escolher uma ideia ou gancho e pedir "monta o roteiro", "roteiro em cima disso", "roteiro de 30 dias", "roteiro estilo thedawgfacts ou backpainacademy", "outro igual ao da corrida", ou quando um roteiro nesse estilo ficou seco ou robotizado. Serve para qualquer marca ou assunto. Não use para ideias soltas (cartoon-ideias), para animar (cartoon-video) nem para vídeo dele falando para a câmera.
---

# Cartoon: roteiro

O roteiro é **uma pessoa contando um caso**, do jeito que contaria para um amigo no bar. A graça visual entra depois, na animação. Se o texto só funciona com o desenho engraçado, ele ainda não está pronto.

Antes de escrever, leia `references/aprovados.md` (pote e lagarto), `references/exemplos-30-dias.md` (corrida) e `references/recusados.md`. Os aprovados são a régua de tom.

## Formatos

- **Pergunta de 30 dias (padrão desde 2026-12-21):** 65 a 80 s. É o formato que ele quer manter. Siga `references/formato-pergunta-peptideo.md`, com o roteiro do fígado e do pudim como régua.
- **História livre:** 45 a 80 s. Vem dos 5 áudios do backpainacademy e do roteiro da corrida, aprovado. Para desafio de 30 dias ou produto com virada, siga `references/formato-30-dias.md`.
- **Curto:** 30 a 40 s, só quando ele pedir. Leia `references/exemplos-curtos.md`. Mesmas regras de tom, menos cenas.

**Os blocos saem do assunto, não de um molde.** Semana um a quatro serve para o que muda com o tempo. Uma curiosidade pede outra ordem. Nunca invente "missão", "desafio" ou "dia um" para preencher espaço.

## Como escrever

**1. Conte em três linhas, sem piada.** Quem é a pessoa, o que ela quer, o que atrapalha, como termina. Se não tiver interesse assim, troque a ideia.

> Pote de azeitona: ele usa a caneta e emagrece feliz. Começa a ficar fraco e passa vergonha na frente da esposa. Descobre que perdeu músculo, passa a pegar peso e consegue abrir o pote.

**2. Ligue as cenas por causa.** Entre uma frase e a outra tem que caber "por isso", "só que" ou "aí". Se só cabe "e também", é lista de piadas: corte ou refaça.

**3. Escreva falando.** Frases que se emendam, com as palavras que ele usaria. Pode ter "aí", "só que", "tá", "pra", "é que". Frase longa e solta soa mais natural que três picadas.

**4. Só então veja a graça.** Ela vem de reconhecer a própria vida. Três ou quatro momentos no vídeo inteiro bastam; o resto conta a história.

## Regras

1. **Reconhecimento ganha de absurdo.** "Com a geladeira aberta, só olhando" é melhor que "o lagarto comendo o seu pudim". Objeto que fala ou bicho que aparece do nada é ideia de animação e não entra na fala.
2. **Apresente antes de usar.** Produto, remédio ou pessoa importante aparece na abertura ou logo depois dela, com motivo.
3. **A explicação responde a uma dúvida que a cena criou.** Primeiro ele não abre o pote, depois se explica por quê. No máximo uma explicação por vídeo, em palavras simples.
4. **Nada de frase de efeito.** Teste: alguém falaria isso em voz alta, sem parecer texto? "Viveu de três garfadas" não. "Dá três garfadas e já tá satisfeito" sim.
5. **Uma cena volta no final com outro resultado.** Plante no começo ou no meio.
6. **"Você", do começo ao fim.**
7. **Número, estudo e promessa só com fonte real**, e o texto não afirma mais do que a fonte. Sem fonte, conte como cena. Sem sermão no roteiro nem na resposta.
8. **Números por extenso**, porque vão para a voz.
9. **Cenas novas.** Não repita as dos exemplos.
10. **Cada cena precisa ser visível**: alguém fazendo algo em algum lugar. Isso é condição, não motivo para pôr piada.

## Revise antes de mostrar

- Leia só a fala, do começo ao fim, sem os títulos. Parece um caso ou uma lista?
- Tire uma frase. Se a história continuar igual, ela sobra.
- Alguém que não sabe nada do assunto entende na primeira vez que ouve?
- Compare com os aprovados. Se está mais picado ou mais "esperto" que eles, reescreva.

Salve em `<cartoon>/roteiros/NN-nome.md` e meça com `python <skill>/scripts/medir.py <arquivo>`. `<cartoon>` é a pasta de trabalho: `cartoon/` na raiz do projeto ou, se ela não existir ali, `~/edicao/cartoon`.


```markdown
# Nome do vídeo
formato: história
status: rascunho

## Roteiro
### Abertura
Texto falado.
### Primeiro mês
Texto falado.

## Fonte
- De onde saiu cada número.
```

Dentro de `## Roteiro` só entra o que será falado: é dali que a `cartoon-video` tira a voz. Não escreva tabela de reações aqui. Ela é feita na etapa do vídeo, depois do texto aprovado; pensar nela antes enche a fala de piada.

## Mostre

O texto corrido na conversa, um roteiro por vez, com o tempo total e mais 2 aberturas. Sem explicar teoria.

- Aprovado: mude para `status: aprovado`, guarde em `references/aprovados.md` com as cenas gastas, atualize o banco de ideias e ofereça montar com a `cartoon-video`.
- Recusado: guarde em `references/recusados.md` com o motivo. Refaça a partir das três linhas, não troque palavras. Se recusar de novo, peça um áudio dele contando o caso e escreva em cima das palavras dele.
