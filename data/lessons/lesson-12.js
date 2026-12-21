// Aula 12 — There is / There are (e there x it, there was / there were, descrever um cômodo).
// Baseado em: lesson_12_2026-11-23 (Murphy, Basic Grammar in Use 3rd ed., unidade 38 "there is / there
// are" — págs. 76-77 — e os links do aux.txt: Test-English "There is, there are / there was, there
// were", Test-English listening A1 "Describing rooms (there is/are, prep. of place)" e ELLLO A1-21
// "There is / There are"). Frases, textos e áudios originais, inspirados nos exercícios da pasta.
// Listening: o áudio é gerado pela voz do navegador (campos `listen` e `audio`), como na aula 8.
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula12",
    label: "Aula 12",
    dateLabel: "23/11/2026",
    folder: "lesson_12_2026-11-23",

    theory: {
      title: "There is / There are (há, tem, existe)",
      explanation:
        "Usamos there is / there are para dizer que algo EXISTE ou ESTÁ em algum lugar — é o \"tem\" / \"há\" " +
        "do português: \"Tem um banco aqui perto\" = \"There's a bank near here\" (nunca \"Have a bank near here\"). " +
        "There is (there's) vai com singular e com incontáveis (water, money, traffic, snow); there are vai com plural. " +
        "Na negativa: there isn't / there aren't (geralmente com any: \"There aren't any chairs\"). " +
        "Na pergunta, there troca de lugar com o verbo: Is there...? / Are there...? — e a resposta curta repete: " +
        "\"Yes, there is.\" / \"No, there aren't.\" Para quantidade: \"How many ... are there?\". " +
        "There x it: there apresenta algo pela PRIMEIRA vez; it fala de algo que já foi mencionado " +
        "(\"There's a book on the table. It's interesting.\"). No passado: there was (singular) / there were (plural).",
      table: {
        title: "Colinha: there is / there are",
        headers: ["Afirmativa", "Negativa", "Pergunta", "Resposta curta"],
        rows: [
          { label: "Singular / incontável", cells: ["There is (there's)", "There isn't (there's not)", "Is there...?", "Yes, there is. / No, there isn't."] },
          { label: "Plural", cells: ["There are", "There aren't", "Are there...?", "Yes, there are. / No, there aren't."] },
          { label: "Passado — singular", cells: ["There was", "There wasn't", "Was there...?", "Yes, there was. / No, there wasn't."] },
          { label: "Passado — plural", cells: ["There were", "There weren't", "Were there...?", "Yes, there were. / No, there weren't."] }
        ],
        note:
          "Resposta curta afirmativa NUNCA contrai: \"Yes, there is.\" ✓ — \"Yes, there's.\" ✗. " +
          "Primeira menção → there; já mencionado → it (\"There's a train at 10:30. It's a fast train.\")."
      },
      examples: [
        { en: "There's a man on the roof.", pt: "Tem um homem no telhado." },
        { en: "There are seven days in a week.", pt: "Há sete dias numa semana (plural → are)." },
        { en: "Is there a pharmacy near here?", pt: "Tem uma farmácia aqui perto? (nunca \"Have a pharmacy...?\")" },
        { en: "Yes, there is. / No, there isn't.", pt: "Tem, sim. / Não, não tem." },
        { en: "There isn't any milk in the fridge.", pt: "Não tem leite na geladeira (incontável → isn't)." },
        { en: "There aren't many people here today.", pt: "Não tem muita gente aqui hoje." },
        { en: "How many players are there on a soccer team?", pt: "Quantos jogadores tem num time de futebol?" },
        { en: "There's nothing on TV tonight.", pt: "Não tem nada na TV hoje à noite (nothing + is afirmativo)." },
        { en: "There's a book on the table. It's very good.", pt: "Tem um livro na mesa. Ele é muito bom (there apresenta; it retoma)." },
        { en: "There were a lot of people at the party.", pt: "Tinha muita gente na festa (passado plural)." }
      ],
      tips: [
        "\"Tem\" de existir é THERE IS/ARE, não HAVE: \"Tem um mercado na esquina\" = \"There's a market on the corner.\" Have é ter = possuir (\"I have a car\").",
        "Olhe a palavra logo depois: singular ou incontável → is; plural → are. \"There's a lot of traffic\" (traffic é incontável), mas \"There are a lot of cars\".",
        "Na pergunta, inverta: There is → Is there? / There are → Are there? E responda curto repetindo: \"Yes, there are.\"",
        "Negativa costuma vir com any: \"There isn't any sugar\", \"There aren't any chairs\". Com nothing/nobody/nowhere o verbo fica afirmativo: \"There's nowhere to sit.\"",
        "There ou it? Se é a primeira vez que você fala da coisa → there. Se já falou e está descrevendo → it. \"What's that noise?\" — \"It's a train.\" (a coisa já existe na conversa).",
        "Não confunda there (há/lá), their (deles/delas) e they're (they are): \"There are two kids. Their dog is outside. They're playing.\"",
        "Descrevendo um cômodo, there is/are vem com preposições de lugar: in, on, under, next to, between, behind, in front of, opposite."
      ]
    },

    questions: [
      // ---------- there is x there are (concordância) ----------
      {
        id: "a12-mc-1",
        type: "mc",
        topic: "there-is-are",
        prompt: "___ a big tree in the yard.",
        options: ["There's", "There are", "It's"],
        answer: "There's",
        explanation: "a big tree = singular, e é a primeira vez que falamos dela → There's (There is)."
      },
      {
        id: "a12-mc-2",
        type: "mc",
        topic: "there-is-are",
        prompt: "___ some big trees in the yard.",
        options: ["There are", "There is", "They are"],
        answer: "There are",
        explanation: "some big trees = plural → There are."
      },
      {
        id: "a12-mc-3",
        type: "mc",
        topic: "there-is-are",
        prompt: "___ a lot of traffic on this road in the morning.",
        options: ["There's", "There are", "Have"],
        answer: "There's",
        explanation: "traffic é incontável (não tem plural) → There's, mesmo com \"a lot of\"."
      },
      {
        id: "a12-mc-4",
        type: "mc",
        topic: "there-is-are",
        prompt: "___ a lot of accidents on this road.",
        options: ["There are", "There's", "It has"],
        answer: "There are",
        explanation: "accidents é plural → There are. O que manda é a palavra depois de \"a lot of\"."
      },
      {
        id: "a12-mc-5",
        type: "mc",
        topic: "there-is-are",
        prompt: "Look! ___ a photo of your brother in the newspaper!",
        options: ["There's", "There are", "Is there"],
        answer: "There's",
        explanation: "Afirmativa, singular (a photo) → There's."
      },
      {
        id: "a12-fill-1",
        type: "fill",
        topic: "there-is-are",
        prompt: "Complete com there is ou there are: \"___ five people in my family: my parents, my two sisters and me.\"",
        accept: ["there are"],
        explanation: "five people = plural → There are."
      },
      {
        id: "a12-fill-2",
        type: "fill",
        topic: "there-is-are",
        prompt: "Complete com there is ou there are: \"___ some money in my wallet.\"",
        accept: ["there is", "there's"],
        explanation: "money é incontável → There is (there's). \"Some\" não deixa a frase no plural."
      },
      {
        id: "a12-fill-3",
        type: "fill",
        topic: "there-is-are",
        prompt: "Complete com there is ou there are: \"___ two bathrooms in our new flat.\"",
        accept: ["there are"],
        explanation: "two bathrooms = plural → There are."
      },
      {
        id: "a12-mc-6",
        type: "mc",
        topic: "there-is-are",
        prompt: "Qual frase está correta?",
        options: [
          "There's some water in the bottle.",
          "There are some water in the bottle.",
          "There's some waters in the bottle."
        ],
        answer: "There's some water in the bottle.",
        explanation: "water é incontável: não vai para o plural e usa There's."
      },

      // ---------- "tem" = there is, não have ----------
      {
        id: "a12-mc-7",
        type: "mc",
        topic: "there-vs-have",
        prompt: "Como dizer \"Tem um banco aqui perto?\"",
        options: ["Is there a bank near here?", "Have a bank near here?", "Has a bank near here?"],
        answer: "Is there a bank near here?",
        explanation: "\"Tem\" no sentido de existir = there is. Have é ter/possuir (alguém tem algo)."
      },
      {
        id: "a12-mc-8",
        type: "mc",
        topic: "there-vs-have",
        prompt: "Como dizer \"Não tem ninguém em casa.\"",
        options: ["There's nobody at home.", "Don't have nobody at home.", "It hasn't anybody at home."],
        answer: "There's nobody at home.",
        explanation: "Existência → there is. E nobody já é negativo, então o verbo fica afirmativo (There's nobody)."
      },
      {
        id: "a12-mc-9",
        type: "mc",
        topic: "there-vs-have",
        prompt: "Qual frase usa \"have\" do jeito certo?",
        options: [
          "My town has a beautiful park.",
          "Have a beautiful park in my town.",
          "In my town have a beautiful park."
        ],
        answer: "My town has a beautiful park.",
        explanation: "Have/has precisa de um sujeito que possui (My town has...). Sem sujeito, o certo é \"There's a beautiful park in my town\"."
      },
      {
        id: "a12-fill-4",
        type: "fill",
        topic: "there-vs-have",
        prompt: "Traduza para o inglês: \"Tem muitos restaurantes na minha rua.\"",
        accept: [
          "there are a lot of restaurants on my street",
          "there are a lot of restaurants in my street",
          "there are many restaurants on my street",
          "there are many restaurants in my street",
          "there are lots of restaurants on my street",
          "there are lots of restaurants in my street"
        ],
        explanation: "Tem (existe) + plural → There are a lot of / many restaurants on (ou in) my street."
      },
      {
        id: "a12-fill-5",
        type: "fill",
        topic: "there-vs-have",
        prompt: "Corrija a frase (escreva a frase inteira certa): \"Have a cat on the roof!\"",
        accept: ["there's a cat on the roof", "there is a cat on the roof"],
        explanation: "\"Tem um gato no telhado\" fala de existência → There's a cat on the roof!"
      },

      // ---------- negativa ----------
      {
        id: "a12-mc-10",
        type: "mc",
        topic: "there-negative",
        prompt: "We can't go skiing. ___ any snow.",
        options: ["There isn't", "There aren't", "It isn't"],
        answer: "There isn't",
        explanation: "snow é incontável → There isn't any snow."
      },
      {
        id: "a12-mc-11",
        type: "mc",
        topic: "there-negative",
        prompt: "This restaurant is very quiet. ___ many people here.",
        options: ["There aren't", "There isn't", "They aren't"],
        answer: "There aren't",
        explanation: "people é plural → There aren't many people."
      },
      {
        id: "a12-fill-6",
        type: "fill",
        topic: "there-negative",
        prompt: "Springfield isn't an old town. ___ any old buildings. (negativa)",
        accept: ["there aren't", "there are not"],
        explanation: "old buildings = plural, negativa → There aren't."
      },
      {
        id: "a12-fill-7",
        type: "fill",
        topic: "there-negative",
        prompt: "The road is usually very quiet. ___ much traffic. (negativa)",
        accept: ["there isn't", "there is not", "there's not"],
        explanation: "traffic é incontável → There isn't much traffic."
      },
      {
        id: "a12-multi-1",
        type: "multi",
        topic: "there-negative",
        prompt: "Complete: \"___ nowhere to sit down. ___ any chairs.\"",
        blanks: [
          { label: "1ª lacuna (nowhere já é negativo)", accept: ["there's", "there is"] },
          { label: "2ª lacuna (chairs = plural, negativa)", accept: ["there aren't", "there are not"] }
        ],
        explanation: "Com nowhere o verbo fica afirmativo (There's nowhere). Depois, plural na negativa → There aren't any chairs."
      },
      {
        id: "a12-mc-12",
        type: "mc",
        topic: "there-negative",
        prompt: "Qual frase está correta?",
        options: [
          "There's nothing in the fridge.",
          "There isn't nothing in the fridge.",
          "There's not anything nothing in the fridge."
        ],
        answer: "There's nothing in the fridge.",
        explanation: "nothing já é negativo → verbo afirmativo (There's nothing). Ou: \"There isn't anything in the fridge\"."
      },
      {
        id: "a12-fill-8",
        type: "fill",
        topic: "there-negative",
        prompt: "Reescreva com nothing: \"There isn't anything good on TV tonight.\" → \"There's ___ good on TV tonight.\"",
        accept: ["nothing"],
        explanation: "isn't anything = is nothing. Os dois querem dizer \"não tem nada\"."
      },

      // ---------- perguntas e respostas curtas ----------
      {
        id: "a12-mc-13",
        type: "mc",
        topic: "there-question",
        prompt: "\"Excuse me, ___ a hotel near here?\" \"Yes, at the end of the block.\"",
        options: ["is there", "there is", "are there"],
        answer: "is there",
        explanation: "Pergunta → inverte: Is there + singular (a hotel)."
      },
      {
        id: "a12-mc-14",
        type: "mc",
        topic: "there-question",
        prompt: "\"___ any restaurants near here?\" \"No, there aren't.\"",
        options: ["Are there", "Is there", "Have"],
        answer: "Are there",
        explanation: "Pergunta + plural (restaurants) → Are there any...?"
      },
      {
        id: "a12-fill-9",
        type: "fill",
        topic: "there-question",
        prompt: "\"How many students ___ in the class?\" \"Twenty.\" (pergunta, plural)",
        accept: ["are there"],
        explanation: "How many + plural + are there? → \"How many students are there in the class?\""
      },
      {
        id: "a12-fill-10",
        type: "fill",
        topic: "there-question",
        prompt: "\"___ a bus from downtown to the airport?\" \"Yes, every 20 minutes.\"",
        accept: ["is there"],
        explanation: "Pergunta + singular (a bus) → Is there...?"
      },
      {
        id: "a12-fill-11",
        type: "fill",
        topic: "there-question",
        prompt: "\"___ any problems?\" \"No, everything is OK.\"",
        accept: ["are there"],
        explanation: "problems = plural → Are there any problems?"
      },
      {
        id: "a12-mc-15",
        type: "mc",
        topic: "there-question",
        prompt: "\"Is there a pharmacy in this mall?\" — resposta curta afirmativa:",
        options: ["Yes, there is.", "Yes, there's.", "Yes, it is."],
        answer: "Yes, there is.",
        explanation: "Resposta curta afirmativa nunca contrai: \"Yes, there is.\" (\"Yes, there's\" está errado)."
      },
      {
        id: "a12-mc-16",
        type: "mc",
        topic: "there-question",
        prompt: "\"Are there any eggs?\" — resposta curta negativa:",
        options: ["No, there aren't.", "No, there isn't.", "No, they don't."],
        answer: "No, there aren't.",
        explanation: "A pergunta foi com are (plural) → No, there aren't."
      },
      {
        id: "a12-mc-17",
        type: "mc",
        topic: "there-question",
        prompt: "Coloque na ordem certa: (there / how many / are / planets / in the solar system)?",
        options: [
          "How many planets are there in the solar system?",
          "How many planets there are in the solar system?",
          "How many there are planets in the solar system?"
        ],
        answer: "How many planets are there in the solar system?",
        explanation: "How many + substantivo + are there + resto? Na pergunta, are vem ANTES de there."
      },
      {
        id: "a12-multi-2",
        type: "multi",
        topic: "there-question",
        prompt: "Complete o diálogo na recepção do hotel:",
        blanks: [
          { label: "A: \"___ a gym in the hotel?\"", accept: ["is there"] },
          { label: "B: \"Yes, ___. It's on the second floor.\" (resposta curta)", accept: ["there is"] },
          { label: "A: \"And ___ any good restaurants near here?\"", accept: ["are there"] },
          { label: "B: \"Yes, ___ two on this street.\"", accept: ["there are"] }
        ],
        explanation: "Pergunta inverte (Is there / Are there); resposta curta sem contração (Yes, there is); afirmativa plural → There are."
      },

      // ---------- Exercício 38.4: fatos com There are ----------
      {
        id: "a12-match-1",
        type: "match",
        topic: "there-is-are",
        prompt: "Ligue para formar frases verdadeiras com \"There are...\":",
        pairs: [
          { left: "There are ___ days in a week.", right: "seven" },
          { left: "There are ___ letters in the English alphabet.", right: "twenty-six" },
          { left: "There are ___ days in September.", right: "thirty" },
          { left: "There are ___ states in the United States.", right: "fifty" },
          { left: "There are ___ planets in the solar system.", right: "eight" },
          { left: "There are ___ players on a basketball team.", right: "five" }
        ],
        explanation: "Fatos do exercício 38.4 do Murphy. Repare que todos usam There ARE porque o número é maior que um."
      },
      {
        id: "a12-fill-12",
        type: "fill",
        topic: "there-is-are",
        prompt: "Escreva a frase completa: (26 / letters / the English alphabet)",
        accept: [
          "there are twenty-six letters in the english alphabet",
          "there are twenty six letters in the english alphabet",
          "there are 26 letters in the english alphabet"
        ],
        explanation: "There are + número + substantivo + in + lugar → There are twenty-six letters in the English alphabet."
      },
      {
        id: "a12-mc-18",
        type: "mc",
        topic: "there-question",
        prompt: "Como perguntar \"Quantos jogadores tem num time de futebol?\"",
        options: [
          "How many players are there on a soccer team?",
          "How many players have on a soccer team?",
          "How many players there are on a soccer team?"
        ],
        answer: "How many players are there on a soccer team?",
        explanation: "\"Tem\" de quantidade → How many ... are there? (nunca \"have\")."
      },

      // ---------- Springfield (38.1) ----------
      {
        id: "a12-multi-3",
        type: "multi",
        topic: "there-negative",
        prompt: "Springfield é uma cidade pequena. Escreva com There is / There are / There isn't / There aren't (só o começo):",
        blanks: [
          { label: "a hospital? Yes → \"___ a hospital.\"", accept: ["there is", "there's"] },
          { label: "a swimming pool? No → \"___ a swimming pool.\"", accept: ["there isn't", "there is not", "there's not"] },
          { label: "any movie theaters? Yes (two) → \"___ two movie theaters.\"", accept: ["there are"] },
          { label: "any big hotels? No → \"___ any big hotels.\"", accept: ["there aren't", "there are not"] }
        ],
        explanation: "Singular → is / isn't; plural → are / aren't. Na negativa do plural, any: \"There aren't any big hotels.\""
      },

      // ---------- there x it ----------
      {
        id: "a12-mc-19",
        type: "mc",
        topic: "there-vs-it",
        prompt: "___ a book on the table.",
        options: ["There's", "It's", "Its"],
        answer: "There's",
        explanation: "Primeira menção do livro (dizendo que ele existe ali) → There's. \"It's a book on the table\" está errado."
      },
      {
        id: "a12-mc-20",
        type: "mc",
        topic: "there-vs-it",
        prompt: "I like this book. ___ interesting.",
        options: ["It's", "There's", "There are"],
        answer: "It's",
        explanation: "\"This book\" já foi mencionado; agora estamos descrevendo → It's (it = this book)."
      },
      {
        id: "a12-mc-21",
        type: "mc",
        topic: "there-vs-it",
        prompt: "\"What's that noise?\" \"___ a train.\"",
        options: ["It's", "There's", "There is"],
        answer: "It's",
        explanation: "O barulho já existe na conversa (that noise); estamos dizendo o que ele é → It's."
      },
      {
        id: "a12-multi-4",
        type: "multi",
        topic: "there-vs-it",
        prompt: "Complete com there's / is there / it's / is it:",
        blanks: [
          { label: "\"___ a flight at 10:30.\"", accept: ["there's", "there is"] },
          { label: "\"___ a nonstop flight?\" (o voo das 10:30)", accept: ["is it"] },
          { label: "\"I'm not going to buy this shirt. ___ too expensive.\"", accept: ["it's", "it is"] },
          { label: "\"What's wrong?\" \"___ something in my eye.\"", accept: ["there's", "there is"] }
        ],
        explanation: "Apresentar algo novo → there's / is there. Falar de algo já mencionado (o voo, a camisa) → it's / is it."
      },
      {
        id: "a12-multi-5",
        type: "multi",
        topic: "there-vs-it",
        prompt: "Complete com there's / is there / it's / is it:",
        blanks: [
          { label: "\"___ a red car outside your house.\"", accept: ["there's", "there is"] },
          { label: "\"___ yours?\" (o carro vermelho)", accept: ["is it"] },
          { label: "\"___ anything good on TV tonight?\"", accept: ["is there"] },
          { label: "\"Yes, ___ a movie at 8:00.\"", accept: ["there's", "there is"] }
        ],
        explanation: "O carro aparece pela 1ª vez → There's; depois é retomado → Is it yours? Perguntar se existe algo → Is there...?"
      },
      {
        id: "a12-fill-13",
        type: "fill",
        topic: "there-vs-it",
        prompt: "\"What's that building?\" \"___ a school.\" (there's ou it's)",
        accept: ["it's", "it is"],
        explanation: "\"That building\" já está na conversa; dizemos o que ele é → It's a school."
      },
      {
        id: "a12-fill-14",
        type: "fill",
        topic: "there-vs-it",
        prompt: "\"___ a restaurant in this hotel?\" \"No, I'm afraid not.\" (is there ou is it)",
        accept: ["is there"],
        explanation: "Perguntamos se EXISTE um restaurante → Is there...?"
      },
      {
        id: "a12-mc-22",
        type: "mc",
        topic: "there-vs-it",
        prompt: "There's a lot of salt in this soup. I don't like this soup. ___ too salty.",
        options: ["It's", "There's", "There is"],
        answer: "It's",
        explanation: "\"This soup\" já foi mencionada e estamos descrevendo → It's too salty."
      },
      {
        id: "a12-mc-23",
        type: "mc",
        topic: "there-vs-it",
        prompt: "Escolha a dupla certa: \"___ a new café on my street. ___ really cheap.\"",
        options: ["There's / It's", "It's / There's", "There's / There's"],
        answer: "There's / It's",
        explanation: "1ª menção → There's a new café. Depois, descrevendo o café → It's really cheap."
      },
      {
        id: "a12-mc-24",
        type: "mc",
        topic: "there-vs-it",
        prompt: "\"___ cold today. Take a jacket.\"",
        options: ["It's", "There's", "There is"],
        answer: "It's",
        explanation: "Tempo/clima usa it: It's cold, It's raining, It's late."
      },
      {
        id: "a12-mc-25",
        type: "mc",
        topic: "there-vs-it",
        prompt: "Complete: \"___ are two kids in the garden. ___ dog is with them. ___ playing football.\"",
        options: ["There / Their / They're", "Their / There / They're", "They're / Their / There"],
        answer: "There / Their / They're",
        explanation: "There are = há/tem; their = deles (possessivo); they're = they are."
      },

      // ---------- descrever um cômodo (preposições de lugar) ----------
      {
        id: "a12-mc-26",
        type: "mc",
        topic: "there-prepositions",
        prompt: "There's a cat ___ the bed. (embaixo da cama)",
        options: ["under", "on", "between"],
        answer: "under",
        explanation: "under = embaixo de. On = em cima de."
      },
      {
        id: "a12-mc-27",
        type: "mc",
        topic: "there-prepositions",
        prompt: "There's a lamp ___ the sofa and the armchair. (entre os dois)",
        options: ["between", "next", "in front"],
        answer: "between",
        explanation: "between = entre (duas coisas). Next e in front sozinhos ficam incompletos (next to, in front of)."
      },
      {
        id: "a12-fill-15",
        type: "fill",
        topic: "there-prepositions",
        prompt: "Complete com a preposição (duas palavras): \"There's a small table ___ the bed.\" (ao lado da cama)",
        accept: ["next to", "beside"],
        explanation: "ao lado de = next to (ou beside)."
      },
      {
        id: "a12-fill-16",
        type: "fill",
        topic: "there-prepositions",
        prompt: "Complete com a preposição (duas palavras): \"There's a TV ___ the sofa.\" (na frente do sofá)",
        accept: ["in front of"],
        explanation: "na frente de = in front of. Atrás de = behind."
      },
      {
        id: "a12-match-2",
        type: "match",
        topic: "there-prepositions",
        prompt: "Ligue cada preposição de lugar ao significado:",
        pairs: [
          { left: "on", right: "em cima de" },
          { left: "under", right: "embaixo de" },
          { left: "next to", right: "ao lado de" },
          { left: "between", right: "entre" },
          { left: "behind", right: "atrás de" },
          { left: "in front of", right: "na frente de" },
          { left: "opposite", right: "em frente a (do outro lado)" }
        ],
        explanation: "in front of = bem na frente; opposite = de frente, do outro lado (da rua, da mesa)."
      },
      {
        id: "a12-multi-6",
        type: "multi",
        topic: "there-prepositions",
        prompt: "Descrevendo o quarto da Ana. Complete com is ou are:",
        blanks: [
          { label: "\"There ___ a big window behind the bed.\"", accept: ["is"] },
          { label: "\"There ___ two pillows on the bed.\"", accept: ["are"] },
          { label: "\"There ___ some books on the shelf.\"", accept: ["are"] },
          { label: "\"There ___ a rug on the floor.\"", accept: ["is"] },
          { label: "\"There ___ any posters on the wall.\" (negativa)", accept: ["aren't", "are not"] }
        ],
        explanation: "window, rug = singular → is. pillows, books, posters = plural → are / aren't."
      },

      // ---------- there was / there were ----------
      {
        id: "a12-mc-28",
        type: "mc",
        topic: "there-was-were",
        prompt: "___ a lot of people at the party last night.",
        options: ["There were", "There was", "There are"],
        answer: "There were",
        explanation: "Passado (last night) + plural (people) → There were."
      },
      {
        id: "a12-mc-29",
        type: "mc",
        topic: "there-was-were",
        prompt: "___ a good film on TV yesterday.",
        options: ["There was", "There were", "It was"],
        answer: "There was",
        explanation: "Passado + singular (a good film), primeira menção → There was."
      },
      {
        id: "a12-fill-17",
        type: "fill",
        topic: "there-was-were",
        prompt: "Passe para o passado: \"There isn't any milk.\" → \"___ any milk.\"",
        accept: ["there wasn't", "there was not"],
        explanation: "isn't → wasn't (singular/incontável)."
      },
      {
        id: "a12-fill-18",
        type: "fill",
        topic: "there-was-were",
        prompt: "Passe para o passado: \"Are there any messages for me?\" → \"___ any messages for me?\"",
        accept: ["were there"],
        explanation: "Are there → Were there (plural, pergunta)."
      },
      {
        id: "a12-mc-30",
        type: "mc",
        topic: "there-was-were",
        prompt: "\"Was there a lot of traffic?\" — resposta curta negativa:",
        options: ["No, there wasn't.", "No, there weren't.", "No, it wasn't."],
        answer: "No, there wasn't.",
        explanation: "A pergunta usa was (traffic é incontável) → No, there wasn't."
      },
      {
        id: "a12-mc-31",
        type: "mc",
        topic: "there-was-were",
        prompt: "Como dizer \"Tinha muita gente no show.\"",
        options: [
          "There were a lot of people at the concert.",
          "Had a lot of people at the concert.",
          "There was a lot of people at the concert."
        ],
        answer: "There were a lot of people at the concert.",
        explanation: "\"Tinha\" de existir no passado = there was/were; people é plural → There were."
      },

      // ---------- achar o erro ----------
      {
        id: "a12-mc-32",
        type: "mc",
        topic: "there-error",
        prompt: "Corrija: \"There is many people in the street.\"",
        options: [
          "There are many people in the street.",
          "There is many peoples in the street.",
          "It has many people in the street."
        ],
        answer: "There are many people in the street.",
        explanation: "people é plural (sem -s) → There are."
      },
      {
        id: "a12-mc-33",
        type: "mc",
        topic: "there-error",
        prompt: "Corrija: \"It's a supermarket on the corner.\" (querendo dizer que existe um mercado ali)",
        options: [
          "There's a supermarket on the corner.",
          "Its a supermarket on the corner.",
          "Has a supermarket on the corner."
        ],
        answer: "There's a supermarket on the corner.",
        explanation: "Dizer que algo existe num lugar → There's. It's seria descrever algo já mencionado."
      },
      {
        id: "a12-fill-19",
        type: "fill",
        topic: "there-error",
        prompt: "Corrija a palavra errada (escreva só a palavra certa): \"Are there a post office near here?\"",
        accept: ["is"],
        explanation: "a post office = singular → Is there a post office near here?"
      },
      {
        id: "a12-fill-20",
        type: "fill",
        topic: "there-error",
        prompt: "Corrija a resposta (escreva a resposta curta certa): \"Is there a lift?\" \"Yes, there's.\"",
        accept: ["yes, there is", "yes there is"],
        explanation: "Resposta curta afirmativa não contrai → Yes, there is."
      },
      {
        id: "a12-mc-34",
        type: "mc",
        topic: "there-error",
        prompt: "Qual frase está ERRADA?",
        options: [
          "There are a lot of sugar in this coffee.",
          "There's a lot of sugar in this coffee.",
          "There are a lot of cups on the table."
        ],
        answer: "There are a lot of sugar in this coffee.",
        explanation: "sugar é incontável → There's a lot of sugar. \"Cups\" é plural, então \"There are a lot of cups\" está certo."
      },
      {
        id: "a12-fill-21",
        type: "fill",
        topic: "there-error",
        prompt: "Corrija a palavra errada (escreva só a palavra certa): \"There isn't nobody in the office.\"",
        accept: ["anybody", "anyone", "is", "'s"],
        explanation: "isn't + nobody = dupla negativa. Duas correções valem: trocar nobody → anybody/anyone (\"There isn't anybody\") ou trocar isn't → is (\"There is nobody\")."
      },

      // ---------- tradução ----------
      {
        id: "a12-fill-22",
        type: "fill",
        topic: "there-vs-have",
        prompt: "Traduza: \"Tem algum problema?\"",
        accept: ["is there a problem", "are there any problems", "is there any problem"],
        explanation: "Pergunta de existência → Is there a problem? / Are there any problems?"
      },
      {
        id: "a12-mc-35",
        type: "mc",
        topic: "there-vs-have",
        prompt: "\"There's nothing on TV tonight\" quer dizer:",
        options: [
          "Não tem nada (bom) na TV hoje à noite.",
          "Não tem TV hoje à noite.",
          "Tem alguma coisa na TV hoje à noite."
        ],
        answer: "Não tem nada (bom) na TV hoje à noite.",
        explanation: "There's nothing = não tem nada. A frase vem do Murphy (unid. 38)."
      },

      // ---------- Listening: frases curtas ----------
      {
        id: "a12-l-1",
        type: "mc",
        topic: "listening-there",
        listen: "There are two beds in my room, and there's a small desk next to the window.",
        prompt: "Ouça. Onde fica a escrivaninha?",
        options: ["Ao lado da janela", "Entre as camas", "Embaixo da janela"],
        answer: "Ao lado da janela",
        explanation: "\"There's a small desk next to the window\" — next to = ao lado de."
      },
      {
        id: "a12-l-2",
        type: "mc",
        topic: "listening-there",
        listen: "Is there a bank near here? No, there isn't, but there's an ATM in the supermarket.",
        prompt: "Ouça. O que existe perto dali?",
        options: ["Um caixa eletrônico no supermercado", "Um banco no fim da rua", "Nada"],
        answer: "Um caixa eletrônico no supermercado",
        explanation: "\"No, there isn't [a bank], but there's an ATM in the supermarket.\""
      },
      {
        id: "a12-l-3",
        type: "mc",
        topic: "listening-there",
        listen: "There aren't any chairs in the kitchen, so we eat in the living room.",
        prompt: "Ouça. Por que eles comem na sala?",
        options: ["Porque não tem cadeiras na cozinha", "Porque a cozinha é pequena", "Porque tem uma TV na sala"],
        answer: "Porque não tem cadeiras na cozinha",
        explanation: "\"There aren't any chairs in the kitchen\" = não tem nenhuma cadeira na cozinha."
      },
      {
        id: "a12-l-4",
        type: "fill",
        topic: "listening-there",
        listen: "How many students are there in your class? There are fifteen.",
        prompt: "Ouça. Quantos alunos tem na turma? (escreva o número em algarismos)",
        accept: ["15", "fifteen"],
        explanation: "\"There are fifteen\" = tem quinze."
      }
    ],

    passages: [
      {
        id: "a12-passage-1",
        title: "O bairro novo do Rafael",
        text:
          "Rafael moved to a new neighbourhood last month. It's quiet, but there are a lot of useful places. " +
          "There's a small supermarket on his street, and there are two bakeries near the bus stop. " +
          "There isn't a gym, so he goes running in the park. The park is great: there's a lake in the middle " +
          "and there are a lot of trees. Is there a cinema? No, there isn't — the nearest one is downtown. " +
          "In his old neighbourhood there was a lot of traffic and there weren't any parks. " +
          "\"Here there's nothing to complain about,\" he says.",
        questions: [
          {
            id: "a12-r-1",
            type: "mc",
            topic: "reading-there",
            prompt: "Where are the bakeries?",
            options: ["Near the bus stop.", "On his street.", "In the park."],
            answer: "Near the bus stop.",
            explanation: "\"There are two bakeries near the bus stop.\""
          },
          {
            id: "a12-r-2",
            type: "mc",
            topic: "reading-there",
            prompt: "Why does Rafael go running in the park?",
            options: ["Because there isn't a gym.", "Because there's a lake.", "Because the gym is downtown."],
            answer: "Because there isn't a gym.",
            explanation: "\"There isn't a gym, so he goes running in the park.\""
          },
          {
            id: "a12-r-3",
            type: "fill",
            topic: "reading-there",
            prompt: "Complete com palavras do texto: \"___ a cinema?\" \"No, there isn't.\"",
            accept: ["is there"],
            explanation: "Pergunta + singular → Is there a cinema?"
          },
          {
            id: "a12-r-4",
            type: "mc",
            topic: "reading-there",
            prompt: "What was his old neighbourhood like?",
            options: [
              "There was a lot of traffic and there weren't any parks.",
              "There were a lot of parks and there wasn't any traffic.",
              "There was a big lake and a cinema."
            ],
            answer: "There was a lot of traffic and there weren't any parks.",
            explanation: "No passado: \"there was a lot of traffic and there weren't any parks\"."
          },
          {
            id: "a12-r-5",
            type: "mc",
            topic: "reading-there",
            prompt: "In the first sentence, \"It's quiet\" — what does \"it\" mean?",
            options: ["The new neighbourhood.", "The supermarket.", "The park."],
            answer: "The new neighbourhood.",
            explanation: "It retoma algo já mencionado: \"a new neighbourhood\" → It's quiet."
          }
        ]
      },
      {
        id: "a12-passage-2",
        title: "Listening: Describing a room (Júlia mostra o apartamento)",
        audio:
          "Júlia: Come in! This is the living room. It's small, but it's very bright. " +
          "Marcos: It's nice! Is there a TV? " +
          "Júlia: Yes, there is. It's on the wall, opposite the sofa. " +
          "Marcos: And what's that next to the window? " +
          "Júlia: It's a plant. There are three plants in this room, actually. " +
          "Marcos: Are there any chairs? " +
          "Júlia: No, there aren't. There's only the sofa and a big cushion on the floor. " +
          "Marcos: And the books? " +
          "Júlia: They're on the shelf, behind the door.",
        questions: [
          {
            id: "a12-lp-1",
            type: "mc",
            topic: "listening-there",
            prompt: "Where is the TV?",
            options: ["On the wall, opposite the sofa.", "Next to the window.", "Behind the door."],
            answer: "On the wall, opposite the sofa.",
            explanation: "\"It's on the wall, opposite the sofa.\""
          },
          {
            id: "a12-lp-2",
            type: "fill",
            topic: "listening-there",
            prompt: "How many plants are there in the room? (escreva o número em algarismos)",
            accept: ["3", "three"],
            explanation: "\"There are three plants in this room.\""
          },
          {
            id: "a12-lp-3",
            type: "mc",
            topic: "listening-there",
            prompt: "Are there any chairs?",
            options: ["No, there aren't.", "Yes, there are two.", "Yes, there is one."],
            answer: "No, there aren't.",
            explanation: "\"No, there aren't. There's only the sofa and a big cushion.\""
          },
          {
            id: "a12-lp-4",
            type: "mc",
            topic: "listening-there",
            prompt: "Marcos asks \"What's that next to the window?\" Why does Júlia answer \"It's a plant\" (and not \"There's a plant\")?",
            options: [
              "Because Marcos already pointed at the thing — she is saying what it is.",
              "Because plant is uncountable.",
              "Because it's in the past."
            ],
            answer: "Because Marcos already pointed at the thing — she is saying what it is.",
            explanation: "\"That\" já existe na conversa; ela diz o que é → It's (igual a \"What's that noise?\" \"It's a train.\")."
          },
          {
            id: "a12-lp-5",
            type: "mc",
            topic: "listening-there",
            prompt: "Where are the books?",
            options: ["On the shelf, behind the door.", "On the floor.", "Under the sofa."],
            answer: "On the shelf, behind the door.",
            explanation: "\"They're on the shelf, behind the door.\""
          }
        ]
      }
    ]
  });
})();
