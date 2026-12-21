// Aula 9 — Possessivos: possessive adjectives (my, your, his...) x possessive pronouns (mine, yours, his...)
// Baseado em: lesson_09_2026-10-26 (quadro "Personal Pronouns Chart" com as 5 colunas — subjective, objective,
// possessive adjective, possessive pronoun, reflexive — e os links de Test-English (A1 possessive adjectives)
// e Perfect English Grammar (possessive pronouns and possessive adjectives exercise 1)), e o PDF do Murphy
// (Basic Grammar in Use, unidades 60-65) com as respostas do Diego: o lote 2 mira nos erros reais das
// unidades 60-63 e cobre as 64-65, que estavam em branco.
// Frases e textos originais, inspirados nos exercícios da pasta.
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula9",
    label: "Aula 9",
    dateLabel: "26/10/2026",
    folder: "lesson_09_2026-10-26",

    theory: {
      title: "Possessivos: my x mine, your x yours, her x hers",
      explanation:
        "Em inglês existem duas formas de possessivo. O possessive adjective (my, your, his, her, its, " +
        "our, their) vem SEMPRE antes de um substantivo: my car, their house. O possessive pronoun " +
        "(mine, yours, his, hers, ours, theirs) fica SOZINHO, no lugar do substantivo, para não repetir: " +
        "\"This car is mine\" (= my car). Os dois concordam com o DONO, e não com a coisa possuída — " +
        "por isso \"Ana and her brother\" (o dono é a Ana → her), mesmo o irmão sendo homem. " +
        "O quadro completo tem 5 colunas: sujeito (I), objeto (me), possessive adjective (my), " +
        "possessive pronoun (mine) e reflexivo (myself).",
      examples: [
        { en: "This is my phone. That one is yours.", pt: "Este é o meu celular. Aquele é o seu (= your phone)." },
        { en: "Is this bag hers or his?", pt: "Essa bolsa é dela ou dele? (sozinhos, sem substantivo depois)" },
        { en: "Paulo lives with his sister and her husband.", pt: "Paulo mora com a irmã dele e o marido dela (cada possessivo segue o seu dono)." },
        { en: "The company changed its logo.", pt: "A empresa mudou o logotipo dela (its, sem apóstrofo)." },
        { en: "Our flat is small, but theirs is huge.", pt: "Nosso apartamento é pequeno, mas o deles é enorme." },
        { en: "Whose keys are these? — They're mine.", pt: "De quem são essas chaves? — São minhas." },
        { en: "She's a friend of mine.", pt: "Ela é uma amiga minha (a friend of + possessive pronoun)." }
      ],
      tips: [
        "Teste rápido: tem substantivo logo depois? → my/your/her/our/their. Não tem? → mine/yours/hers/ours/theirs.",
        "His é igual nas duas colunas (his car / the car is his). Its quase nunca é usado sozinho — prefira \"its\" antes de substantivo.",
        "Nenhum possessivo leva apóstrofo: its, yours, hers, ours, theirs. Com apóstrofo é contração: it's = it is, who's = who is.",
        "Pares que soam igual: its x it's, your x you're, their x there x they're, whose x who's.",
        "\"Seu/sua\" do português é ambíguo — em inglês escolha pelo dono: dele = his, dela = her, de você = your, deles/delas = their.",
        "Partes do corpo e roupas levam possessivo, não \"the\": I broke my arm, she washed her hair, put your coat on.",
        "Nunca use artigo junto com o possessivo: \"the my car\" está errado → my car. E \"a friend of mine\", não \"a friend of me\".",
        "Para dizer \"meu próprio\", use own depois do possessivo: my own room, their own business.",
        "Sujeito x objeto: antes do verbo é they (Where are they?); depois do verbo ou de preposição é them (I can't find them, for them).",
        "Reflexivo = a ação volta para quem faz (He hurt himself). By myself = sozinho. Each other = um ao outro (They know each other).",
        "Pessoa leva 's (my sister's house, Rafa's); plural com -s leva só o apóstrofo (my parents' car); coisa e lugar levam of (the end of the street)."
      ]
    },

    questions: [
      // ---- Possessive adjectives (antes do substantivo) ----
      {
        id: "a9-mc-1",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Larissa is talking to ___ grandmother on the phone.",
        options: ["her", "his", "hers"],
        answer: "her",
        explanation: "A dona é a Larissa (she) e vem um substantivo depois (grandmother) → possessive adjective \"her\"."
      },
      {
        id: "a9-mc-2",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Mr. and Mrs. Costa sold ___ old car last week.",
        options: ["their", "there", "they're"],
        answer: "their",
        explanation: "Os donos são \"Mr. and Mrs. Costa\" (they) → their + substantivo. \"There\" = lá/há; \"they're\" = they are."
      },
      {
        id: "a9-mc-3",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "The cat is sleeping in ___ basket.",
        options: ["its", "it's", "his"],
        answer: "its",
        explanation: "Animal sem gênero definido = it → possessivo \"its\" (sem apóstrofo). \"It's\" é \"it is\"."
      },
      {
        id: "a9-mc-4",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "We love ___ new neighbours. They're very friendly.",
        options: ["our", "ours", "us"],
        answer: "our",
        explanation: "Sujeito \"we\" e substantivo depois (neighbours) → our. \"Ours\" fica sozinho; \"us\" é objeto."
      },
      {
        id: "a9-mc-5",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Excuse me, is this ___ umbrella? I found it under the table.",
        options: ["your", "you're", "yours"],
        answer: "your",
        explanation: "Vem substantivo depois (umbrella) → your. \"You're\" = you are; \"yours\" não aceita substantivo depois."
      },
      {
        id: "a9-mc-6",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Rodrigo always forgets ___ password.",
        options: ["his", "her", "its"],
        answer: "his",
        explanation: "O dono é Rodrigo (he) → his."
      },
      {
        id: "a9-mc-7",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Fernanda and ___ brother are going to the concert.",
        options: ["her", "his", "their"],
        answer: "her",
        explanation: "O possessivo concorda com o dono (Fernanda → her), não com a pessoa possuída (o irmão). Erro comum: usar \"his\" porque irmão é homem."
      },
      {
        id: "a9-mc-8",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "I hurt ___ back at the gym yesterday.",
        options: ["my", "the", "mine"],
        answer: "my",
        explanation: "Com partes do corpo o inglês usa possessivo, não artigo: I hurt my back (em português: \"machuquei as costas\")."
      },
      {
        id: "a9-mc-9",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "The children are doing ___ homework in the kitchen.",
        options: ["their", "his", "theirs"],
        answer: "their",
        explanation: "\"The children\" = they → their + substantivo (homework)."
      },
      {
        id: "a9-mc-10",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "This hotel is famous for ___ swimming pool.",
        options: ["its", "it's", "their"],
        answer: "its",
        explanation: "O dono é \"this hotel\" (it) → its. Lembre: possessivo nunca tem apóstrofo."
      },
      {
        id: "a9-fill-1",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete com o possessivo: \"I have a dog. ___ name is Pipoca.\"",
        accept: ["its", "his", "her"],
        explanation: "Para animal, o normal é \"its\" (it). Se você trata o cachorro como alguém da família, \"his\"/\"her\" também é aceito."
      },
      {
        id: "a9-fill-2",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Thiago and I are brothers. ___ parents live in Natal.\"",
        accept: ["our"],
        explanation: "\"Thiago and I\" = we → our."
      },
      {
        id: "a9-fill-3",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Clara, is that ___ jacket on the chair?\"",
        accept: ["your"],
        explanation: "Falando com a Clara (you) e com substantivo depois (jacket) → your."
      },
      {
        id: "a9-fill-4",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"My aunt works from home. ___ office is in the living room.\"",
        accept: ["her"],
        explanation: "Aunt = she → her + office."
      },

      // ---- Possessive pronouns (sozinhos) ----
      {
        id: "a9-mc-11",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "That isn't my coffee. ___ is the one with milk.",
        options: ["Mine", "My", "Me"],
        answer: "Mine",
        explanation: "Não tem substantivo depois — \"mine\" substitui \"my coffee\"."
      },
      {
        id: "a9-mc-12",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Is this notebook Marina's? — Yes, it's ___.",
        options: ["hers", "her", "her's"],
        answer: "hers",
        explanation: "Sozinho no fim da frase → possessive pronoun \"hers\". Sem apóstrofo: \"her's\" não existe."
      },
      {
        id: "a9-mc-13",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Our garden is small, but ___ is enormous. (dos vizinhos)",
        options: ["theirs", "their", "they"],
        answer: "theirs",
        explanation: "\"Theirs\" = their garden. Como não repetimos o substantivo, usamos a forma sozinha."
      },
      {
        id: "a9-mc-14",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "You can't take that charger — it's ___! I need it.",
        options: ["mine", "my", "myself"],
        answer: "mine",
        explanation: "Fim da frase, sem substantivo → mine."
      },
      {
        id: "a9-mc-15",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "I've got my ticket. Have you got ___?",
        options: ["yours", "your", "you"],
        answer: "yours",
        explanation: "\"Yours\" = your ticket. \"Your\" precisaria de um substantivo logo depois."
      },
      {
        id: "a9-mc-16",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "This isn't Pedro's bike. ___ is red.",
        options: ["His", "Him", "He's"],
        answer: "His",
        explanation: "\"His\" serve nas duas colunas: his bike / the bike is his. Aqui está sozinho, = his bike."
      },
      {
        id: "a9-mc-17",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Those seats aren't free. They're ___. (nossos)",
        options: ["ours", "our", "us"],
        answer: "ours",
        explanation: "Sozinho, sem substantivo → ours."
      },
      {
        id: "a9-mc-18",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "___ phone is ringing? — I think it's Lucas's.",
        options: ["Whose", "Who's", "Who"],
        answer: "Whose",
        explanation: "\"Whose\" pergunta \"de quem\". \"Who's\" é contração de \"who is\"."
      },
      {
        id: "a9-mc-19",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Camila is an old friend of ___.",
        options: ["mine", "me", "my"],
        answer: "mine",
        explanation: "Estrutura fixa: a friend of + possessive pronoun → a friend of mine / of yours / of hers."
      },
      {
        id: "a9-fill-5",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete com o possessive pronoun: \"These aren't your keys. They're ___ .\" (meus)",
        accept: ["mine"],
        explanation: "my keys → mine."
      },
      {
        id: "a9-fill-6",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete: \"Is this pizza for you and Bruno? — Yes, it's ___ .\"",
        accept: ["ours"],
        explanation: "\"You and Bruno\" responde como \"we\" → our pizza → ours."
      },
      {
        id: "a9-fill-7",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete: \"My sister's room is tidy, but ___ is a mess.\" (o do meu irmão)",
        accept: ["his"],
        explanation: "his room → his (igual nas duas formas)."
      },
      {
        id: "a9-fill-8",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Reescreva sem repetir o substantivo: \"This is their table.\" → \"This table is ___ .\"",
        accept: ["theirs"],
        explanation: "their table → theirs."
      },

      // ---- Adjetivo x pronome na mesma frase ----
      {
        id: "a9-mc-20",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Can I borrow ___ pen? I left ___ at home.",
        options: ["your / mine", "yours / my", "your / my"],
        answer: "your / mine",
        explanation: "\"Your pen\" (com substantivo) e \"mine\" sozinho (= my pen)."
      },
      {
        id: "a9-mc-21",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Julia's hair is long, and ___ sister's is short. Actually, ___ is even shorter than mine.",
        options: ["her / hers", "hers / her", "her / her"],
        answer: "her / hers",
        explanation: "\"Her sister\" (antes de substantivo) e \"hers\" sozinho no lugar de \"her hair\"."
      },
      {
        id: "a9-mc-22",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "They showed us ___ photos, and we showed them ___.",
        options: ["their / ours", "theirs / our", "their / our"],
        answer: "their / ours",
        explanation: "\"Their photos\" (com substantivo) e \"ours\" sozinho (= our photos)."
      },
      {
        id: "a9-fill-9",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete com your ou yours: \"This bag is mine, and that one is ___ .\"",
        accept: ["yours"],
        explanation: "Sem substantivo depois → yours."
      },
      {
        id: "a9-fill-10",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete com our ou ours: \"___ flight leaves at 9, but theirs leaves at 11.\"",
        accept: ["our"],
        explanation: "Vem substantivo (flight) → our."
      },
      {
        id: "a9-multi-1",
        type: "multi",
        topic: "possessive-pronouns",
        prompt: "Complete com a forma certa (adjective ou pronoun):",
        blanks: [
          { label: "\"Whose glasses are these? Are they ___ ?\" (seus — de você)", accept: ["yours"] },
          { label: "\"No, ___ glasses are in my bag.\" (meus)", accept: ["my"] },
          { label: "\"Maybe they're Sofia's. She lost ___ yesterday.\"", accept: ["hers"] },
          { label: "\"I'll call ___ mum and ask.\" (da Sofia)", accept: ["her"] }
        ],
        explanation: "Substantivo depois → my/her. Sozinho → yours/hers (= your glasses / her glasses)."
      },
      {
        id: "a9-multi-2",
        type: "multi",
        topic: "possessive-adjectives",
        prompt: "Complete com its / it's, your / you're, their / there / they're:",
        blanks: [
          { label: "\"___ raining, take an umbrella.\"", accept: ["it's", "it is"] },
          { label: "\"The dog hurt ___ paw.\"", accept: ["its"] },
          { label: "\"___ late again! The class started at 7.\" (você está)", accept: ["you're", "you are"] },
          { label: "\"Is this ___ seat?\"", accept: ["your"] },
          { label: "\"The kids left ___ toys in the car.\"", accept: ["their"] },
          { label: "\"___ is a café near the station.\"", accept: ["there"] }
        ],
        explanation: "Com apóstrofo é contração (it's = it is, you're = you are, they're = they are). Possessivo nunca tem apóstrofo (its, your, their). \"There\" = há/lá."
      },

      // ---- Quadro completo: sujeito / objeto / possessivos / reflexivo ----
      {
        id: "a9-match-1",
        type: "match",
        topic: "pronoun-families",
        prompt: "Ligue cada possessive adjective ao possessive pronoun:",
        pairs: [
          { left: "my", right: "mine" },
          { left: "your", right: "yours" },
          { left: "her", right: "hers" },
          { left: "our", right: "ours" },
          { left: "their", right: "theirs" },
          { left: "his", right: "his" }
        ],
        explanation: "A maioria só ganha -s (yours, hers, ours, theirs); my → mine é irregular; his não muda."
      },
      {
        id: "a9-match-2",
        type: "match",
        topic: "pronoun-families",
        prompt: "Ligue cada pronome sujeito ao seu reflexivo:",
        pairs: [
          { left: "we", right: "ourselves" },
          { left: "she", right: "herself" },
          { left: "it", right: "itself" },
          { left: "they", right: "themselves" },
          { left: "you (plural)", right: "yourselves" }
        ],
        explanation: "No plural o reflexivo termina em -selves (ourselves, yourselves, themselves); no singular, em -self."
      },
      {
        id: "a9-match-3",
        type: "match",
        topic: "pronoun-families",
        prompt: "Classifique cada palavra pela coluna do quadro:",
        pairs: [
          { left: "them", right: "objective" },
          { left: "ours", right: "possessive pronoun" },
          { left: "their", right: "possessive adjective" },
          { left: "himself", right: "reflexive" },
          { left: "we", right: "subjective" },
          { left: "me", right: "objective" }
        ],
        explanation: "Subjective = quem faz (we); objective = quem recebe (me, them); possessive adjective vai antes do substantivo (their); possessive pronoun fica sozinho (ours); reflexive termina em -self/-selves."
      },
      {
        id: "a9-multi-3",
        type: "multi",
        topic: "pronoun-families",
        prompt: "Complete a linha do quadro para \"they\":",
        blanks: [
          { label: "Objective", accept: ["them"] },
          { label: "Possessive adjective", accept: ["their"] },
          { label: "Possessive pronoun", accept: ["theirs"] },
          { label: "Reflexive", accept: ["themselves"] }
        ],
        explanation: "they → them → their → theirs → themselves."
      },
      {
        id: "a9-multi-4",
        type: "multi",
        topic: "pronoun-families",
        prompt: "Complete a linha do quadro para \"she\":",
        blanks: [
          { label: "Objective", accept: ["her"] },
          { label: "Possessive adjective", accept: ["her"] },
          { label: "Possessive pronoun", accept: ["hers"] },
          { label: "Reflexive", accept: ["herself"] }
        ],
        explanation: "she → her → her → hers → herself. Repare que \"her\" aparece em duas colunas (objeto e possessive adjective)."
      },
      {
        id: "a9-mc-23",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "In \"I saw her at the bus stop\", the word \"her\" is...",
        options: ["an object pronoun", "a possessive adjective", "a possessive pronoun"],
        answer: "an object pronoun",
        explanation: "\"Her\" recebe a ação (eu vi QUEM? ela) e não tem substantivo depois → objeto. Em \"I saw her car\", seria possessive adjective."
      },
      {
        id: "a9-mc-24",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "My parents are visiting next week. I'm going to pick ___ up at the airport.",
        options: ["them", "their", "theirs"],
        answer: "them",
        explanation: "Depois do verbo, recebendo a ação, sem substantivo depois → objeto \"them\"."
      },
      {
        id: "a9-mc-25",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Be careful with that knife! Don't cut ___.",
        options: ["yourself", "your", "yours"],
        answer: "yourself",
        explanation: "A ação volta para quem faz (você se corta) → reflexivo yourself."
      },
      {
        id: "a9-mc-26",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "We painted the whole house ___. No help from anyone!",
        options: ["ourselves", "ours", "us"],
        answer: "ourselves",
        explanation: "\"Ourselves\" no fim = nós mesmos, sozinhos, sem ajuda."
      },

      // ---- Armadilhas de tradução (seu/sua, dele/dela) ----
      {
        id: "a9-mc-27",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Como se diz: \"O Marcos vendeu o carro dele.\"",
        options: ["Marcos sold his car.", "Marcos sold her car.", "Marcos sold the car of him."],
        answer: "Marcos sold his car.",
        explanation: "\"Dele\" com dono homem → his, antes do substantivo. \"The car of him\" não existe em inglês."
      },
      {
        id: "a9-mc-28",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Como se diz: \"A Paula ama o cachorro dela.\"",
        options: ["Paula loves her dog.", "Paula loves his dog.", "Paula loves the her dog."],
        answer: "Paula loves her dog.",
        explanation: "Dona mulher → her. Não importa se o cachorro é macho: o possessivo segue o DONO. E nunca \"the\" + possessivo."
      },
      {
        id: "a9-mc-29",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Como se diz: \"Os alunos esqueceram os livros deles.\"",
        options: ["The students forgot their books.", "The students forgot theirs books.", "The students forgot his books."],
        answer: "The students forgot their books.",
        explanation: "Donos no plural → their (sem -s, porque vem substantivo depois)."
      },
      {
        id: "a9-mc-30",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Como se diz: \"Essa casa é nossa.\"",
        options: ["This house is ours.", "This house is our.", "This house is our's."],
        answer: "This house is ours.",
        explanation: "Sozinho no fim → ours, sem apóstrofo."
      },
      {
        id: "a9-mc-31",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Como se diz: \"Ele é um colega meu.\"",
        options: ["He's a colleague of mine.", "He's a colleague of me.", "He's a my colleague."],
        answer: "He's a colleague of mine.",
        explanation: "\"Um ... meu\" = a ... of mine. \"A my colleague\" mistura artigo e possessivo, o que não pode."
      },
      {
        id: "a9-fill-11",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Traduza só o possessivo: \"A Bia e a mãe dela\" → \"Bia and ___ mother\"",
        accept: ["her"],
        explanation: "Dona = Bia (she) → her."
      },
      {
        id: "a9-fill-12",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Traduza: \"É seu?\" (falando com uma pessoa) → \"Is it ___ ?\"",
        accept: ["yours"],
        explanation: "Sozinho no fim → yours."
      },

      // ---- Achar o erro ----
      {
        id: "a9-mc-32",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Qual frase está ERRADA?",
        options: ["This book is your.", "This book is yours.", "This is your book."],
        answer: "This book is your.",
        explanation: "\"Your\" precisa de substantivo depois. Sozinho no fim, o certo é \"yours\"."
      },
      {
        id: "a9-mc-33",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Qual é a correção de \"The company lost it's best client.\"?",
        options: ["The company lost its best client.", "The company lost their's best client.", "The company lost it best client."],
        answer: "The company lost its best client.",
        explanation: "\"It's\" = it is. O possessivo é \"its\", sem apóstrofo."
      },
      {
        id: "a9-mc-34",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Uma destas frases tem erro. Qual?",
        options: ["Ana called his father.", "Ana called her father.", "Ana's father called her."],
        answer: "Ana called his father.",
        explanation: "Ana é a dona → her father. \"His\" seria o pai de outro homem."
      },
      {
        id: "a9-mc-35",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Qual frase está ERRADA?",
        options: ["Those are theirs bags.", "Those bags are theirs.", "Those are their bags."],
        answer: "Those are theirs bags.",
        explanation: "Antes de substantivo é \"their\" (sem -s): their bags. \"Theirs\" só sozinho."
      },
      {
        id: "a9-mc-36",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Qual é a correção de \"Who's car is parked outside?\"",
        options: ["Whose car is parked outside?", "Who car is parked outside?", "Whom car is parked outside?"],
        answer: "Whose car is parked outside?",
        explanation: "\"Who's\" = who is. Para perguntar \"de quem\" + substantivo, use whose."
      },
      {
        id: "a9-mc-37",
        type: "mc",
        topic: "error-pronouns",
        prompt: "Qual frase está correta?",
        options: ["I washed my hands before dinner.", "I washed the hands before dinner.", "I washed mine hands before dinner."],
        answer: "I washed my hands before dinner.",
        explanation: "Parte do corpo → possessivo (my hands), não artigo. \"Mine\" não vai antes de substantivo."
      },
      {
        id: "a9-fill-13",
        type: "fill",
        topic: "error-pronouns",
        prompt: "Corrija a frase digitando-a inteira: \"Is this you're phone?\"",
        accept: ["is this your phone", "is this your phone?"],
        explanation: "\"You're\" = you are. Possessivo antes de substantivo → your: Is this your phone?"
      },
      {
        id: "a9-fill-14",
        type: "fill",
        topic: "error-pronouns",
        prompt: "Corrija a frase digitando-a inteira: \"That idea was her's, not mine.\"",
        accept: ["that idea was hers, not mine", "that idea was hers not mine", "that idea was hers, not mine."],
        explanation: "Possessive pronoun não tem apóstrofo: hers."
      },

      // ---- 's e whose ----
      {
        id: "a9-mc-38",
        type: "mc",
        topic: "possessive-s",
        prompt: "Whose laptop is this? — It's ___.",
        options: ["Gabriel's", "Gabriel", "of Gabriel"],
        answer: "Gabriel's",
        explanation: "Com nome de pessoa usamos 's: Gabriel's (= o do Gabriel). Funciona como um possessive pronoun."
      },
      {
        id: "a9-mc-39",
        type: "mc",
        topic: "possessive-s",
        prompt: "Escolha a frase natural:",
        options: ["This is my parents' house.", "This is the house of my parents.", "This is my parent's houses."],
        answer: "This is my parents' house.",
        explanation: "Plural terminado em -s ganha só o apóstrofo: parents' house (a casa dos meus pais)."
      },
      {
        id: "a9-fill-15",
        type: "fill",
        topic: "possessive-s",
        prompt: "Responda com o possessive pronoun: \"Is this Rita's coat?\" — \"Yes, it's ___ .\"",
        accept: ["hers"],
        explanation: "Rita's coat → hers (dela, sozinho)."
      },
      {
        id: "a9-fill-16",
        type: "fill",
        topic: "possessive-s",
        prompt: "Responda com o possessive pronoun: \"Are these Leo and Nina's tickets?\" — \"Yes, they're ___ .\"",
        accept: ["theirs"],
        explanation: "Dois donos → theirs."
      },
      {
        id: "a9-mc-40",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Escolha a frase com \"own\" usada corretamente:",
        options: ["She wants her own room.", "She wants own her room.", "She wants a own room."],
        answer: "She wants her own room.",
        explanation: "\"Own\" (próprio) vem depois do possessivo: her own room, my own car."
      },

      // ---- Lote 2: estilo Murphy (Basic Grammar in Use, unidades 60-65), mirando nos erros reais do PDF ----
      // Sujeito x objeto (unidade 60)
      {
        id: "a9-multi-5",
        type: "multi",
        topic: "subject-object-pronouns",
        prompt: "Complete do mesmo jeito: uma pessoa quer encontrar a outra, mas a outra não quer.",
        blanks: [
          { label: "\"They want to meet him, but ___ doesn't want to meet them.\"", accept: ["he"] },
          { label: "\"He wants to meet them, but they don't want to meet ___ .\"", accept: ["him"] },
          { label: "\"You want to meet us, but ___ don't want to meet you.\"", accept: ["we"] },
          { label: "\"She wants to meet me, but I don't want to meet ___ .\"", accept: ["her"] },
          { label: "\"I want to meet you, but you don't want to meet ___ .\"", accept: ["me"] }
        ],
        explanation: "Antes do verbo vem o sujeito (he, we); depois do verbo vem o objeto (him, her, me)."
      },
      {
        id: "a9-mc-41",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "Mrs. Almeida is very rude. I don't like ___.",
        options: ["her", "him", "she"],
        answer: "her",
        explanation: "Mrs. é tratamento de mulher → objeto \"her\". Foi o que escapou no exercício 60.3 do Murphy (Mrs. + \"him\")."
      },
      {
        id: "a9-mc-42",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "Mr. Duarte is a great teacher. All the students like ___.",
        options: ["him", "her", "he"],
        answer: "him",
        explanation: "Mr. é tratamento de homem. Depois do verbo \"like\" vem o objeto → him."
      },
      {
        id: "a9-fill-17",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete: \"Ms. Tavares is my new boss. I really like ___ .\"",
        accept: ["her"],
        explanation: "Ms. (como Mrs. e Miss) é tratamento de mulher → her."
      },
      {
        id: "a9-match-4",
        type: "match",
        topic: "subject-object-pronouns",
        prompt: "Qual pronome objeto substitui cada um? (him, her, it ou them)",
        pairs: [
          { left: "Mr. Lima", right: "him" },
          { left: "Mrs. Lima", right: "her" },
          { left: "Mr. and Mrs. Lima", right: "them" },
          { left: "my laptop", right: "it" },
          { left: "my glasses", right: "them" },
          { left: "my keys", right: "them" }
        ],
        explanation: "Coisa no singular = it; qualquer plural (pessoas ou coisas) = them. Glasses e keys são plurais, então são them."
      },
      {
        id: "a9-mc-43",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "I can't find my glasses. Where are ___?",
        options: ["they", "them", "their"],
        answer: "they",
        explanation: "Em \"Where are ___?\" a lacuna é o SUJEITO do verbo are (eles estão onde?) → they. \"Them\" parece certo porque vem no fim, mas foi o erro do 60.4 (\"Where are them?\")."
      },
      {
        id: "a9-mc-44",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "The tickets? Where are ___? I can't see ___.",
        options: ["they / them", "them / them", "they / they"],
        answer: "they / them",
        explanation: "Sujeito de \"are\" → they. Objeto de \"see\" → them. A mesma coisa muda de forma conforme a função na frase."
      },
      {
        id: "a9-fill-18",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete: \"I bought new shoes, but I can't find them. Where are ___ ?\"",
        accept: ["they"],
        explanation: "Where are they? O pronome é sujeito de \"are\", mesmo vindo no fim da pergunta."
      },
      {
        id: "a9-mc-45",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "Júlia loves languages. ___ speaks three of them.",
        options: ["She", "Her", "Hers"],
        answer: "She",
        explanation: "Começa a frase e faz a ação (speaks) → sujeito \"she\"."
      },
      {
        id: "a9-mc-46",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "My sister has a new boss, a man called Otávio, but ___ doesn't like ___ very much.",
        options: ["she / him", "her / him", "she / he"],
        answer: "she / him",
        explanation: "Quem não gosta é a irmã (sujeito → she); de quem ela não gosta é o chefe (objeto → him)."
      },
      {
        id: "a9-mc-47",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "This coffee isn't for you. It's for ___.",
        options: ["me", "I", "my"],
        answer: "me",
        explanation: "Depois de preposição (for, to, with, of, at) vem sempre o objeto: for me, with us, at her."
      },
      {
        id: "a9-fill-19",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete: \"We're going to the beach. Do you want to come with ___ ?\"",
        accept: ["us"],
        explanation: "Depois de \"with\" vem o objeto: we → us."
      },
      {
        id: "a9-fill-20",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete: \"Spiders? I'm afraid of ___ .\"",
        accept: ["them"],
        explanation: "Spiders é plural, e depois da preposição \"of\" vem o objeto → them."
      },
      {
        id: "a9-fill-21",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete: \"I bought a new bag. Do you want to see ___ ?\"",
        accept: ["it"],
        explanation: "A bag = uma coisa, singular → it (igual como sujeito e como objeto)."
      },
      {
        id: "a9-fill-22",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete com like + pronome: \"This is my new bike. Do you ___ ?\"",
        accept: ["like it"],
        explanation: "A bike = it → Do you like it?"
      },
      {
        id: "a9-fill-23",
        type: "fill",
        topic: "subject-object-pronouns",
        prompt: "Complete com like + pronome: \"These are my new glasses. Do you ___ ?\"",
        accept: ["like them"],
        explanation: "Glasses é plural → Do you like them?"
      },
      {
        id: "a9-multi-6",
        type: "multi",
        topic: "subject-object-pronouns",
        prompt: "Complete com give + it/them + to + pessoa:",
        blanks: [
          { label: "\"She needs the charger. Can you ___ ?\"", accept: ["give it to her"] },
          { label: "\"I want those photos. Can you ___ ?\"", accept: ["give them to me"] },
          { label: "\"They need the money. Can you ___ ?\"", accept: ["give it to them"] },
          { label: "\"We need the keys. Can you ___ ?\"", accept: ["give them to us"] }
        ],
        explanation: "A ordem é give + coisa (it/them) + to + pessoa. Money é incontável, então é it; keys e photos são plurais, então são them."
      },

      // Possessivo segue o dono (unidade 61)
      {
        id: "a9-mc-48",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Caio has a brother and a sister. ___ brother is five, and ___ sister is two.",
        options: ["His / his", "His / her", "Her / his"],
        answer: "His / his",
        explanation: "O dono dos dois é o Caio → his nas duas partes. Foi o erro do 61.4 (\"his brother... her sister\"): a irmã é mulher, mas o dono continua sendo homem."
      },
      {
        id: "a9-mc-49",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Miguel is having lunch with ___ wife and ___ daughter.",
        options: ["his / his", "his / her", "her / her"],
        answer: "his / his",
        explanation: "Esposa e filha são mulheres, mas o dono da relação é o Miguel → his wife, his daughter."
      },
      {
        id: "a9-mc-50",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Aline has two brothers. ___ brothers both live in Manaus.",
        options: ["Her", "His", "Their"],
        answer: "Her",
        explanation: "Quem tem os irmãos é a Aline → her. O plural de \"brothers\" não muda nada, porque o possessivo não concorda com a coisa possuída."
      },
      {
        id: "a9-fill-24",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Otávio has a son and a daughter. ___ daughter is a doctor.\"",
        accept: ["his"],
        explanation: "A filha é do Otávio → his daughter, mesmo ela sendo mulher."
      },
      {
        id: "a9-mc-51",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Do you think most teachers like ___ students?",
        options: ["their", "his", "theirs"],
        answer: "their",
        explanation: "\"Most teachers\" é plural → their. \"Theirs\" não aceita substantivo depois."
      },
      {
        id: "a9-mc-52",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "Most teenagers in my city ___ with their families.",
        options: ["live", "lives", "living"],
        answer: "live",
        explanation: "\"Most teenagers\" é plural (they) → live, sem -s. Foi o que escapou no 61.2: o possessivo estava certo, mas o verbo ficou \"lives\"."
      },
      {
        id: "a9-fill-25",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete o verbo: \"Most people ___ (want) a better job.\"",
        accept: ["want"],
        explanation: "\"Most people\" é plural → want, sem -s."
      },
      {
        id: "a9-fill-26",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Are you going to comb ___ hair before the photo?\"",
        accept: ["your"],
        explanation: "Parte do corpo leva possessivo: your hair."
      },
      {
        id: "a9-multi-7",
        type: "multi",
        topic: "possessive-adjectives",
        prompt: "Complete com my/his/her/our/your/their + uma destas palavras: car, lunch, name, room, uniform, wallet.",
        blanks: [
          { label: "\"I can't pay. I don't have ___ .\"", accept: ["my wallet"] },
          { label: "\"Bruna is a nurse. ___ is white.\"", accept: ["her uniform"] },
          { label: "\"Please sit down and eat ___ .\"", accept: ["your lunch"] },
          { label: "\"Do you know that woman?\" \"I've seen her, but I don't know ___ .\"", accept: ["her name"] },
          { label: "\"The kids are cleaning ___ .\"", accept: ["their room"] },
          { label: "\"We came by taxi because ___ is at the garage.\"", accept: ["our car"] }
        ],
        explanation: "Sempre possessivo + substantivo. Quem define o possessivo é o dono (a Bruna → her; the kids → their; we → our)."
      },

      // Adjetivo x pronome e whose (unidade 62)
      {
        id: "a9-multi-8",
        type: "multi",
        topic: "possessive-pronouns",
        prompt: "Escolha a palavra certa e digite-a:",
        blanks: [
          { label: "\"It's my mistake, not ___ .\" (your/yours)", accept: ["yours"] },
          { label: "\"___ dog is bigger than hers.\" (My/Mine)", accept: ["my"] },
          { label: "\"My dog is bigger than ___ .\" (her/hers)", accept: ["hers"] },
          { label: "\"Their flat has a balcony. ___ doesn't.\" (Our/Ours)", accept: ["ours"] },
          { label: "\"Whose shoes are those? ___ or mine?\" (Your/Yours)", accept: ["yours"] },
          { label: "\"She's meeting ___ cousins tonight.\" (her/hers)", accept: ["her"] }
        ],
        explanation: "Substantivo logo depois → my, her. Sozinho, no lugar do substantivo → yours, hers, ours."
      },
      {
        id: "a9-multi-9",
        type: "multi",
        topic: "possessive-pronouns",
        prompt: "Complete com friend(s) of mine/yours/his/hers/ours:",
        blanks: [
          { label: "\"I went to the gym with a ___ .\" (um amigo meu)", accept: ["friend of mine"] },
          { label: "\"She went to Recife with some ___ .\" (uns amigos dela)", accept: ["friends of hers"] },
          { label: "\"Are those men ___ ?\" (amigos seus)", accept: ["friends of yours"] },
          { label: "\"Rafa is having lunch with a ___ .\" (um amigo dele)", accept: ["friend of his"] },
          { label: "\"We stayed with some ___ .\" (uns amigos nossos)", accept: ["friends of ours"] }
        ],
        explanation: "Depois de \"of\" nessa estrutura vem o possessive pronoun, nunca o objeto: a friend of mine, não \"a friend of me\"."
      },
      {
        id: "a9-mc-53",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "Qual pergunta está escrita corretamente?",
        options: ["Whose socks are these?", "Whos socks are these?", "Who's socks are these?"],
        answer: "Whose socks are these?",
        explanation: "A grafia é whose, com -e. No 62.4 apareceu \"Whos\", e \"who's\" é contração de \"who is\"."
      },
      {
        id: "a9-fill-27",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Monte a pergunta sobre o dono: você está segurando um casaco (coat).",
        accept: ["whose coat is this", "whose is this", "whose coat is that", "whose is that"],
        explanation: "Whose + coisa + is this? Whose também funciona sem o substantivo: Whose is this?"
      },
      {
        id: "a9-fill-28",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Monte a pergunta sobre o dono: você está segurando uns óculos (glasses).",
        accept: ["whose glasses are these", "whose are these", "whose glasses are those", "whose are those"],
        explanation: "Glasses é plural → are these. Whose glasses are these?"
      },
      {
        id: "a9-fill-29",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Responda usando um possessive pronoun: \"Whose scarf is this?\" (é da Camila)",
        accept: ["it's hers", "it is hers", "hers"],
        explanation: "Camila's scarf = her scarf → It's hers."
      },
      {
        id: "a9-fill-30",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Responda usando um possessive pronoun: \"Whose boots are these?\" (são suas e do seu irmão)",
        accept: ["they're ours", "they are ours", "ours"],
        explanation: "\"Eu e meu irmão\" = we → our boots → They're ours. Boots é plural, por isso they're."
      },

      // Tudo junto (unidade 63)
      {
        id: "a9-mc-54",
        type: "mc",
        topic: "possessive-adjectives",
        prompt: "They invited me to spend the weekend with them at ___ apartment.",
        options: ["their", "theirs", "them"],
        answer: "their",
        explanation: "Vem substantivo depois (apartment) → their. No 63.2 apareceu \"theirs\" antes de \"house\", mas essa forma só funciona sem o substantivo."
      },
      {
        id: "a9-multi-10",
        type: "multi",
        topic: "pronoun-families",
        prompt: "Complete do mesmo jeito (convite para passar o fim de semana):",
        blanks: [
          { label: "\"I invited her to spend the weekend with ___ at my place.\"", accept: ["me"] },
          { label: "\"My cousins invited us to spend the weekend with them at ___ place.\"", accept: ["their"] },
          { label: "\"She invited me to spend the weekend with ___ at her place.\"", accept: ["her"] },
          { label: "\"Did you invite them to spend the weekend with you at ___ place?\"", accept: ["your"] },
          { label: "\"We invited him to spend the weekend with ___ at our place.\"", accept: ["us"] }
        ],
        explanation: "Depois de \"with\" vem o objeto (me, us, her); antes de \"place\" vem o possessive adjective (their, your)."
      },
      {
        id: "a9-multi-11",
        type: "multi",
        topic: "possessive-pronouns",
        prompt: "Complete a troca de telefones com um possessive pronoun:",
        blanks: [
          { label: "\"I gave him my number, and he gave me ___ .\"", accept: ["his"] },
          { label: "\"She gave me her number, and I gave her ___ .\"", accept: ["mine"] },
          { label: "\"We gave them our number, and they gave us ___ .\"", accept: ["theirs"] },
          { label: "\"You gave her your number, and she gave you ___ .\"", accept: ["hers"] },
          { label: "\"He gave us his number, and we gave him ___ .\"", accept: ["ours"] }
        ],
        explanation: "O pronome fica sozinho, no lugar de \"number\", e pertence a quem está dando: he gave → his; I gave → mine."
      },
      {
        id: "a9-mc-55",
        type: "mc",
        topic: "subject-object-pronouns",
        prompt: "Where are my sunglasses? Where did I put ___?",
        options: ["them", "it", "they"],
        answer: "them",
        explanation: "Sunglasses é plural → them. No 63.4 apareceu \"it\" para falar de keys: confira sempre se a coisa está no singular ou no plural."
      },
      {
        id: "a9-mc-56",
        type: "mc",
        topic: "possessive-pronouns",
        prompt: "I can't find my pencil. Can I use ___? — Sure, here you are.",
        options: ["yours", "it", "your"],
        answer: "yours",
        explanation: "O lápis perdido é o meu; quero usar o SEU → yours (= your pencil). \"It\" seria o mesmo lápis que sumiu. Foi a pegadinha do 63.4."
      },
      {
        id: "a9-fill-31",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete: \"I forgot my umbrella. Can I borrow ___ ?\" (o seu)",
        accept: ["yours"],
        explanation: "Yours = your umbrella. O meu ficou em casa, então o que eu peço é o seu."
      },
      {
        id: "a9-fill-32",
        type: "fill",
        topic: "possessive-pronouns",
        prompt: "Complete: \"He didn't have a jacket, so she gave him ___ .\" (a dela)",
        accept: ["hers"],
        explanation: "Hers = her jacket."
      },
      {
        id: "a9-mc-57",
        type: "mc",
        topic: "pronoun-families",
        prompt: "\"Do you remember that man?\" \"Yes, I remember ___, but I forgot ___ name.\"",
        options: ["him / his", "his / him", "he / his"],
        answer: "him / his",
        explanation: "Depois do verbo \"remember\" → objeto (him). Antes do substantivo \"name\" → possessivo (his)."
      },
      {
        id: "a9-fill-33",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Do you remember those women?\" \"Yes, I remember them, but I forgot ___ names.\"",
        accept: ["their"],
        explanation: "Those women = they → their names."
      },
      {
        id: "a9-fill-34",
        type: "fill",
        topic: "possessive-adjectives",
        prompt: "Complete: \"Do you remember me?\" \"Yes, I remember you, but I forgot ___ name.\"",
        accept: ["your"],
        explanation: "Falando com a própria pessoa → your name."
      },

      // Reflexivos, by myself e each other (unidade 64, em branco no PDF)
      {
        id: "a9-multi-12",
        type: "multi",
        topic: "reflexive-pronouns",
        prompt: "Complete com myself/yourself/himself/herself/yourselves/themselves:",
        blanks: [
          { label: "\"It isn't his fault. I blame ___ .\"", accept: ["myself"] },
          { label: "\"Sandra loved her week in Bahia. She enjoyed ___ .\"", accept: ["herself"] },
          { label: "\"The kids had fun at the party. They enjoyed ___ .\"", accept: ["themselves"] },
          { label: "\"He touched the hot oven and burned ___ .\"", accept: ["himself"] },
          { label: "\"You two are going to Rio? Enjoy ___ !\"", accept: ["yourselves"] },
          { label: "\"It's your first day here. Please introduce ___ to the class.\" (uma pessoa)", accept: ["yourself"] }
        ],
        explanation: "O reflexivo aparece quando quem faz e quem recebe a ação são a mesma pessoa. Falando com uma pessoa é yourself; com duas ou mais, yourselves."
      },
      {
        id: "a9-mc-58",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Tiago is checking his tie. He's looking at ___ in the mirror.",
        options: ["himself", "him", "his"],
        answer: "himself",
        explanation: "A mesma pessoa olha e é olhada → himself. \"He's looking at him\" seria olhando para outro homem."
      },
      {
        id: "a9-mc-59",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "O que quer dizer \"Bruna is drawing him\"?",
        options: ["Ela está desenhando outra pessoa, um homem.", "Ela está desenhando a si mesma.", "Eles estão desenhando um ao outro."],
        answer: "Ela está desenhando outra pessoa, um homem.",
        explanation: "\"Him\" é objeto comum: são duas pessoas diferentes. A si mesma seria \"herself\"; um ao outro seria \"each other\"."
      },
      {
        id: "a9-mc-60",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Some students sing to ___ when they're nervous.",
        options: ["themselves", "them", "each other"],
        answer: "themselves",
        explanation: "Cada aluno canta para si mesmo → themselves. \"Them\" seria cantar para outras pessoas."
      },
      {
        id: "a9-mc-61",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "\"Did Tiago travel with friends?\" \"No, he travelled ___.\"",
        options: ["by himself", "by him", "with himself"],
        answer: "by himself",
        explanation: "By + reflexivo = sozinho: by myself, by himself, by themselves."
      },
      {
        id: "a9-multi-13",
        type: "multi",
        topic: "reflexive-pronouns",
        prompt: "Troque \"alone\" por by myself/by yourself/by herself etc.:",
        blanks: [
          { label: "\"Ana works alone.\" → \"Ana works ___ .\"", accept: ["by herself"] },
          { label: "\"I went to the beach alone.\" → \"I went to the beach ___ .\"", accept: ["by myself"] },
          { label: "\"Don't walk home alone!\" (uma pessoa) → \"Don't walk home ___ !\"", accept: ["by yourself"] },
          { label: "\"My grandparents travel alone.\" → \"My grandparents travel ___ .\"", accept: ["by themselves"] },
          { label: "\"We did the work alone.\" → \"We did the work ___ .\"", accept: ["by ourselves"] }
        ],
        explanation: "O reflexivo acompanha o sujeito: Ana → herself, I → myself, you → yourself, my grandparents → themselves, we → ourselves."
      },
      {
        id: "a9-fill-35",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Escreva a frase com each other. Rafa: \"I can't hear her.\" Bia: \"I can't hear him.\" → They...",
        accept: ["they can't hear each other", "they cannot hear each other", "can't hear each other"],
        explanation: "Ele não ouve ela e ela não ouve ele → They can't hear each other (um ao outro)."
      },
      {
        id: "a9-fill-36",
        type: "fill",
        topic: "reflexive-pronouns",
        prompt: "Escreva a frase com each other. Duda: \"I send him messages.\" Leo: \"I send her messages.\" → They...",
        accept: ["they send each other messages", "they send messages to each other", "send each other messages", "send messages to each other"],
        explanation: "A ação vai nos dois sentidos → each other: They send each other messages."
      },
      {
        id: "a9-mc-62",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Léo and Ana looked at ___ and smiled. (ele olhou para ela, ela olhou para ele)",
        options: ["each other", "themselves", "them"],
        answer: "each other",
        explanation: "Um olha para o outro → each other. \"Themselves\" seria cada um olhando para si mesmo."
      },
      {
        id: "a9-mc-63",
        type: "mc",
        topic: "reflexive-pronouns",
        prompt: "Léo and Ana looked at ___ in the shop window. (cada um olhou para o próprio reflexo)",
        options: ["themselves", "each other", "them"],
        answer: "themselves",
        explanation: "Cada um olha para si mesmo → themselves: he looked at himself, she looked at herself."
      },
      {
        id: "a9-multi-14",
        type: "multi",
        topic: "reflexive-pronouns",
        prompt: "Complete com each other, ourselves/yourselves ou us/them:",
        blanks: [
          { label: "\"You can teach Rui, and Rui can teach you. So you and Rui can teach ___ .\"", accept: ["each other"] },
          { label: "\"There's coffee in the kitchen. If you and Bia are thirsty, you can help ___ .\"", accept: ["yourselves"] },
          { label: "\"We didn't go to Carlos's wedding. He didn't invite ___ .\"", accept: ["us"] },
          { label: "\"When we go to the beach, we always enjoy ___ .\"", accept: ["ourselves"] },
          { label: "\"Who are those men? Do you work with ___ ?\"", accept: ["them"] },
          { label: "\"Bruna and Elis were neighbors, but they never call ___ now.\"", accept: ["each other"] }
        ],
        explanation: "Ação entre duas pessoas → each other. Ação que volta para quem faz → -selves. Ação que vai para outra pessoa → us/them."
      },

      // 's, s' e of (unidade 65, em branco no PDF)
      {
        id: "a9-mc-64",
        type: "mc",
        topic: "possessive-s",
        prompt: "Qual frase é a mais natural em inglês?",
        options: ["I stayed at my aunt's house.", "I stayed at the house of my aunt.", "I stayed at my aunt house."],
        answer: "I stayed at my aunt's house.",
        explanation: "Para pessoas usamos 's: my aunt's house. \"The house of my aunt\" é tradução ao pé da letra do português."
      },
      {
        id: "a9-mc-65",
        type: "mc",
        topic: "possessive-s",
        prompt: "Qual frase é a mais natural em inglês?",
        options: ["Sign your name at the bottom of the form.", "Sign your name at the form's bottom.", "Sign your name at the form bottom's."],
        answer: "Sign your name at the bottom of the form.",
        explanation: "Para coisas e lugares normalmente usamos of: the bottom of the form, the end of the street."
      },
      {
        id: "a9-mc-66",
        type: "mc",
        topic: "possessive-s",
        prompt: "\"My friends' car is new.\" Quantos amigos são donos do carro?",
        options: ["Dois ou mais", "Só um", "Não dá para saber"],
        answer: "Dois ou mais",
        explanation: "Apóstrofo depois do -s (friends') = plural. Um amigo só seria my friend's car."
      },
      {
        id: "a9-mc-67",
        type: "mc",
        topic: "possessive-s",
        prompt: "Nina's bike is newer than ___.",
        options: ["Bia's", "Bia", "of Bia"],
        answer: "Bia's",
        explanation: "O 's pode ficar sem substantivo depois, para não repetir: Bia's = Bia's bike."
      },
      {
        id: "a9-fill-37",
        type: "fill",
        topic: "possessive-s",
        prompt: "Complete: \"Where are you going after class?\" \"I'm going to ___ .\" (à casa do Rafa)",
        accept: ["rafa's"],
        explanation: "Rafa's = Rafa's house. É comum omitir \"house\" nessa estrutura."
      },
      {
        id: "a9-fill-38",
        type: "fill",
        topic: "possessive-s",
        prompt: "Responda com uma palavra só: \"Whose is this red cap?\" (é da Clara)",
        accept: ["clara's"],
        explanation: "Com nome de pessoa e sem substantivo depois: Clara's."
      },
      {
        id: "a9-fill-39",
        type: "fill",
        topic: "possessive-s",
        prompt: "Complete com 's ou ': \"My ___ flat is near the park.\" (dos meus pais: parents)",
        accept: ["parents'"],
        explanation: "Plural terminado em -s ganha só o apóstrofo: my parents' flat."
      },
      {
        id: "a9-fill-40",
        type: "fill",
        topic: "possessive-s",
        prompt: "Complete com 's ou ': \"The ___ books are on the table.\" (dos alunos: students)",
        accept: ["students'"],
        explanation: "Vários alunos → students'. Um aluno só seria the student's books."
      },
      {
        id: "a9-multi-15",
        type: "multi",
        topic: "possessive-s",
        prompt: "O trecho entre [ ] está bom? Se sim, digite ok. Se não, digite só o trecho corrigido.",
        blanks: [
          { label: "\"Do you have [the email of Marcos]?\"", accept: ["marcos's email", "marcos' email"] },
          { label: "\"[The door of this room] is broken.\"", accept: ["ok"] },
          { label: "\"[The boss of my wife] is very kind.\"", accept: ["my wife's boss"] },
          { label: "\"Did you see [the new car of Sofia]?\"", accept: ["sofia's new car"] },
          { label: "\"[The house of my grandparents] is old.\"", accept: ["my grandparents' house"] },
          { label: "\"We parked at [the end of the road].\"", accept: ["ok"] },
          { label: "\"[The favorite band of Lucas] is from Brazil.\"", accept: ["lucas's favorite band", "lucas' favorite band"] }
        ],
        explanation: "Pessoa → 's (my wife's boss), plural com -s → só o apóstrofo (my grandparents' house). Coisa e lugar → of (the door of this room, the end of the road)."
      }
    ],

    passages: [
      {
        id: "a9-passage-1",
        title: "A mudança da família Ribeiro",
        text:
          "The Ribeiro family is moving to a new apartment this weekend, and everybody is packing their " +
          "things. Carla, the mother, is putting her books into boxes. Her husband, André, is taking care " +
          "of the kitchen, but most of the plates are hers — André only owns a few mugs. Their son, Davi, " +
          "is twelve and he wants his own bedroom in the new place. His sister Lia is nine, and she says the " +
          "biggest room should be hers. \"It isn't fair,\" says Davi. \"My room was always smaller than yours!\" " +
          "Their dog, Tufão, doesn't care: he is sleeping in his basket, next to a box with the word \"OURS\" " +
          "written on it. Nobody knows whose box it is, so Carla opens it. Inside are old photos of the " +
          "family — so, in a way, the box belongs to all of them.",
        questions: [
          {
            id: "a9-r-1",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Who owns most of the plates?",
            options: ["Carla", "André", "Davi"],
            answer: "Carla",
            explanation: "\"most of the plates are hers\" — \"hers\" se refere à Carla, a mãe."
          },
          {
            id: "a9-r-2",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "What does Davi want in the new apartment?",
            options: ["His own bedroom", "A bigger kitchen", "A new dog"],
            answer: "His own bedroom",
            explanation: "\"he wants his own bedroom in the new place\"."
          },
          {
            id: "a9-r-3",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "In \"the biggest room should be hers\", \"hers\" means...",
            options: ["Lia's room", "Carla's room", "the dog's room"],
            answer: "Lia's room",
            explanation: "Quem fala é a Lia (\"she says\"), então \"hers\" = o quarto dela, da Lia."
          },
          {
            id: "a9-r-4",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "In \"My room was always smaller than yours!\", who is Davi talking to?",
            options: ["His sister Lia", "His father", "The dog"],
            answer: "His sister Lia",
            explanation: "Davi responde à Lia: \"yours\" = your room, o quarto dela."
          },
          {
            id: "a9-r-5",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Why does Carla open the box?",
            options: ["Because nobody knows whose box it is", "Because it is hers", "Because the dog is inside"],
            answer: "Because nobody knows whose box it is",
            explanation: "\"Nobody knows whose box it is, so Carla opens it.\" — whose = de quem."
          },
          {
            id: "a9-r-6",
            type: "mc",
            topic: "possessive-adjectives",
            prompt: "In \"he is sleeping in his basket\", \"his\" refers to...",
            options: ["Tufão, the dog", "Davi", "André"],
            answer: "Tufão, the dog",
            explanation: "O sujeito da frase é o cachorro Tufão (tratado como \"he\"), então \"his basket\" é a caminha dele."
          }
        ]
      },
      {
        id: "a9-passage-2",
        title: "Achados e perdidos no escritório (diálogo)",
        text:
          "Renata: Hi, Igor! Someone left a blue scarf in the meeting room. Is it yours?\n" +
          "Igor: No, it isn't mine. Mine is grey. Maybe it's Paula's — she was there this morning.\n" +
          "Renata: I asked her already. She says hers is in her car.\n" +
          "Igor: What about the two interns? They had their meeting there at ten.\n" +
          "Renata: Good idea. Oh, and there's also a phone charger. Whose is it?\n" +
          "Igor: That one is ours! Our team uses it every day. Thanks, Renata.\n" +
          "Renata: No problem. I'll send a message to the interns about the scarf.",
        questions: [
          {
            id: "a9-r-7",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "What colour is Igor's scarf?",
            options: ["Grey", "Blue", "He doesn't have a scarf"],
            answer: "Grey",
            explanation: "\"No, it isn't mine. Mine is grey.\" — \"mine\" = my scarf."
          },
          {
            id: "a9-r-8",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Where is Paula's scarf?",
            options: ["In her car", "In the meeting room", "On her desk"],
            answer: "In her car",
            explanation: "\"She says hers is in her car.\" — hers = her scarf."
          },
          {
            id: "a9-r-9",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Who does the phone charger belong to?",
            options: ["Igor's team", "Renata", "The interns"],
            answer: "Igor's team",
            explanation: "Igor diz \"That one is ours! Our team uses it every day.\""
          },
          {
            id: "a9-r-10",
            type: "mc",
            topic: "possessive-pronouns",
            prompt: "In \"She says hers is in her car\", why are there two different words (hers / her)?",
            options: [
              "\"Hers\" stands alone; \"her\" comes before a noun (car)",
              "\"Hers\" is plural and \"her\" is singular",
              "They mean different people"
            ],
            answer: "\"Hers\" stands alone; \"her\" comes before a noun (car)",
            explanation: "As duas se referem à Paula. \"Hers\" substitui \"her scarf\"; \"her\" vem antes do substantivo \"car\"."
          },
          {
            id: "a9-r-11",
            type: "mc",
            topic: "possessive-adjectives",
            prompt: "\"They had their meeting there at ten.\" Which word is the possessive?",
            options: ["their", "there", "they"],
            answer: "their",
            explanation: "\"Their\" = deles (possessivo). \"There\" = lá; \"they\" = eles (sujeito)."
          }
        ]
      },
      {
        id: "a9-passage-3",
        title: "A árvore da família de Dalva e Rui",
        text:
          "Dalva and Rui are married. They have three children: two sons, Caio and Teo, and a daughter, " +
          "Nina. Nina is married to Igor. Nina and Igor have two children, a girl called Lara and a boy " +
          "called Beto. Caio and Teo are not married.",
        questions: [
          {
            id: "a9-r-12",
            type: "multi",
            topic: "possessive-adjectives",
            prompt: "Use a árvore e complete com his, her ou their:",
            blanks: [
              { label: "\"I saw Nina with ___ husband, Igor.\"", accept: ["her"] },
              { label: "\"I saw Igor with ___ wife, Nina.\"", accept: ["his"] },
              { label: "\"I saw Caio with ___ brother, Teo.\"", accept: ["his"] },
              { label: "\"I saw Nina with ___ brother, Caio.\"", accept: ["her"] },
              { label: "\"I saw Nina with ___ parents.\"", accept: ["her"] },
              { label: "\"I saw Dalva and Rui with ___ son, Teo.\"", accept: ["their"] },
              { label: "\"I saw Lara and Beto with ___ parents.\"", accept: ["their"] }
            ],
            explanation: "Olhe só para quem vem antes de \"with\": esse é o dono. Igor → his wife; Nina → her brother; Dalva and Rui → their son."
          },
          {
            id: "a9-r-13",
            type: "multi",
            topic: "possessive-s",
            prompt: "Use a árvore e complete com a pessoa + 's:",
            blanks: [
              { label: "\"Rui is ___ husband.\"", accept: ["dalva's"] },
              { label: "\"Nina is ___ wife.\"", accept: ["igor's"] },
              { label: "\"Lara is ___ daughter.\" (a mãe dela)", accept: ["nina's"] },
              { label: "\"Beto is ___ son.\" (o pai dele)", accept: ["igor's"] }
            ],
            explanation: "Pessoa + 's + relação de parentesco: Dalva's husband, Igor's wife."
          },
          {
            id: "a9-r-14",
            type: "multi",
            topic: "possessive-s",
            prompt: "Use a árvore e complete com a relação (daughter, grandmother, sister ou uncle):",
            blanks: [
              { label: "\"Caio is Lara's ___ .\"", accept: ["uncle"] },
              { label: "\"Nina is Caio's ___ .\"", accept: ["sister"] },
              { label: "\"Dalva is Beto's ___ .\"", accept: ["grandmother"] },
              { label: "\"Nina is Rui's ___ .\"", accept: ["daughter"] }
            ],
            explanation: "Caio é irmão da mãe da Lara → uncle. Nina é irmã do Caio → sister. Dalva é mãe da mãe do Beto → grandmother. Nina é filha do Rui → daughter."
          },
          {
            id: "a9-r-15",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Who is Teo's sister?",
            options: ["Nina", "Lara", "Dalva"],
            answer: "Nina",
            explanation: "Dalva e Rui têm dois filhos, Caio e Teo, e uma filha, Nina. Lara é sobrinha do Teo."
          }
        ]
      },
      {
        id: "a9-passage-4",
        title: "Vera e Joana no Chile",
        text:
          "Vera and Joana have known each other since school. Last July they went to Chile by themselves, " +
          "without their families. Vera's suitcase was huge, but Joana's was very small, so Joana kept some " +
          "of her clothes in Vera's. On the second day, Vera fell on the ice and hurt herself. Joana took " +
          "her to a clinic and paid for the taxi. \"Don't blame yourself,\" the doctor said to Vera. \"This " +
          "ice is dangerous.\" On the last night, they had dinner with some friends of Joana's from " +
          "university, and one of them, Mateo, lent Vera his coat, because hers was wet. \"We really enjoyed " +
          "ourselves,\" Vera says now. The two women still call each other every week.",
        questions: [
          {
            id: "a9-r-16",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Who had a very small suitcase?",
            options: ["Joana", "Vera", "Both of them"],
            answer: "Joana",
            explanation: "\"Vera's suitcase was huge, but Joana's was very small\": Joana's = Joana's suitcase."
          },
          {
            id: "a9-r-17",
            type: "mc",
            topic: "reflexive-pronouns",
            prompt: "In the text, \"they went to Chile by themselves\" means they went...",
            options: ["without other people", "with their families", "by plane"],
            answer: "without other people",
            explanation: "By + reflexivo = sozinhos. O próprio texto completa: \"without their families\"."
          },
          {
            id: "a9-r-18",
            type: "mc",
            topic: "reading-pronouns",
            prompt: "Who hurt herself on the ice?",
            options: ["Vera", "Joana", "The doctor"],
            answer: "Vera",
            explanation: "\"Vera fell on the ice and hurt herself\": herself = a própria Vera."
          },
          {
            id: "a9-r-19",
            type: "mc",
            topic: "possessive-pronouns",
            prompt: "In \"Mateo lent Vera his coat, because hers was wet\", \"hers\" means...",
            options: ["Vera's coat", "Joana's coat", "Mateo's coat"],
            answer: "Vera's coat",
            explanation: "\"His\" é o casaco do Mateo; \"hers\" é o casaco da Vera, que estava molhado."
          },
          {
            id: "a9-r-20",
            type: "mc",
            topic: "reflexive-pronouns",
            prompt: "\"The two women still call each other every week\" means...",
            options: [
              "Vera calls Joana, and Joana calls Vera.",
              "Each woman calls herself.",
              "They call other friends."
            ],
            answer: "Vera calls Joana, and Joana calls Vera.",
            explanation: "Each other = uma à outra, a ação vai nos dois sentidos."
          },
          {
            id: "a9-r-21",
            type: "mc",
            topic: "possessive-pronouns",
            prompt: "\"some friends of Joana's\" means...",
            options: ["friends that Joana has", "friends that Vera has", "Joana's family"],
            answer: "friends that Joana has",
            explanation: "A friend of + dono: a friend of Joana's, a friend of hers."
          }
        ]
      }
    ]
  });
})();
