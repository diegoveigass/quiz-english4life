// Aula 13 — Verbo to be: presente x passado (am/is/are x was/were) e there is/are x there was/were.
// Baseado em: lesson_13_2026-11-30 (aux.txt com os links Test-English "There is, there are / there was,
// there were" e English-Room "Verb to be (Present and Past Tenses)", que mistura am/is/are/was/were e
// inclui frases com -ing). A aula 12 já cobre there is/are a fundo; aqui o foco é a troca de tempo.
// Frases, textos e áudios originais. Listening usa a voz do navegador (`listen` e `audio`).
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula13",
    label: "Aula 13",
    dateLabel: "30/11/2026",
    folder: "lesson_13_2026-11-30",

    theory: {
      title: "Verbo to be: presente x passado (am/is/are → was/were)",
      explanation:
        "No presente, o to be tem três formas: I am; he/she/it is; you/we/they are. No passado são só duas: " +
        "was (I, he, she, it) e were (you, we, they). Para escolher, responda duas perguntas: QUANDO? " +
        "(now, today → presente; yesterday, last week, ago, in 2010 → passado) e QUEM? (o sujeito). " +
        "Na negativa: wasn't / weren't. Na pergunta, o verbo vem antes do sujeito: \"Were you at home?\" " +
        "(sem did!). Com -ing: \"I am studying\" (estou estudando) x \"I was studying\" (estava estudando). " +
        "Com there vale a mesma ideia: there is/are agora, there was/were no passado.",
      table: {
        title: "Colinha: to be no presente e no passado",
        headers: ["Presente", "Passado", "Passado negativo", "Pergunta no passado"],
        rows: [
          { label: "I", cells: ["am", "was", "wasn't", "Was I...?"] },
          { label: "he / she / it", cells: ["is", "was", "wasn't", "Was he...?"] },
          { label: "you / we / they", cells: ["are", "were", "weren't", "Were you...?"] },
          { label: "there + singular", cells: ["there is", "there was", "there wasn't", "Was there...?"] },
          { label: "there + plural", cells: ["there are", "there were", "there weren't", "Were there...?"] }
        ],
        note:
          "\"You\" é sempre are/were, mesmo falando com uma pessoa só. \"X and I\" = we → are/were. " +
          "Was e were não contraem na afirmativa: \"I was\", nunca \"I's\"."
      },
      examples: [
        { en: "I'm at work now, but I was at home this morning at seven.", pt: "Estou no trabalho agora, mas às sete da manhã eu estava em casa." },
        { en: "My brother and I were at the beach last weekend.", pt: "Meu irmão e eu estávamos na praia no fim de semana passado (= we → were)." },
        { en: "She was ill yesterday, but she's fine today.", pt: "Ela estava doente ontem, mas está bem hoje." },
        { en: "Were you tired last night? Yes, I was. / No, I wasn't.", pt: "Você estava cansado ontem à noite? Estava. / Não estava." },
        { en: "They weren't at school on Friday.", pt: "Eles não estavam na escola na sexta." },
        { en: "It was raining when we left.", pt: "Estava chovendo quando saímos." },
        { en: "I was born in 1990.", pt: "Eu nasci em 1990 (nascer = be born; sempre was/were)." },
        { en: "When I was ten, there was a cinema on this street.", pt: "Quando eu tinha dez anos, tinha um cinema nesta rua." },
        { en: "There were two parks here. Now there's only one.", pt: "Tinha dois parques aqui. Agora só tem um." }
      ],
      tips: [
        "Procure a palavra de tempo primeiro: now, right now, at the moment, today → am/is/are. Yesterday, last..., ...ago, in 2015, when I was... → was/were.",
        "Sujeito com \"and I\" é WE: \"Ana and I were\" (não \"Ana and I was\").",
        "Pergunta com to be não usa did: \"Were you at home?\" ✓. \"Did you were at home?\" ✗.",
        "Idade é to be: \"I was 20\" (eu tinha 20), não \"I had 20\". Fome, sede, frio, medo e razão também: I was hungry / thirsty / cold / afraid / right.",
        "\"Nasci\" = I WAS born. Nunca \"I am born\" nem \"I born\".",
        "Children, people, teeth e feet são plural: \"The children were\", \"Her teeth are\". Já news é singular: \"The news was good\".",
        "\"Tinha\" no sentido de existir = there was / there were (\"Tinha muita gente\" = \"There were a lot of people\")."
      ]
    },

    questions: [
      // ---------- presente x passado ----------
      { id: "a13-mc-1", type: "mc", topic: "be-present-vs-past", prompt: "My neighbours ___ in Portugal at the moment.", options: ["are", "were", "is"], answer: "are",
        explanation: "at the moment = agora → presente. My neighbours = they → are." },
      { id: "a13-mc-2", type: "mc", topic: "be-present-vs-past", prompt: "The office ___ closed yesterday afternoon.", options: ["was", "is", "were"], answer: "was",
        explanation: "yesterday → passado. The office = it → was." },
      { id: "a13-mc-3", type: "mc", topic: "be-present-vs-past", prompt: "I ___ in a meeting right now. Can I call you later?", options: ["am", "was", "is"], answer: "am",
        explanation: "right now → presente. I → am." },
      { id: "a13-mc-4", type: "mc", topic: "be-present-vs-past", prompt: "Five years ago, we ___ students.", options: ["were", "are", "was"], answer: "were",
        explanation: "ago → passado. we → were." },
      { id: "a13-mc-5", type: "mc", topic: "be-present-vs-past", prompt: "Pedro ___ a shy child, but now he ___ very confident.", options: ["was / is", "is / was", "were / is"], answer: "was / is",
        explanation: "Criança → passado (he was); now → presente (he is)." },
      { id: "a13-mc-6", type: "mc", topic: "be-present-vs-past", prompt: "Em qual frase a palavra de tempo combina com o verbo?", options: ["We were in Recife last month.", "We are in Recife last month.", "We were in Recife right now."], answer: "We were in Recife last month.",
        explanation: "last month pede passado → were. Right now pediria are." },
      { id: "a13-fill-1", type: "fill", topic: "be-present-vs-past", prompt: "Complete com am, is, are, was ou were: \"The shops ___ open now. Let's go!\"", accept: ["are"],
        explanation: "now + the shops (they) → are." },
      { id: "a13-fill-2", type: "fill", topic: "be-present-vs-past", prompt: "Complete com am, is, are, was ou were: \"It ___ very hot last Sunday.\"", accept: ["was"],
        explanation: "last Sunday → passado; it → was." },
      { id: "a13-fill-3", type: "fill", topic: "be-present-vs-past", prompt: "Complete com am, is, are, was ou were: \"Her feet ___ cold. Give her some socks, please!\"", accept: ["are"],
        explanation: "O pedido é para agora → presente. feet é plural (foot → feet) → are." },
      { id: "a13-multi-1", type: "multi", topic: "be-present-vs-past", prompt: "Complete com am, is, are, was ou were.",
        blanks: [
          { label: "Yesterday my phone ___ at home.", accept: ["was"] },
          { label: "Today it ___ in my bag.", accept: ["is"] },
          { label: "Last year you ___ my teacher.", accept: ["were"] },
          { label: "This year you ___ my boss!", accept: ["are"] }
        ],
        explanation: "yesterday e last year → was/were; today e this year → is/are. You é sempre are/were." },
      { id: "a13-multi-2", type: "multi", topic: "be-present-vs-past", prompt: "Passe do presente para o passado (só o verbo).",
        blanks: [
          { label: "I am busy. → I ___ busy.", accept: ["was"] },
          { label: "They are late. → They ___ late.", accept: ["were"] },
          { label: "She is at work. → She ___ at work.", accept: ["was"] },
          { label: "You are right. → You ___ right.", accept: ["were"] }
        ],
        explanation: "am/is → was; are → were." },
      { id: "a13-match-1", type: "match", topic: "be-present-vs-past", prompt: "Classifique: a expressão de tempo pede presente ou passado?",
        pairs: [
          { left: "two days ago", right: "was / were" },
          { left: "at this moment", right: "am / is / are" },
          { left: "when I was a child", right: "was / were" },
          { left: "right now", right: "am / is / are" },
          { left: "in 2012", right: "was / were" }
        ],
        explanation: "ago, when I was... e um ano que já passou → passado. At this moment e right now → presente." },

      // ---------- was x were ----------
      { id: "a13-mc-7", type: "mc", topic: "was-were-affirmative", prompt: "Lucas and I ___ in the same class last year.", options: ["were", "was", "am"], answer: "were",
        explanation: "Lucas and I = we → were. Não se deixe levar pelo \"I\"." },
      { id: "a13-mc-8", type: "mc", topic: "was-were-affirmative", prompt: "The children ___ very quiet last night.", options: ["were", "was", "are"], answer: "were",
        explanation: "children é plural (child → children); last night → were." },
      { id: "a13-mc-9", type: "mc", topic: "was-were-affirmative", prompt: "The news on TV last night ___ terrible.", options: ["was", "were", "are"], answer: "was",
        explanation: "news termina em -s, mas é singular em inglês → was." },
      { id: "a13-mc-10", type: "mc", topic: "was-were-affirmative", prompt: "Gabriel, you ___ great in the game yesterday!", options: ["were", "was", "are"], answer: "were",
        explanation: "You é sempre were, mesmo falando com uma só pessoa." },
      { id: "a13-mc-11", type: "mc", topic: "was-were-affirmative", prompt: "Everybody ___ happy at the wedding last Saturday.", options: ["was", "were", "are"], answer: "was",
        explanation: "Everybody pede verbo no singular (aula 11) → was." },
      { id: "a13-fill-4", type: "fill", topic: "was-were-affirmative", prompt: "Complete com was ou were: \"My keys ___ under the sofa.\"", accept: ["were"],
        explanation: "keys = plural → were." },
      { id: "a13-fill-5", type: "fill", topic: "was-were-affirmative", prompt: "Complete com was ou were: \"The food at the party ___ delicious.\"", accept: ["was"],
        explanation: "food é incontável → singular → was." },
      { id: "a13-fill-6", type: "fill", topic: "was-were-affirmative", prompt: "Complete com was ou were: \"Some people ___ angry about the delay.\"", accept: ["were"],
        explanation: "people é plural → were." },
      { id: "a13-fill-7", type: "fill", topic: "was-were-affirmative", prompt: "Traduza: \"Nós estávamos cansados ontem.\"", accept: ["we were tired yesterday", "yesterday we were tired", "yesterday, we were tired"],
        explanation: "Nós → we; ontem → passado → were." },
      { id: "a13-match-2", type: "match", topic: "was-were-affirmative", prompt: "Was ou were? Classifique cada sujeito.",
        pairs: [
          { left: "my sister and I", right: "were" },
          { left: "the weather", right: "was" },
          { left: "his teeth", right: "were" },
          { left: "nobody", right: "was" },
          { left: "you", right: "were" }
        ],
        explanation: "we, they e you → were. it e nobody (singular) → was. teeth é plural de tooth." },

      // ---------- negativa ----------
      { id: "a13-mc-12", type: "mc", topic: "was-were-negative", prompt: "I called you last night, but you ___ at home.", options: ["weren't", "wasn't", "aren't"], answer: "weren't",
        explanation: "Passado + you → weren't." },
      { id: "a13-mc-13", type: "mc", topic: "was-were-negative", prompt: "The test ___ difficult. I finished it in ten minutes.", options: ["wasn't", "weren't", "didn't be"], answer: "wasn't",
        explanation: "to be no passado nega sozinho: wasn't. Não usa didn't." },
      { id: "a13-mc-14", type: "mc", topic: "was-were-negative", prompt: "Qual é a negativa de \"We were hungry\"?", options: ["We weren't hungry.", "We didn't were hungry.", "We no were hungry."], answer: "We weren't hungry.",
        explanation: "were + not = weren't, sem did." },
      { id: "a13-fill-8", type: "fill", topic: "was-were-negative", prompt: "Complete a negativa no passado: \"The tickets ___ expensive, so we bought four.\"", accept: ["weren't", "were not"],
        explanation: "tickets = plural → weren't (were not)." },
      { id: "a13-fill-9", type: "fill", topic: "was-were-negative", prompt: "Complete a negativa no passado: \"Marina ___ at work on Monday. She was on holiday.\"", accept: ["wasn't", "was not"],
        explanation: "Marina = she → wasn't (was not)." },
      { id: "a13-fill-10", type: "fill", topic: "was-were-negative", prompt: "Escreva a forma contraída de \"were not\".", accept: ["weren't"],
        explanation: "were not → weren't (o apóstrofo substitui o o)." },
      { id: "a13-multi-3", type: "multi", topic: "was-were-negative", prompt: "Complete com wasn't, weren't, isn't ou aren't.",
        blanks: [
          { label: "The bus ___ late yesterday. It was on time.", accept: ["wasn't", "was not"] },
          { label: "They ___ here now. Try again later.", accept: ["aren't", "are not"] },
          { label: "We ___ at the meeting last week.", accept: ["weren't", "were not"] },
          { label: "He ___ a doctor. He's a nurse.", accept: ["isn't", "is not"] }
        ],
        explanation: "yesterday/last week → wasn't/weren't. now e fatos atuais → aren't/isn't." },

      // ---------- perguntas e respostas curtas ----------
      { id: "a13-mc-15", type: "mc", topic: "was-were-question", prompt: "___ you at the gym yesterday morning?", options: ["Were", "Was", "Did"], answer: "Were",
        explanation: "you + passado → Were you...? Com to be não entra did." },
      { id: "a13-mc-16", type: "mc", topic: "was-were-question", prompt: "\"Was the film good?\" \"Yes, ___.\"", options: ["it was", "it is", "was it"], answer: "it was",
        explanation: "Resposta curta: Yes + sujeito + was. The film = it." },
      { id: "a13-mc-17", type: "mc", topic: "was-were-question", prompt: "\"Were your parents angry?\" \"No, ___.\"", options: ["they weren't", "they wasn't", "they didn't"], answer: "they weren't",
        explanation: "Pergunta com were → resposta com weren't." },
      { id: "a13-mc-18", type: "mc", topic: "was-were-question", prompt: "\"Were you and Bia late?\" \"Yes, ___.\"", options: ["we were", "I was", "they were"], answer: "we were",
        explanation: "you and Bia (você e a Bia) → quem responde diz we." },
      { id: "a13-mc-19", type: "mc", topic: "was-were-question", prompt: "Você quer saber onde o amigo estava ontem à noite. Qual pergunta está correta?", options: ["Where were you last night?", "Where you were last night?", "Where did you were last night?"], answer: "Where were you last night?",
        explanation: "Palavra interrogativa + were + sujeito. Sem did." },
      { id: "a13-fill-11", type: "fill", topic: "was-were-question", prompt: "Complete: \"How ___ your weekend?\" \"It was great, thanks!\"", accept: ["was"],
        explanation: "your weekend = it; a resposta está no passado → was." },
      { id: "a13-fill-12", type: "fill", topic: "was-were-question", prompt: "Complete: \"Why ___ they late yesterday?\" \"Because the train was slow.\"", accept: ["were"],
        explanation: "they + yesterday → were." },
      { id: "a13-fill-13", type: "fill", topic: "was-were-question", prompt: "Monte a pergunta: \"at home / your sister / was / last night / ?\"", accept: ["was your sister at home last night", "last night, was your sister at home", "last night was your sister at home"],
        explanation: "Was + sujeito (your sister) + resto." },
      { id: "a13-fill-14", type: "fill", topic: "was-were-question", prompt: "Resposta curta: \"Were you nervous before the interview?\" \"Yes, I ___.\"", accept: ["was"],
        explanation: "A pergunta usa you → were; a resposta usa I → was." },
      { id: "a13-match-3", type: "match", topic: "was-were-question", prompt: "Ligue a pergunta à resposta.",
        pairs: [
          { left: "Where were you?", right: "At the dentist." },
          { left: "When was the concert?", right: "Last Friday." },
          { left: "Who was with you?", right: "My cousin." },
          { left: "How much was it?", right: "Forty dollars." },
          { left: "Was it good?", right: "Yes, it was." }
        ],
        explanation: "Where → lugar; When → tempo; Who → pessoa; How much → preço; Was...? → Yes/No." },

      // ---------- was/were + -ing ----------
      { id: "a13-mc-20", type: "mc", topic: "be-past-continuous", prompt: "Please be quiet. The baby ___ sleeping.", options: ["is", "was", "were"], answer: "is",
        explanation: "O pedido é para agora → presente: is sleeping (está dormindo)." },
      { id: "a13-mc-21", type: "mc", topic: "be-past-continuous", prompt: "My dad and I ___ watching a game at 9 o'clock last night.", options: ["were", "was", "are"], answer: "were",
        explanation: "My dad and I = we; last night → were watching (estávamos assistindo)." },
      { id: "a13-mc-22", type: "mc", topic: "be-past-continuous", prompt: "It ___ snowing when we arrived at the hotel.", options: ["was", "is", "were"], answer: "was",
        explanation: "arrived está no passado → it was snowing (estava nevando)." },
      { id: "a13-mc-23", type: "mc", topic: "be-past-continuous", prompt: "Como dizer \"Eu estava dirigindo\"?", options: ["I was driving.", "I am driving.", "I were driving."], answer: "I was driving.",
        explanation: "estava + -ndo = was + -ing. I → was." },
      { id: "a13-fill-15", type: "fill", topic: "be-past-continuous", prompt: "Complete com am, is, are, was ou were: \"Look! The dogs ___ running in the garden.\"", accept: ["are"],
        explanation: "Look! = agora → presente. dogs = plural → are running." },
      { id: "a13-fill-16", type: "fill", topic: "be-past-continuous", prompt: "Complete com am, is, are, was ou were: \"Sorry I didn't answer yesterday. I ___ cooking.\"", accept: ["was"],
        explanation: "didn't answer yesterday → passado. I → was cooking." },
      { id: "a13-fill-17", type: "fill", topic: "be-past-continuous", prompt: "Traduza: \"Estava chovendo ontem.\"", accept: ["it was raining yesterday", "yesterday it was raining", "yesterday, it was raining"],
        explanation: "Para o tempo (clima) o sujeito é it: It was raining yesterday." },
      { id: "a13-multi-4", type: "multi", topic: "be-past-continuous", prompt: "Complete com am, is, are, was ou were (atenção ao -ing).",
        blanks: [
          { label: "I can't talk, I ___ driving now.", accept: ["am"] },
          { label: "They ___ dancing when the music stopped.", accept: ["were"] },
          { label: "Listen! Somebody ___ singing.", accept: ["is"] },
          { label: "She ___ reading when I called.", accept: ["was"] }
        ],
        explanation: "now e Listen! → presente. stopped e called (passado) → was/were + -ing." },

      // ---------- idade, nascer, sensações ----------
      { id: "a13-mc-24", type: "mc", topic: "be-age-born-feelings", prompt: "Como dizer \"Eu nasci em São Paulo\"?", options: ["I was born in São Paulo.", "I am born in São Paulo.", "I born in São Paulo."], answer: "I was born in São Paulo.",
        explanation: "nascer = be born; o nascimento já aconteceu → was born." },
      { id: "a13-mc-25", type: "mc", topic: "be-age-born-feelings", prompt: "Como dizer \"Eu tinha 18 anos em 2010\"?", options: ["I was 18 in 2010.", "I had 18 years in 2010.", "I were 18 in 2010."], answer: "I was 18 in 2010.",
        explanation: "Idade em inglês é com to be: I was 18 (years old)." },
      { id: "a13-mc-26", type: "mc", topic: "be-age-born-feelings", prompt: "We didn't have lunch, so we ___ very hungry.", options: ["were", "had", "was"], answer: "were",
        explanation: "\"estar com fome\" = be hungry. We + passado → were." },
      { id: "a13-mc-27", type: "mc", topic: "be-age-born-feelings", prompt: "Como dizer \"Você tinha razão\"?", options: ["You were right.", "You had right.", "You was right."], answer: "You were right.",
        explanation: "ter razão = be right. You → were." },
      { id: "a13-fill-18", type: "fill", topic: "be-age-born-feelings", prompt: "Complete: \"When my mother ___ 25, she moved to Curitiba.\" (= tinha 25 anos)", accept: ["was"],
        explanation: "Idade → to be. My mother = she, passado → was." },
      { id: "a13-fill-19", type: "fill", topic: "be-age-born-feelings", prompt: "Complete: \"Where ___ you born?\"", accept: ["were"],
        explanation: "be born no passado; you → were: Where were you born?" },
      { id: "a13-fill-20", type: "fill", topic: "be-age-born-feelings", prompt: "Traduza: \"Eu estava com frio.\"", accept: ["i was cold", "i was feeling cold"],
        explanation: "estar com frio = be cold. \"I had cold\" não existe com esse sentido." },
      { id: "a13-fill-21", type: "fill", topic: "be-age-born-feelings", prompt: "Complete: \"The twins ___ born in 2019.\"", accept: ["were"],
        explanation: "The twins (os gêmeos) = they → were born." },

      // ---------- there is/are x there was/were ----------
      { id: "a13-mc-28", type: "mc", topic: "there-past-vs-present", prompt: "___ a swimming pool here ten years ago, but now it's a car park.", options: ["There was", "There is", "There were"], answer: "There was",
        explanation: "ten years ago → passado; a swimming pool → singular → There was." },
      { id: "a13-mc-29", type: "mc", topic: "there-past-vs-present", prompt: "___ three messages for you. Do you want to read them now?", options: ["There are", "There was", "There is"], answer: "There are",
        explanation: "As mensagens estão aí agora + plural → There are." },
      { id: "a13-mc-30", type: "mc", topic: "there-past-vs-present", prompt: "Como dizer \"Tinha muita gente no shopping ontem\"?", options: ["There were a lot of people at the mall yesterday.", "Had a lot of people at the mall yesterday.", "There are a lot of people at the mall yesterday."], answer: "There were a lot of people at the mall yesterday.",
        explanation: "\"Tinha\" = existia → there were (people é plural). Nunca had sem sujeito." },
      { id: "a13-mc-31", type: "mc", topic: "there-past-vs-present", prompt: "\"___ any good songs at the concert last night?\" \"Yes, there were.\"", options: ["Were there", "Was there", "Are there"], answer: "Were there",
        explanation: "songs = plural; last night → Were there...?" },
      { id: "a13-fill-22", type: "fill", topic: "there-past-vs-present", prompt: "Complete com there + to be: \"___ a party at Rita's house last Saturday.\"", accept: ["there was"],
        explanation: "last Saturday + a party (singular) → There was." },
      { id: "a13-fill-23", type: "fill", topic: "there-past-vs-present", prompt: "Complete com there + to be, na negativa: \"I didn't make coffee because ___ any sugar.\"", accept: ["there wasn't", "there was not"],
        explanation: "sugar é incontável e a história está no passado → there wasn't any sugar." },
      { id: "a13-fill-24", type: "fill", topic: "there-past-vs-present", prompt: "Passe para o passado (frase inteira): \"There are two hotels in the village.\"", accept: ["there were two hotels in the village"],
        explanation: "There are → There were." },
      { id: "a13-multi-5", type: "multi", topic: "there-past-vs-present", prompt: "Complete com is, are, was ou were.",
        blanks: [
          { label: "In 1990, there ___ only one school in this town.", accept: ["was"] },
          { label: "Today there ___ five schools.", accept: ["are"] },
          { label: "Before, there ___ no buses at night.", accept: ["were"] },
          { label: "Now there ___ a bus every hour.", accept: ["is"] }
        ],
        explanation: "1990 e before → was (singular) / were (plural). Today e now → are (plural) / is (singular)." },

      // ---------- achar o erro ----------
      { id: "a13-fill-25", type: "fill", topic: "was-were-error", prompt: "Corrija (frase inteira): \"We was at the cinema last night.\"", accept: ["we were at the cinema last night", "last night we were at the cinema", "i was at the cinema last night", "he was at the cinema last night", "she was at the cinema last night"],
        explanation: "we → were: We were at the cinema last night." },
      { id: "a13-fill-26", type: "fill", topic: "was-were-error", prompt: "Corrija (frase inteira): \"Did you were busy yesterday?\"", accept: ["were you busy yesterday", "yesterday were you busy", "yesterday, were you busy"],
        explanation: "to be não usa did: Were you busy yesterday?" },
      { id: "a13-fill-27", type: "fill", topic: "was-were-error", prompt: "Corrija (frase inteira): \"I am born in 1988.\"", accept: ["i was born in 1988"],
        explanation: "Nascer é fato passado: I was born." },
      { id: "a13-fill-28", type: "fill", topic: "was-were-error", prompt: "Corrija (frase inteira): \"The children was at the park.\"", accept: ["the children were at the park", "the child was at the park", "the children are at the park"],
        explanation: "children é plural → were (ou, trocando o sujeito, the child was)." },
      { id: "a13-mc-32", type: "mc", topic: "was-were-error", prompt: "Qual frase sobre saúde tem erro?", options: ["She is ill last week.", "She was ill last week.", "She is ill today."], answer: "She is ill last week.",
        explanation: "last week pede passado: She was ill last week." },
      { id: "a13-mc-33", type: "mc", topic: "was-were-error", prompt: "Qual frase sobre a escola tem erro?", options: ["Tom and I was at school together.", "Tom was at school with me.", "We were at school together."], answer: "Tom and I was at school together.",
        explanation: "Tom and I = we → were." },
      { id: "a13-mc-34", type: "mc", topic: "was-were-error", prompt: "Qual frase sobre os táxis de ontem está correta?", options: ["There weren't any taxis last night.", "There wasn't any taxis last night.", "There weren't no taxis last night."], answer: "There weren't any taxis last night.",
        explanation: "taxis = plural → weren't; depois de weren't vem any (sem dupla negativa)." },

      // ---------- listening ----------
      { id: "a13-l-1", type: "mc", topic: "listening-was-were", prompt: "Ouça. A frase fala de agora ou do passado?", listen: "My grandparents were in the kitchen.", options: ["Passado", "Agora"], answer: "Passado",
        explanation: "were → passado." },
      { id: "a13-l-2", type: "mc", topic: "listening-was-were", prompt: "Ouça e escolha o que foi dito.", listen: "The museum wasn't open on Monday.", options: ["The museum wasn't open on Monday.", "The museum was open on Monday.", "The museum isn't open on Monday."], answer: "The museum wasn't open on Monday.",
        explanation: "wasn't = was not (passado, negativa)." },
      { id: "a13-l-3", type: "fill", topic: "listening-was-were", prompt: "Ouça e escreva a palavra que falta: \"Why ___ you so quiet at dinner?\"", listen: "Why were you so quiet at dinner?", accept: ["were"],
        explanation: "you → were." },
      { id: "a13-l-4", type: "mc", topic: "listening-was-were", prompt: "Ouça a pergunta e escolha a melhor resposta.", listen: "Were there many people at the beach?", options: ["No, there weren't.", "No, they weren't.", "Yes, there is."], answer: "No, there weren't.",
        explanation: "Were there...? → Yes, there were. / No, there weren't." }
    ],

    passages: [
      {
        id: "a13-passage-1",
        title: "My street, then and now",
        text:
          "I was born in a small town in 1985. When I was a child, my street was very quiet. There were only six " +
          "houses, and there wasn't any traffic. My best friend, Davi, was my neighbour. We were always outside, and " +
          "our parents were never worried. Last month, I was in the town again. The street is different now. There " +
          "are two tall buildings and there's a big supermarket next to my old house. The house is still there, but " +
          "it isn't yellow now: it's white. Davi and I are still friends. He was at the airport to meet me, and we " +
          "were both very happy.",
        questions: [
          { id: "a13-r-1", type: "mc", topic: "reading-was-were", prompt: "What was the street like when the writer was a child?", options: ["It was quiet, with only six houses.", "It was busy, with a lot of traffic.", "It was quiet, with two tall buildings."], answer: "It was quiet, with only six houses.",
            explanation: "\"my street was very quiet. There were only six houses\"." },
          { id: "a13-r-2", type: "mc", topic: "reading-was-were", prompt: "Is there a supermarket on the street now?", options: ["Yes, there is.", "Yes, there was.", "No, there isn't."], answer: "Yes, there is.",
            explanation: "Pergunta com Is there...? → Yes, there is. (\"there's a big supermarket\")." },
          { id: "a13-r-3", type: "fill", topic: "reading-was-were", prompt: "What colour was the house in the past? (uma palavra, em inglês)", accept: ["yellow", "it was yellow"],
            explanation: "\"it isn't yellow now: it's white\" → antes era amarela." },
          { id: "a13-r-4", type: "multi", topic: "reading-was-were", prompt: "Complete sobre o texto com is, are, was ou were.",
            blanks: [
              { label: "Davi ___ the writer's neighbour in the past.", accept: ["was"] },
              { label: "Davi and the writer ___ still friends.", accept: ["are"] }
            ],
            explanation: "Passado: Davi was my neighbour. Hoje: Davi and I are still friends." },
          { id: "a13-r-5", type: "mc", topic: "reading-was-were", prompt: "Where was Davi last month, when the writer arrived?", options: ["At the airport.", "At the supermarket.", "At the old house."], answer: "At the airport.",
            explanation: "\"He was at the airport to meet me\"." }
        ]
      },
      {
        id: "a13-passage-2",
        title: "Listening: Where were you yesterday?",
        audio:
          "Nina: Hi, Caio! Where were you yesterday? You weren't at the office. " +
          "Caio: I was at home. I was ill. " +
          "Nina: Oh no! Are you OK now? " +
          "Caio: Yes, I'm fine today, thanks. How was the meeting? " +
          "Nina: It was very long! There were twelve people and there weren't enough chairs. " +
          "Caio: Was the boss there? " +
          "Nina: No, she wasn't. She was in Brasília. But she's here today, and she's in your office right now!",
        questions: [
          { id: "a13-lp-1", type: "mc", topic: "listening-was-were", prompt: "Why wasn't Caio at the office?", options: ["Because he was ill.", "Because he was in Brasília.", "Because he was in a meeting."], answer: "Because he was ill.",
            explanation: "\"I was at home. I was ill.\"" },
          { id: "a13-lp-2", type: "fill", topic: "listening-was-were", prompt: "How many people were there at the meeting?", accept: ["12", "twelve", "there were 12", "there were twelve", "twelve people", "12 people", "there were twelve people", "there were 12 people"],
            explanation: "\"There were twelve people\"." },
          { id: "a13-lp-3", type: "mc", topic: "listening-was-were", prompt: "Were there enough chairs?", options: ["No, there weren't.", "Yes, there were.", "No, there wasn't."], answer: "No, there weren't.",
            explanation: "\"there weren't enough chairs\": chairs é plural." },
          { id: "a13-lp-4", type: "mc", topic: "listening-was-were", prompt: "Where is the boss now?", options: ["In Caio's office.", "In Brasília.", "At home."], answer: "In Caio's office.",
            explanation: "Ontem she was in Brasília; agora \"she's in your office right now\"." },
          { id: "a13-lp-5", type: "mc", topic: "listening-was-were", prompt: "How is Caio today?", options: ["He's fine.", "He's ill.", "He was ill."], answer: "He's fine.",
            explanation: "\"I'm fine today\": presente." }
        ]
      }
    ]
  });
})();
