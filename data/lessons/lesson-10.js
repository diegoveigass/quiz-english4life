// Aula 10 — Reflexivos (myself, each other) + possessivo -'s e Whose (Murphy unidades 64 e 65)
// Baseado em: lesson_10_2026-11-09 (PDF do Murphy, Basic Grammar in Use, unidades 64-65, e os links de
// Test-English sobre reflexive pronouns e whose / possessive 's). As unidades 60-63 (pronomes e
// possessivos) já foram cobertas na Aula 9, então ficam de fora aqui.
// Frases e textos originais, inspirados nos exercícios da pasta.
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula10",
    label: "Aula 10",
    dateLabel: "09/11/2026",
    folder: "lesson_10_2026-11-09",

    theory: {
      title: "Reflexivos (myself, each other) e possessivo -'s (Kate's camera, whose...?)",
      explanation:
        "Usamos o pronome reflexivo (myself, yourself, himself, herself, itself, ourselves, yourselves, " +
        "themselves) quando quem faz a ação e quem recebe a ação são a MESMA pessoa: \"He cut himself\". " +
        "Se forem pessoas diferentes, usamos me/him/them: \"She is looking at him\". By myself/by yourself... " +
        "significa \"sozinho\". Each other significa \"um ao outro\": \"They know each other\". " +
        "Para posse, usamos 's com pessoas (my sister's house, Paul's car) e of com coisas e lugares " +
        "(the roof of the building, the end of the street). Para perguntar de quem é algo, usamos whose: " +
        "\"Whose bag is this? — It's Julia's.\"",
      examples: [
        { en: "I looked at myself in the mirror.", pt: "Eu me olhei no espelho (eu olhei para mim mesmo)." },
        { en: "Be careful! Don't hurt yourself.", pt: "Cuidado! Não se machuque." },
        { en: "We enjoyed ourselves at the party.", pt: "Nós nos divertimos na festa." },
        { en: "She lives by herself.", pt: "Ela mora sozinha." },
        { en: "Tim and Sue looked at each other.", pt: "Tim e Sue olharam um para o outro." },
        { en: "Tim and Sue looked at themselves.", pt: "Tim e Sue olharam para si mesmos (cada um para o próprio reflexo)." },
        { en: "Whose umbrella is this? — It's my mother's.", pt: "De quem é este guarda-chuva? — É da minha mãe." },
        { en: "Sophie's hair is longer than Kate's.", pt: "O cabelo da Sophie é mais comprido que o da Kate (sem repetir o substantivo)." },
        { en: "What's the name of this town?", pt: "Qual é o nome desta cidade? (coisa/lugar → of, e não 's)" }
      ],
      tips: [
        "Reflexivo: I → myself, you → yourself (um) / yourselves (vários), he → himself, she → herself, it → itself, we → ourselves, they → themselves.",
        "Mesma pessoa = reflexivo (He hurt himself). Pessoas diferentes = me/him/her/them (I hurt him).",
        "Em inglês, muitos verbos que em português são \"-se\" NÃO levam reflexivo: I wake up, she gets dressed, he relaxes. Use reflexivo só quando faz sentido \"a si mesmo\".",
        "By + reflexivo = sozinho: I went by myself (= I went alone).",
        "Each other = um ao outro (duas ou mais pessoas, ações recíprocas). Compare: they looked at each other x they looked at themselves.",
        "Pessoa singular: 's depois do nome (my friend's house = a casa de UM amigo). Plural terminado em s: só o apóstrofo (my friends' house = a casa de VÁRIOS amigos).",
        "Plural irregular (que não termina em s) leva 's: children's toys, men's shoes, women's names.",
        "Nomes terminados em s aceitam James's ou James' (Murphy usa James's).",
        "Coisas e lugares usam of: the roof of the house, the end of the movie, the capital of Spain. Evite \"the house's roof\".",
        "'s pode ficar sozinho, sem o substantivo: \"Whose coat is this?\" \"It's Maria's.\" / \"I was at Paul's.\" (= na casa do Paul).",
        "Whose = de quem (posse). Who's = who is. Whose bag is this? x Who's at the door?"
      ]
    },

    questions: [
      // ---- Reflexivos: mesma pessoa x pessoas diferentes ----
      {
        id: "a10-mc-1",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Mia looked at ___ in the mirror.",
        options: ["herself", "her", "himself"],
        answer: "herself",
        explanation: "Quem olha e quem é olhada é a mesma pessoa (Mia) → reflexivo. Mia = she → herself."
      },
      {
        id: "a10-mc-2",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "I cut ___ while I was cooking dinner.",
        options: ["myself", "me", "mine"],
        answer: "myself",
        explanation: "Eu me cortei: quem faz e quem sofre a ação é a mesma pessoa → myself."
      },
      {
        id: "a10-mc-3",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "We really enjoyed ___ at the beach yesterday.",
        options: ["ourselves", "us", "ours"],
        answer: "ourselves",
        explanation: "Enjoy ourselves = nos divertir. We → ourselves."
      },
      {
        id: "a10-mc-4",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "The children made the sandwiches by ___.",
        options: ["themselves", "them", "theirselves"],
        answer: "themselves",
        explanation: "They → themselves. \"Theirselves\" não existe. By themselves = sozinhos, sem ajuda."
      },
      {
        id: "a10-mc-5",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Be careful with that knife, Pedro! You'll hurt ___.",
        options: ["yourself", "yourselves", "you"],
        answer: "yourself",
        explanation: "Falando com UMA pessoa → yourself. (Para duas ou mais, seria yourselves.)"
      },
      {
        id: "a10-mc-6",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "There's plenty of food, everybody! Please help ___.",
        options: ["yourselves", "yourself", "themselves"],
        answer: "yourselves",
        explanation: "Falando com várias pessoas → yourselves. Help yourself(ves) = sirva-se / sirvam-se."
      },
      {
        id: "a10-mc-7",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Our cat is cleaning ___ on the sofa.",
        options: ["itself", "himself", "it"],
        answer: "itself",
        explanation: "Animal ou coisa (it) → itself."
      },
      {
        id: "a10-mc-8",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Rafael is angry with ___ for forgetting the keys.",
        options: ["himself", "him", "his"],
        answer: "himself",
        explanation: "Ele está bravo consigo mesmo → himself."
      },
      {
        id: "a10-mc-9",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Sorry! Did I hurt ___? — No, I'm fine.",
        options: ["you", "yourself", "myself"],
        answer: "you",
        explanation: "Aqui são pessoas DIFERENTES (eu machuquei você) → objeto \"you\", e não reflexivo."
      },
      {
        id: "a10-mc-10",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Why are you looking at ___? — I'm not looking at you, I'm looking at the clock behind you.",
        options: ["me", "myself", "mine"],
        answer: "me",
        explanation: "A pessoa que olha (you) e a olhada (me) são diferentes → me."
      },
      {
        id: "a10-mc-11",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Camila talks to ___ when she is nervous.",
        options: ["herself", "her", "hers"],
        answer: "herself",
        explanation: "Ela fala consigo mesma → herself."
      },
      {
        id: "a10-mc-12",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Bruno burned ___ on the hot stove.",
        options: ["himself", "him", "herself"],
        answer: "himself",
        explanation: "Bruno se queimou → he → himself."
      },
      // ---- By myself ----
      {
        id: "a10-mc-13",
        type: "mc",
        topic: "by-myself",
        prompt: "\"I traveled by myself.\" O que isso significa?",
        options: ["Eu viajei sozinho", "Eu viajei comigo mesmo e com amigos", "Eu me viajei"],
        answer: "Eu viajei sozinho",
        explanation: "By myself / by yourself / by himself... = sozinho (alone)."
      },
      {
        id: "a10-mc-14",
        type: "mc",
        topic: "by-myself",
        prompt: "My grandfather lives alone. = My grandfather lives ___.",
        options: ["by himself", "by him", "by his own"],
        answer: "by himself",
        explanation: "Alone = by + reflexivo. Avô = he → by himself."
      },
      {
        id: "a10-mc-15",
        type: "mc",
        topic: "by-myself",
        prompt: "Don't go out alone. = Don't go out ___.",
        options: ["by yourself", "by yourselves", "by you"],
        answer: "by yourself",
        explanation: "Falando com uma pessoa → by yourself."
      },
      // ---- Each other ----
      {
        id: "a10-mc-16",
        type: "mc",
        topic: "each-other",
        prompt: "Ana loves Leo and Leo loves Ana. They love ___.",
        options: ["each other", "themselves", "them"],
        answer: "each other",
        explanation: "Ação recíproca (um ao outro) → each other."
      },
      {
        id: "a10-mc-17",
        type: "mc",
        topic: "each-other",
        prompt: "Marcos and I live near each other. Isso quer dizer:",
        options: ["Ele mora perto de mim e eu moro perto dele", "Cada um mora perto de si mesmo", "Nós moramos sozinhos"],
        answer: "Ele mora perto de mim e eu moro perto dele",
        explanation: "Each other = um ao outro, em via de mão dupla."
      },
      {
        id: "a10-mc-18",
        type: "mc",
        topic: "each-other",
        prompt: "Tim and Sue looked at themselves in the shop window. O que aconteceu?",
        options: [
          "Cada um olhou o próprio reflexo",
          "Um olhou para o outro",
          "Eles olharam para outras pessoas"
        ],
        answer: "Cada um olhou o próprio reflexo",
        explanation: "Themselves = cada um para si mesmo. Se um olhasse para o outro, seria \"looked at each other\"."
      },
      {
        id: "a10-mc-19",
        type: "mc",
        topic: "each-other",
        prompt: "Qual frase diz que Tom ajuda Ana e Ana ajuda Tom?",
        options: ["Tom and Ana help each other.", "Tom and Ana help themselves.", "Tom and Ana help theirs."],
        answer: "Tom and Ana help each other.",
        explanation: "Ajuda mútua = each other. \"Help themselves\" seria cada um ajudando a si próprio."
      },
      {
        id: "a10-mc-20",
        type: "mc",
        topic: "each-other",
        prompt: "We didn't go to Linda's party, so she didn't invite ___ this year. (a ação vai de ela para nós)",
        options: ["us", "each other", "ourselves"],
        answer: "us",
        explanation: "Não é recíproco nem reflexivo: só ela convida, e nós somos o objeto → us."
      },
      {
        id: "a10-mc-21",
        type: "mc",
        topic: "each-other",
        prompt: "Dois amigos escrevem mensagens um para o outro todos os dias. Qual frase está certa?",
        options: [
          "They write to each other every day.",
          "They write to themself every day.",
          "They write each others every day."
        ],
        answer: "They write to each other every day.",
        explanation: "Each other é fixo (não vira \"each others\") e não leva -self."
      },
      {
        id: "a10-mc-22",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual frase está ERRADA?",
        options: [
          "He enjoyed him at the beach.",
          "He enjoyed himself at the beach.",
          "He enjoyed the beach."
        ],
        answer: "He enjoyed him at the beach.",
        explanation: "Enjoy + pessoa diferente seria estranho; para \"se divertir\" é enjoy HIMSELF."
      },
      {
        id: "a10-mc-23",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual é a correção de \"They know theirselves well.\" (Sentido: um conhece o outro)",
        options: ["They know each other well.", "They know themselves well.", "They know them well."],
        answer: "They know each other well.",
        explanation: "\"Theirselves\" não existe, e o sentido é recíproco (um ao outro) → each other."
      },
      {
        id: "a10-mc-24",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual é a correção de \"Please, help you, everyone.\"?",
        options: ["Please, help yourselves, everyone.", "Please, help yourself, everyone.", "Please, help themselves, everyone."],
        answer: "Please, help yourselves, everyone.",
        explanation: "\"Everyone\" aqui é um grupo falando com você → yourselves (plural)."
      },
      // ---- Fill: reflexivos ----
      {
        id: "a10-fill-1",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: I made this birthday card ___ .",
        accept: ["myself"],
        explanation: "Eu mesmo fiz → myself (reflexivo também dá ênfase: eu mesmo, sem ajuda)."
      },
      {
        id: "a10-fill-2",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: Sofia fell off her bike, but she didn't hurt ___ .",
        accept: ["herself"],
        explanation: "Sofia = she → herself."
      },
      {
        id: "a10-fill-3",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: My friends had a great time in Salvador. They enjoyed ___ a lot.",
        accept: ["themselves"],
        explanation: "They → themselves."
      },
      {
        id: "a10-fill-4",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: Good luck on your trip, Carla! Take care of ___ .",
        accept: ["yourself"],
        explanation: "Falando com uma pessoa → yourself."
      },
      {
        id: "a10-fill-5",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: He never thinks about other people. He only thinks about ___ .",
        accept: ["himself"],
        explanation: "He → himself."
      },
      {
        id: "a10-fill-6",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: We painted the whole room ___ . Nobody helped us.",
        accept: ["ourselves"],
        explanation: "We → ourselves (nós mesmos, sem ajuda)."
      },
      {
        id: "a10-fill-7",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Complete: The little dog looked at ___ in the mirror and barked.",
        accept: ["itself"],
        explanation: "Dog = it → itself."
      },
      // ---- Fill: by myself ----
      {
        id: "a10-fill-8",
        type: "fill",
        topic: "by-myself",
        prompt: "Reescreva com \"by\": \"I went to the movies alone.\"",
        accept: ["i went to the movies by myself", "i went to the cinema by myself"],
        explanation: "Alone → by myself: I went to the movies by myself."
      },
      {
        id: "a10-fill-9",
        type: "fill",
        topic: "by-myself",
        prompt: "Reescreva com \"by\": \"My sister lives alone.\"",
        accept: ["my sister lives by herself"],
        explanation: "Sister = she → by herself."
      },
      {
        id: "a10-fill-10",
        type: "fill",
        topic: "by-myself",
        prompt: "Complete: Many people live ___ (sozinhas).",
        accept: ["by themselves"],
        explanation: "Many people = they → by themselves."
      },
      // ---- Fill: each other ----
      {
        id: "a10-fill-11",
        type: "fill",
        topic: "each-other",
        prompt: "Complete: Diane and I are very good friends. We've known ___ for a long time.",
        accept: ["each other"],
        explanation: "Eu conheço a Diane e ela me conhece → each other."
      },
      {
        id: "a10-fill-12",
        type: "fill",
        topic: "each-other",
        prompt: "Complete: Mary and Jane went to school together, but they never see ___ now.",
        accept: ["each other"],
        explanation: "Uma não vê a outra → each other (ação recíproca)."
      },
      {
        id: "a10-fill-13",
        type: "fill",
        topic: "each-other",
        prompt: "Complete: There's pizza in the kitchen. If you and Chris are hungry, you can help ___ .",
        accept: ["yourselves"],
        explanation: "Servir-se da comida (cada um a si) → yourselves. Se fosse um ajudando o outro, seria each other."
      },
      // ---- Possessivo -'s ----
      {
        id: "a10-mc-25",
        type: "mc",
        topic: "possessive-s",
        prompt: "I stayed at my ___ house last weekend. (uma irmã)",
        options: ["sister's", "sisters'", "sister"],
        answer: "sister's",
        explanation: "Uma irmã (singular) → 's depois do substantivo: my sister's house."
      },
      {
        id: "a10-mc-26",
        type: "mc",
        topic: "possessive-s",
        prompt: "My ___ car is very old. (pai e mãe, os dois)",
        options: ["parents'", "parent's", "parents"],
        answer: "parents'",
        explanation: "Plural terminado em s → só o apóstrofo: my parents' car."
      },
      {
        id: "a10-mc-27",
        type: "mc",
        topic: "possessive-s",
        prompt: "This is my ___ phone. (um único amigo)",
        options: ["friend's", "friends'", "friends"],
        answer: "friend's",
        explanation: "Um amigo → friend's. Vários amigos → friends'."
      },
      {
        id: "a10-mc-28",
        type: "mc",
        topic: "possessive-s",
        prompt: "We're going to my ___ party tonight. (dois amigos que dão a festa juntos)",
        options: ["friends'", "friend's", "friends's"],
        answer: "friends'",
        explanation: "Dois ou mais donos (plural em -s) → friends'."
      },
      {
        id: "a10-mc-29",
        type: "mc",
        topic: "possessive-s",
        prompt: "Look at those ___ shoes. They're so small!",
        options: ["children's", "childrens'", "childs'"],
        answer: "children's",
        explanation: "Children já é plural, mas não termina em s → leva 's: children's shoes."
      },
      {
        id: "a10-mc-30",
        type: "mc",
        topic: "possessive-s",
        prompt: "Paul is a ___ name, and Paula is a ___ name.",
        options: ["man's / woman's", "mans / womans", "men's / women's"],
        answer: "man's / woman's",
        explanation: "Um nome de UM homem / de UMA mulher → man's, woman's (singulares). Para vários, seria men's / women's."
      },
      {
        id: "a10-mc-31",
        type: "mc",
        topic: "possessive-s",
        prompt: "Sophie's hair is longer than ___ .",
        options: ["Kate's", "Kate", "Kates"],
        answer: "Kate's",
        explanation: "Dá para usar 's sozinho para não repetir o substantivo: Kate's (= Kate's hair)."
      },
      {
        id: "a10-mc-32",
        type: "mc",
        topic: "possessive-s",
        prompt: "Where were you last night? — I was at ___ .",
        options: ["Paul's", "Paul", "the Paul's"],
        answer: "Paul's",
        explanation: "At Paul's = na casa do Paul. O substantivo (house) fica implícito."
      },
      {
        id: "a10-mc-33",
        type: "mc",
        topic: "possessive-s",
        prompt: "Are you going to ___ party on Saturday?",
        options: ["James's", "the James", "James is"],
        answer: "James's",
        explanation: "Nome próprio + 's, mesmo terminando em s (James's). Também se vê \"James'\" em alguns textos."
      },
      {
        id: "a10-mc-34",
        type: "mc",
        topic: "possessive-s",
        prompt: "Qual frase está correta?",
        options: [
          "Have you met Mr. Black's wife?",
          "Have you met the wife of Mr. Black?",
          "Have you met Mr. Black wife?"
        ],
        answer: "Have you met Mr. Black's wife?",
        explanation: "Com pessoas usamos 's (Mr. Black's wife), e não \"the wife of Mr. Black\". Sem o 's (Mr. Black wife) também está errado."
      },
      {
        id: "a10-mc-35",
        type: "mc",
        topic: "possessive-s",
        prompt: "Qual frase usa o apóstrofo do jeito certo? (a casa de várias amigas)",
        options: ["Those are my girlfriends' houses.", "Those are my girlfriend's houses.", "Those are my girlfriends's houses."],
        answer: "Those are my girlfriends' houses.",
        explanation: "Várias amigas → plural terminado em s → só o apóstrofo."
      },
      // ---- Of para coisas ----
      {
        id: "a10-mc-36",
        type: "mc",
        topic: "of-things",
        prompt: "Look at the roof ___ that building.",
        options: ["of", "'s", "from"],
        answer: "of",
        explanation: "Coisas e lugares usam of: the roof of that building (e não \"that building's roof\")."
      },
      {
        id: "a10-mc-37",
        type: "mc",
        topic: "of-things",
        prompt: "Qual frase está melhor?",
        options: [
          "What's the name of this town?",
          "What's this town's name?",
          "What's the name this town's?"
        ],
        answer: "What's the name of this town?",
        explanation: "Town é lugar → the name of this town. A forma com 's é evitada para coisas/lugares."
      },
      {
        id: "a10-mc-38",
        type: "mc",
        topic: "of-things",
        prompt: "We didn't see the beginning ___ the movie.",
        options: ["of", "to", "at"],
        answer: "of",
        explanation: "The beginning of the movie — parte de uma coisa → of."
      },
      {
        id: "a10-mc-39",
        type: "mc",
        topic: "of-things",
        prompt: "Madrid is the capital ___ Spain.",
        options: ["of", "'s", "from"],
        answer: "of",
        explanation: "The capital of Spain: país é lugar → of."
      },
      {
        id: "a10-mc-40",
        type: "mc",
        topic: "of-things",
        prompt: "Qual frase precisa de correção?",
        options: [
          "The car stopped at the street's end.",
          "The car stopped at the end of the street.",
          "My brother's job is interesting."
        ],
        answer: "The car stopped at the street's end.",
        explanation: "Para lugares usamos of: at the end of the street. As outras duas estão corretas (the end of the street e my brother's job)."
      },
      {
        id: "a10-mc-41",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual é a correção de \"Do you know the phone number of Simon?\"",
        options: [
          "Do you know Simon's phone number?",
          "Do you know the Simon phone number?",
          "Do you know the phone number's Simon?"
        ],
        answer: "Do you know Simon's phone number?",
        explanation: "Simon é pessoa → 's: Simon's phone number."
      },
      {
        id: "a10-mc-42",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual é a correção de \"The job of my brother is very interesting.\"",
        options: [
          "My brother's job is very interesting.",
          "The my brother job is very interesting.",
          "My brother job's is very interesting."
        ],
        answer: "My brother's job is very interesting.",
        explanation: "Com pessoas, preferimos 's: my brother's job."
      },
      {
        id: "a10-mc-43",
        type: "mc",
        topic: "error-correction",
        prompt: "Qual frase está correta?",
        options: [
          "The walls of this house are very thin.",
          "This house's walls are very thin.",
          "The walls' this house are very thin."
        ],
        answer: "The walls of this house are very thin.",
        explanation: "Casa é coisa → the walls of this house."
      },
      // ---- Whose ----
      {
        id: "a10-mc-44",
        type: "mc",
        topic: "whose",
        prompt: "___ bag is this? — It's Julia's.",
        options: ["Whose", "Who's", "Who"],
        answer: "Whose",
        explanation: "Pergunta de posse (de quem é) → whose."
      },
      {
        id: "a10-mc-45",
        type: "mc",
        topic: "whose",
        prompt: "___ coming to the party tonight? (= who is)",
        options: ["Who's", "Whose", "Who"],
        answer: "Who's",
        explanation: "Who's = who is. Whose é só para posse."
      },
      {
        id: "a10-mc-46",
        type: "mc",
        topic: "whose",
        prompt: "Whose shoes are these? — They're ___ .",
        options: ["my brother's", "my brother", "of my brother"],
        answer: "my brother's",
        explanation: "A resposta pode ser 's sozinho (they're my brother's = my brother's shoes)."
      },
      {
        id: "a10-mc-47",
        type: "mc",
        topic: "whose",
        prompt: "Qual destas perguntas está CORRETA?",
        options: ["Whose is this jacket?", "Who's jacket is this?", "Whose this jacket is?"],
        answer: "Whose is this jacket?",
        explanation: "Whose pode vir com o substantivo (Whose jacket is this?) ou sozinho (Whose is this?). \"Who's jacket\" está errado: who's = who is."
      },
      {
        id: "a10-mc-48",
        type: "mc",
        topic: "whose",
        prompt: "Whose is this umbrella? — It's ___ . (da minha mãe)",
        options: ["my mother's", "my mothers", "of my mother"],
        answer: "my mother's",
        explanation: "'s sem o substantivo: It's my mother's (umbrella)."
      },
      {
        id: "a10-mc-49",
        type: "mc",
        topic: "whose",
        prompt: "Whose books are these? — They're ___ .",
        options: ["the students'", "the student's", "students"],
        answer: "the students'",
        explanation: "Vários estudantes (plural em -s) → the students' (= os livros dos estudantes)."
      },
      // ---- Árvore genealógica (original) ----
      {
        id: "a10-mc-50",
        type: "mc",
        topic: "family-possessive",
        prompt: "Família: Helena e Carlos são casados. Eles têm um filho, Bruno, e uma filha, Clara. Clara é casada com Tiago, e eles têm um filho, Davi.\nHelena is ___ wife.",
        options: ["Carlos's", "Carlos", "of Carlos"],
        answer: "Carlos's",
        explanation: "Helena is Carlos's wife — a esposa do Carlos (posse com 's)."
      },
      {
        id: "a10-mc-51",
        type: "mc",
        topic: "family-possessive",
        prompt: "Na mesma família (Helena e Carlos; filhos Bruno e Clara; Clara e Tiago têm Davi): Bruno is Davi's ___ .",
        options: ["uncle", "father", "cousin"],
        answer: "uncle",
        explanation: "Bruno é irmão da mãe do Davi (Clara) → tio (uncle)."
      },
      {
        id: "a10-mc-52",
        type: "mc",
        topic: "family-possessive",
        prompt: "Na mesma família: Davi is Bruno's ___ .",
        options: ["nephew", "son", "brother"],
        answer: "nephew",
        explanation: "Davi é filho da irmã do Bruno → sobrinho (nephew)."
      },
      {
        id: "a10-mc-53",
        type: "mc",
        topic: "family-possessive",
        prompt: "Na mesma família: Tiago is Clara's ___ .",
        options: ["husband", "wife", "brother"],
        answer: "husband",
        explanation: "Tiago é o marido da Clara → Clara's husband."
      },
      {
        id: "a10-fill-14",
        type: "fill",
        topic: "family-possessive",
        prompt: "Na mesma família (Helena e Carlos; filhos Bruno e Clara; Clara e Tiago têm Davi): Clara is Bruno's ___ .",
        accept: ["sister"],
        explanation: "Clara é irmã do Bruno → Bruno's sister."
      },
      {
        id: "a10-fill-15",
        type: "fill",
        topic: "family-possessive",
        prompt: "Na mesma família: Helena is Davi's ___ . (a mãe da mãe dele)",
        accept: ["grandmother", "grandma"],
        explanation: "A mãe da mãe do Davi → avó (grandmother)."
      },
      // ---- Fill: possessivo e of ----
      {
        id: "a10-fill-16",
        type: "fill",
        topic: "possessive-s",
        prompt: "Reescreva: \"the car of my father\" → my ___ car.",
        accept: ["father's"],
        explanation: "Pessoa singular → my father's car."
      },
      {
        id: "a10-fill-17",
        type: "fill",
        topic: "possessive-s",
        prompt: "Reescreva: \"the house of my grandparents\" → my ___ house.",
        accept: ["grandparents'"],
        explanation: "Plural em -s → só o apóstrofo: my grandparents' house."
      },
      {
        id: "a10-fill-18",
        type: "fill",
        topic: "of-things",
        prompt: "Complete: Do you like the color ___ this coat?",
        accept: ["of"],
        explanation: "Casaco é coisa → the color of this coat. (Com pessoa seria Paula's favorite color.)"
      },
      {
        id: "a10-fill-19",
        type: "fill",
        topic: "of-things",
        prompt: "Complete: What is the name ___ this street?",
        accept: ["of"],
        explanation: "Rua é lugar → the name of this street."
      },
      {
        id: "a10-fill-20",
        type: "fill",
        topic: "of-things",
        prompt: "Complete: You can sit in the back ___ the car.",
        accept: ["of"],
        explanation: "The back of the car — parte de uma coisa → of."
      },
      {
        id: "a10-fill-21",
        type: "fill",
        topic: "whose",
        prompt: "Complete: ___ camera is this? — It's Marina's.",
        accept: ["whose"],
        explanation: "De quem é a câmera? → whose."
      },
      {
        id: "a10-fill-22",
        type: "fill",
        topic: "whose",
        prompt: "Complete (sem o substantivo): Whose ___ this? — It's mine.",
        accept: ["is"],
        explanation: "Whose is this? — whose pode ficar sozinho, e o verbo to be vem logo depois."
      }
    ],

    passages: [
      {
        id: "a10-passage-1",
        title: "Sábado na casa da vovó Dora",
        text:
          "Last Saturday, my cousins and I spent the day at our grandmother's house. Grandma Dora " +
          "lives by herself in a small house near the beach. When we arrived, she was in the " +
          "kitchen, talking to herself while she made a cake. She loves cooking and says she " +
          "learned everything by herself, without any recipe book. My cousin Pedro cut himself " +
          "with a knife while he was helping her, but it was only a small cut. Grandma put a " +
          "bandage on his finger and said, \"Be careful, Pedro! Don't hurt yourself again.\" " +
          "After lunch, my cousins' dog, Bolt, ran across the garden and looked at itself in a " +
          "puddle. We laughed a lot. In the evening, Pedro and I played cards. We always beat " +
          "each other at games, so the score was equal again. It was a wonderful day, and we " +
          "all enjoyed ourselves.",
        questions: [
          {
            id: "a10-r-1",
            type: "mc",
            topic: "reading-reflexive",
            prompt: "Where did the narrator spend the day?",
            options: ["At the grandmother's house", "At the beach hotel", "At a friend's house"],
            answer: "At the grandmother's house",
            explanation: "O texto diz \"at our grandmother's house\" (casa da avó, com 's)."
          },
          {
            id: "a10-r-2",
            type: "mc",
            topic: "reading-reflexive",
            prompt: "\"Grandma Dora lives by herself.\" O que isso quer dizer?",
            options: ["She lives alone.", "She lives with her cousins.", "She lives in her own bedroom."],
            answer: "She lives alone.",
            explanation: "By herself = sozinha."
          },
          {
            id: "a10-r-3",
            type: "mc",
            topic: "reading-reflexive",
            prompt: "What did Pedro do while helping in the kitchen?",
            options: ["He cut himself with a knife.", "He burned his hand.", "He broke a plate."],
            answer: "He cut himself with a knife.",
            explanation: "O texto diz \"Pedro cut himself with a knife\" — um pequeno corte."
          },
          {
            id: "a10-r-4",
            type: "mc",
            topic: "reading-reflexive",
            prompt: "Why does the text use \"cousins'\" in \"my cousins' dog\"?",
            options: [
              "Because the dog belongs to more than one cousin",
              "Because there is only one cousin",
              "Because it is a plural noun without -s"
            ],
            answer: "Because the dog belongs to more than one cousin",
            explanation: "Cousins é plural terminado em s → só o apóstrofo (cousins' = dos primos)."
          },
          {
            id: "a10-r-5",
            type: "mc",
            topic: "each-other",
            prompt: "\"Pedro and I always beat each other at games.\" What does it mean?",
            options: [
              "Sometimes Pedro wins and sometimes I win",
              "Pedro and I beat ourselves",
              "Pedro always wins"
            ],
            answer: "Sometimes Pedro wins and sometimes I win",
            explanation: "Each other = ação recíproca: um vence o outro, e o placar fica igual."
          }
        ]
      },
      {
        id: "a10-passage-2",
        title: "Achados e perdidos na escola (diálogo)",
        text:
          "Secretary: Hello! Can I help you?\n" +
          "Lucas: Yes, please. I'm looking for my sister's jacket. She left it in the gym yesterday.\n" +
          "Secretary: Let me see. Whose jacket is this one? It's blue.\n" +
          "Lucas: No, that isn't hers. Hers is red, and it has a small yellow star on the pocket.\n" +
          "Secretary: Oh, wait. Is this the one? There's a name on the label.\n" +
          "Lucas: Yes! That's it. It's Marta's. Thank you very much!\n" +
          "Secretary: You're welcome. And whose are these glasses? They're on the desk.\n" +
          "Lucas: I think they're the teacher's. She was in the room next to the gym.\n" +
          "Secretary: Great, I'll give them to her. Look at the door of the gym, by the way: someone " +
          "wrote the students' names on it.\n" +
          "Lucas: Haha, yes! My friends and I did that. We introduced ourselves to the new classmates.",
        questions: [
          {
            id: "a10-r-6",
            type: "mc",
            topic: "reading-possessive",
            prompt: "Whose jacket is Lucas looking for?",
            options: ["His sister's", "His teacher's", "His friend's"],
            answer: "His sister's",
            explanation: "Ele diz \"my sister's jacket\" — a jaqueta da irmã (Marta)."
          },
          {
            id: "a10-r-7",
            type: "mc",
            topic: "reading-possessive",
            prompt: "What color is Marta's jacket?",
            options: ["Red", "Blue", "Yellow"],
            answer: "Red",
            explanation: "Lucas diz que a dela é vermelha, com uma estrelinha amarela. A azul não é dela."
          },
          {
            id: "a10-r-8",
            type: "mc",
            topic: "reading-possessive",
            prompt: "Whose glasses are on the desk?",
            options: ["The teacher's", "Lucas's", "Marta's"],
            answer: "The teacher's",
            explanation: "Lucas acha que são da professora: \"they're the teacher's\" ('s sozinho, sem o substantivo)."
          },
          {
            id: "a10-r-9",
            type: "mc",
            topic: "reading-possessive",
            prompt: "In \"the door of the gym\", why does the text use \"of\" instead of 's?",
            options: [
              "Because the gym is a place/thing, not a person",
              "Because the door is plural",
              "Because the gym is big"
            ],
            answer: "Because the gym is a place/thing, not a person",
            explanation: "Com coisas e lugares usamos of: the door of the gym."
          },
          {
            id: "a10-r-10",
            type: "mc",
            topic: "reading-reflexive",
            prompt: "\"We introduced ourselves to the new classmates.\" Who introduced whom?",
            options: [
              "Lucas and his friends introduced themselves",
              "The classmates introduced Lucas",
              "Lucas introduced the teacher"
            ],
            answer: "Lucas and his friends introduced themselves",
            explanation: "Ourselves = nós (quem faz) apresentamos a nós mesmos (quem recebe)."
          }
        ]
      }
    ]
  });
})();
