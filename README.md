# Quiz English4Life

App de exercícios de inglês baseado nas aulas do curso. HTML, CSS e JavaScript puros, sem build e sem
dependências. Nenhuma resposta sai do navegador.

## Como abrir

- **No computador:** duplo clique em `index.html`.
- **No celular:** abra o site publicado e use "Adicionar à tela de início". Depois da primeira visita ele
  também funciona sem internet.

## Telas

| Tela | O que tem |
|---|---|
| Hoje | De 21/12/2026 a 31/01/2027, o treino do dia das férias. Fora disso, a aula mais recente, a revisão do que você mais erra e os cartões que venceram |
| Aulas | Lista com busca por tema. Cada aula tem Praticar no topo, a teoria em seções e o seu desempenho |
| Cartões | Revisão espaçada, 14 baralhos e as atividades em dupla |
| Progresso | Sequência de dias, caderno de erros, temas para reforçar e acerto por aula |
| Ajustes | Tema, meta diária, velocidade dos áudios, cópia do progresso e verificação de aulas novas na pasta do curso |

A rodada em andamento fica salva por 7 dias: dá para sair no meio e continuar depois.

## Como o treino funciona

- **Sem repetição:** cada rodada dá preferência às questões que ainda não apareceram.
- **Errou:** no fim da rodada entra outra questão do mesmo tema (até 3 por rodada). A errada vai para o
  caderno de erros e volta no dia seguinte. Quatro dias depois vem outra do mesmo tema; acertando as duas, sai.
- **Frase inteira se digita.** Quem travar pode abrir a ajuda e montar com as palavras, mas a questão volta
  no dia seguinte.
- **Erro de digitação** ganha um aviso e uma nova chance. Erro de gramática ou em tema de ortografia, não.
- **Velocidade dos áudios:** de 0.5x a 2x, junto dos botões de ouvir e em Ajustes. A escolha fica salva no
  aparelho e vale para todos os áudios. Mudar durante a fala recomeça a frase atual.
- **Em dupla é opcional** no treino das férias: o dia fica completo sem ela, e o calendário marca os dias em que foi feita.
- **Sequência:** terminar qualquer rodada, treino de cartões ou atividade em dupla conta o dia. Cada semana
  tem uma folga; duas faltas seguidas zeram.

## Estrutura

```
Ingles - English4Life/
  lessons/       material de cada aula: lesson_NN_AAAA-MM-DD
  plans/         planos de estudo
  references/    imagens e tabelas avulsas
  quiz-app/
    index.html             página única; lista os arquivos carregados
    css/                   tokens.css (cores, fonte, medidas), base.css, components.css
    data/
      lessons/             lesson-NN.js: teoria e questões de cada aula
      vacation.js          treino das férias, cartões e atividades em dupla
      resources.js         rótulos dos tópicos e links de reforço
    js/
      core/                regras e armazenamento (correção, rodadas, progresso, voz, navegação)
      screens/             uma tela por arquivo
      app.js               inicialização
    fonts/ icons/          fonte Atkinson Hyperlegible Next (licença OFL) e ícones
    tests/validate.js      confere dados e lógica
    tools/publish.js       sobe a versão e publica
    sw.js, manifest.webmanifest   instalação e uso sem internet
```

Os arquivos são scripts comuns, e não módulos ES nem `fetch`, porque o navegador bloqueia os dois quando o
app é aberto com duplo clique.

## Adicionar uma aula

1. Crie `lessons/lesson_15_2027-02-01/` com o material (o nome antigo, `aula_15_01_02_27`, também é aceito).
2. Em Ajustes, use "Verificar pasta do curso" e copie o pedido para o Claude. Ou peça direto:
   "gera os exercícios da aula 15".
3. A aula vira `data/lessons/lesson-15.js`, com `id: "aula15"`, mais uma linha `<script>` no `index.html`.
   Tópicos novos precisam de rótulo e links em `data/resources.js`.
4. Rode a conferência:

```
node tests/validate.js
```

Não mude o `id` das aulas nem as chaves `quizEnglish4Life.*` do localStorage: o progresso salvo depende deles.

### Tipos de questão

| `type` | Campos | Correção |
|---|---|---|
| `mc` | `options`, `answer` | opção igual a `answer` |
| `fill` | `accept: []` | ignora maiúsculas, espaços extras e pontuação final |
| `match` | `pairs: [{ left, right }]` | todas as linhas certas |
| `multi` | `blanks: [{ label, accept }]` | todas as linhas certas |

Use `___` no enunciado para a lacuna: ela aparece marcada e recebe a resposta. `listen` lê uma frase em voz
alta; numa passagem, `audio` no lugar de `text` vira exercício de escuta.

## Publicar

Com as mudanças já em commit:

```
node tools/publish.js minor
```

A versão segue o SemVer (`major.minor.patch`):

| Tipo | Quando | Exemplo |
|---|---|---|
| `patch` | correção | 1.2.3 → 1.2.4 |
| `minor` | aula, exercício ou recurso novo | 1.2.3 → 1.3.0 |
| `major` | reformulação do app, ou mudança que não aproveita o progresso salvo | 1.2.3 → 2.0.0 |

O script roda a conferência, grava a versão em `js/version.js` num commit à parte e faz o `git push`. O site é a
branch `main` no GitHub Pages e atualiza em cerca de 1 minuto.

O rodapé mostra número da versão, data e hash. O hash é o do último commit com mudanças, não o da versão.
Numa cópia local com mudanças ainda não publicadas, o rodapé continua mostrando a última versão publicada.

## Limitações

- O progresso fica no navegador. Para levar a outro aparelho, use Salvar cópia e Restaurar cópia em Ajustes;
  restaurar substitui o que havia, não junta os dois.
- A voz depende das que o aparelho tem instaladas. Chrome e Edge costumam ter as melhores.
- Lembrar a pasta do curso entre visitas só funciona no Chrome e no Edge do computador.
