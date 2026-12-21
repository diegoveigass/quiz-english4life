// Aula 11 — Pronomes indefinidos: something, anybody, nothing, everywhere... (some-/any-/no-/every-)
// Baseado em: lesson_11_2026-11-17 (Oxford Practice Grammar Basic, unidade 62 "Something, anybody,
// nothing, etc." — págs. 134-135 — e o quadro de uso some-/any-/no-/every- em afirmativa,
// negativa e pergunta). Links indicados na pasta (aux.txt): Test-English, British Council, Ellii.
// Frases e textos originais, inspirados nos exercícios da pasta.
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula11",
    label: "Aula 11",
    dateLabel: "17/11/2026",
    folder: "lesson_11_2026-11-17",

    theory: {
      title: "Pronomes indefinidos: something, anybody, nothing, everywhere...",
      explanation:
        "Juntamos some-, any-, no- e every- com -thing (coisa), -body/-one (pessoa) e -where (lugar): " +
        "something = alguma coisa, somebody/someone = alguém, somewhere = algum lugar. " +
        "Some- vai em frases afirmativas; any- vai em frases negativas e em perguntas; " +
        "no- (nothing, nobody, no one, nowhere) já é negativo, então vai com o verbo AFIRMATIVO " +
        "(\"I saw nobody\", nunca \"I didn't see nobody\"); every- (everything, everybody, everywhere) " +
        "significa tudo/todos/todo lugar e funciona nos três tipos de frase. Todos levam verbo no SINGULAR " +
        "(\"Everybody is here\") e podem vir seguidos de else (outro) ou de um adjetivo (\"something strange\").",
      table: {
        title: "Colinha: onde cada um aparece",
        headers: ["Afirmativa", "Negativa", "Pergunta"],
        rows: [
          { label: "NO-", cells: [true, false, false] },
          { label: "SOME-", cells: [true, false, false] },
          { label: "ANY-", cells: [false, true, true] },
          { label: "EVERY-", cells: [true, true, true] }
        ],
        note:
          "+ -thing (coisa) · -body / -one (pessoa) · -where (lugar). " +
          "NO- só com verbo afirmativo: \"There was nobody\" = \"There wasn't anybody\". " +
          "Exceção: some- aparece em pergunta de oferta/pedido (\"Would you like something to drink?\")."
      },
      examples: [
        { en: "Somebody left a message for you.", pt: "Alguém deixou um recado para você." },
        { en: "I didn't buy anything at the market.", pt: "Eu não comprei nada na feira (negativa → any-)." },
        { en: "Did anyone call while I was out?", pt: "Alguém ligou enquanto eu estava fora? (pergunta → any-)" },
        { en: "I bought nothing at the market.", pt: "Não comprei nada na feira (nothing + verbo afirmativo)." },
        { en: "Nobody answered the door.", pt: "Ninguém atendeu a porta." },
        { en: "Everybody is waiting for you.", pt: "Todo mundo está esperando você (verbo no singular: is)." },
        { en: "I've looked everywhere for my keys.", pt: "Procurei minhas chaves em todo lugar." },
        { en: "Let's go somewhere else.", pt: "Vamos para outro lugar (else = outro)." },
        { en: "Is there anything good on TV?", pt: "Tem alguma coisa boa na TV? (adjetivo DEPOIS: anything good)" }
      ],
      tips: [
        "-body e -one são a mesma coisa: somebody = someone, anybody = anyone, nobody = no one (separado!), everybody = everyone.",
        "Dupla negativa não existe em inglês: \"I don't know nobody\" ✗ → \"I don't know anybody\" ou \"I know nobody\" ✓.",
        "Nothing/nobody/nowhere podem responder sozinhos: \"What did you buy?\" — \"Nothing.\"",
        "Verbo sempre no singular: Everyone IS, Nobody WAS, Something HAS happened (mesmo everyone sendo 'todos').",
        "Adjetivo e else vêm DEPOIS: something strange, nothing new, somebody else, nowhere else (nunca \"strange something\").",
        "Ofertas e pedidos usam some- mesmo sendo pergunta: \"Can I get you something?\", \"Could somebody help me?\"",
        "Atenção ao sentido: \"anybody\" na afirmativa = qualquer pessoa (\"Anybody can learn this\")."
      ]
    },

    questions: [
      // ---------- some- em afirmativas ----------
      {
        id: "a11-mc-1",
        type: "mc",
        topic: "indefinite-some",
        prompt: "I can hear ___ in the kitchen. Is it the cat?",
        options: ["something", "anything", "nothing"],
        answer: "something",
        explanation: "Frase afirmativa e você não sabe exatamente o que é → something (alguma coisa)."
      },
      {
        id: "a11-mc-2",
        type: "mc",
        topic: "indefinite-some",
        prompt: "___ called this morning, but they didn't leave a name.",
        options: ["Somebody", "Anybody", "Everybody"],
        answer: "Somebody",
        explanation: "Uma pessoa desconhecida, em frase afirmativa → Somebody (alguém)."
      },
      {
        id: "a11-mc-3",
        type: "mc",
        topic: "indefinite-some",
        prompt: "My grandparents live ___ near the coast, but I don't remember the town.",
        options: ["somewhere", "anywhere", "nowhere"],
        answer: "somewhere",
        explanation: "Um lugar (não sei qual), frase afirmativa → somewhere."
      },
      {
        id: "a11-fill-1",
        type: "fill",
        topic: "indefinite-some",
        prompt: "Complete com uma palavra (pessoa, frase afirmativa): ___ took my umbrella by mistake.",
        accept: ["somebody", "someone"],
        explanation: "Pessoa desconhecida em afirmativa → somebody ou someone (são iguais)."
      },
      {
        id: "a11-fill-2",
        type: "fill",
        topic: "indefinite-some",
        prompt: "Complete com uma palavra (coisa, frase afirmativa): I'm hungry. I need ___ to eat.",
        accept: ["something"],
        explanation: "Coisa indefinida em frase afirmativa → something."
      },
      {
        id: "a11-mc-4",
        type: "mc",
        topic: "indefinite-some",
        prompt: "Qual é a pergunta correta para OFERECER algo a uma visita?",
        options: ["Would you like something to drink?", "Would you like nothing to drink?", "Would you like everything to drink?"],
        answer: "Would you like something to drink?",
        explanation: "Em ofertas e pedidos usamos some- mesmo em pergunta, porque esperamos um \"sim\"."
      },

      // ---------- any- em negativas e perguntas ----------
      {
        id: "a11-mc-5",
        type: "mc",
        topic: "indefinite-any",
        prompt: "I didn't see ___ I knew at the concert.",
        options: ["anyone", "someone", "no one"],
        answer: "anyone",
        explanation: "Frase negativa (didn't) → any-. \"No one\" daria dupla negativa."
      },
      {
        id: "a11-mc-6",
        type: "mc",
        topic: "indefinite-any",
        prompt: "Have you seen my glasses ___?",
        options: ["anywhere", "somewhere", "nowhere"],
        answer: "anywhere",
        explanation: "Pergunta comum (não é oferta) → any-. Lugar → anywhere."
      },
      {
        id: "a11-mc-7",
        type: "mc",
        topic: "indefinite-any",
        prompt: "Is there ___ in the fridge? I'm starving.",
        options: ["anything", "anybody", "nothing"],
        answer: "anything",
        explanation: "Pergunta → anything (alguma coisa)."
      },
      {
        id: "a11-fill-3",
        type: "fill",
        topic: "indefinite-any",
        prompt: "Complete com uma palavra (lugar, frase negativa): We can't park ___ on this street.",
        accept: ["anywhere"],
        explanation: "Negativa (can't) + lugar → anywhere."
      },
      {
        id: "a11-fill-4",
        type: "fill",
        topic: "indefinite-any",
        prompt: "Complete com uma palavra (pessoa, pergunta): Does ___ have a pen I can borrow?",
        accept: ["anybody", "anyone"],
        explanation: "Pergunta + pessoa → anybody/anyone."
      },
      {
        id: "a11-fill-5",
        type: "fill",
        topic: "indefinite-any",
        prompt: "Complete com uma palavra (coisa, frase negativa): Sorry, I don't know ___ about cars.",
        accept: ["anything"],
        explanation: "Negativa (don't know) + coisa → anything."
      },
      {
        id: "a11-mc-8",
        type: "mc",
        topic: "indefinite-any",
        prompt: "O que \"Anybody can cook this recipe\" significa?",
        options: ["Qualquer pessoa consegue fazer esta receita.", "Ninguém consegue fazer esta receita.", "Alguém fez esta receita."],
        answer: "Qualquer pessoa consegue fazer esta receita.",
        explanation: "Any- em frase afirmativa tem sentido de \"qualquer\": anybody = qualquer pessoa."
      },

      // ---------- no- com verbo afirmativo ----------
      {
        id: "a11-mc-9",
        type: "mc",
        topic: "indefinite-no",
        prompt: "I knocked on the door, but nobody ___.",
        options: ["answered", "didn't answer", "not answered"],
        answer: "answered",
        explanation: "Nobody já é negativo → verbo afirmativo: nobody answered."
      },
      {
        id: "a11-mc-10",
        type: "mc",
        topic: "indefinite-no",
        prompt: "She ___ anything about the accident.",
        options: ["didn't mention", "mentioned", "no mentioned"],
        answer: "didn't mention",
        explanation: "Com anything, a negação vem do verbo: didn't mention anything."
      },
      {
        id: "a11-mc-11",
        type: "mc",
        topic: "indefinite-no",
        prompt: "Qual frase está correta?",
        options: ["There was nothing in the box.", "There wasn't nothing in the box.", "There was anything in the box."],
        answer: "There was nothing in the box.",
        explanation: "Ou \"was nothing\" ou \"wasn't anything\". Dupla negativa (wasn't nothing) é erro."
      },
      {
        id: "a11-mc-12",
        type: "mc",
        topic: "indefinite-no",
        prompt: "I've been ___ this weekend. I stayed at home the whole time.",
        options: ["nowhere", "anywhere", "somewhere"],
        answer: "nowhere",
        explanation: "\"I've been\" é afirmativo e o sentido é negativo (não fui a lugar nenhum) → nowhere."
      },
      {
        id: "a11-mc-13",
        type: "mc",
        topic: "indefinite-no",
        prompt: "We ___ seen anything like that before!",
        options: ["have never", "have", "haven't never"],
        answer: "have never",
        explanation: "Never é negativo → o verbo fica afirmativo (have never seen anything). \"Haven't never\" é dupla negativa."
      },
      {
        id: "a11-fill-6",
        type: "fill",
        topic: "indefinite-no",
        prompt: "Reescreva com UMA palavra começando com no-: \"There isn't anybody in the office.\" → There is ___ in the office.",
        accept: ["nobody", "no one", "no-one"],
        explanation: "isn't anybody = is nobody / is no one."
      },
      {
        id: "a11-fill-7",
        type: "fill",
        topic: "indefinite-no",
        prompt: "Reescreva com UMA palavra começando com no-: \"I didn't do anything yesterday.\" → I did ___ yesterday.",
        accept: ["nothing"],
        explanation: "didn't do anything = did nothing."
      },
      {
        id: "a11-fill-8",
        type: "fill",
        topic: "indefinite-no",
        prompt: "Reescreva com UMA palavra começando com no-: \"There isn't anywhere to sit.\" → There is ___ to sit.",
        accept: ["nowhere"],
        explanation: "isn't anywhere = is nowhere."
      },
      {
        id: "a11-fill-9",
        type: "fill",
        topic: "indefinite-no",
        prompt: "Responda com UMA palavra: \"What's in your pocket?\" — \"___. It's empty.\"",
        accept: ["nothing"],
        explanation: "Nothing pode ser resposta curta sozinha: \"Nothing.\""
      },
      {
        id: "a11-mc-14",
        type: "mc",
        topic: "indefinite-no",
        prompt: "Escolha o verbo certo: I asked everyone in the street, but nobody ___ where the museum was.",
        options: ["knew", "didn't know", "don't know"],
        answer: "knew",
        explanation: "Nobody + verbo afirmativo: nobody knew."
      },
      {
        id: "a11-mc-15",
        type: "mc",
        topic: "indefinite-no",
        prompt: "Escolha o verbo certo: I ___ anything so beautiful in my whole life!",
        options: ["have never seen", "have seen", "haven't never seen"],
        answer: "have never seen",
        explanation: "Com anything, a frase precisa de negação no verbo: have never seen anything / haven't seen anything."
      },

      // ---------- every- ----------
      {
        id: "a11-mc-16",
        type: "mc",
        topic: "indefinite-every",
        prompt: "The party was great. ___ had a good time.",
        options: ["Everybody", "Anybody", "Nobody"],
        answer: "Everybody",
        explanation: "Todas as pessoas → Everybody (todo mundo)."
      },
      {
        id: "a11-mc-17",
        type: "mc",
        topic: "indefinite-every",
        prompt: "I've looked ___ for my phone — in the car, in the bedroom, in the garden.",
        options: ["everywhere", "anywhere", "nowhere"],
        answer: "everywhere",
        explanation: "Todos os lugares → everywhere."
      },
      {
        id: "a11-mc-18",
        type: "mc",
        topic: "indefinite-every",
        prompt: "Is ___ ready? The taxi is outside.",
        options: ["everyone", "no one", "someone"],
        answer: "everyone",
        explanation: "Every- funciona em pergunta também: \"Is everyone ready?\" = todo mundo está pronto?"
      },
      {
        id: "a11-fill-10",
        type: "fill",
        topic: "indefinite-every",
        prompt: "Complete com uma palavra (todas as coisas): Thanks for ___! You've been really helpful.",
        accept: ["everything"],
        explanation: "Todas as coisas → everything."
      },
      {
        id: "a11-mc-19",
        type: "mc",
        topic: "indefinite-every",
        prompt: "Qual a diferença? \"I didn't understand everything.\" x \"I didn't understand anything.\"",
        options: [
          "A primeira: entendi uma parte. A segunda: não entendi nada.",
          "As duas significam que não entendi nada.",
          "A primeira: não entendi nada. A segunda: entendi uma parte."
        ],
        answer: "A primeira: entendi uma parte. A segunda: não entendi nada.",
        explanation: "not everything = não tudo (entendi parte); not anything = nada."
      },

      // ---------- sentido: thing / body / where ----------
      {
        id: "a11-mc-20",
        type: "mc",
        topic: "indefinite-meaning",
        prompt: "Qual palavra se refere a um LUGAR?",
        options: ["anywhere", "anyone", "anything"],
        answer: "anywhere",
        explanation: "-where = lugar; -one/-body = pessoa; -thing = coisa."
      },
      {
        id: "a11-mc-21",
        type: "mc",
        topic: "indefinite-meaning",
        prompt: "\"No one\" é o mesmo que:",
        options: ["nobody", "nothing", "nowhere"],
        answer: "nobody",
        explanation: "-one e -body significam pessoa: no one = nobody (ninguém). Atenção: \"no one\" se escreve separado."
      },
      {
        id: "a11-mc-22",
        type: "mc",
        topic: "indefinite-meaning",
        prompt: "Traduza: \"Não há nada para fazer aqui.\"",
        options: ["There's nothing to do here.", "There's nobody to do here.", "There isn't nothing to do here."],
        answer: "There's nothing to do here.",
        explanation: "Nada = nothing (coisa). \"Isn't nothing\" é dupla negativa."
      },
      {
        id: "a11-fill-11",
        type: "fill",
        topic: "indefinite-meaning",
        prompt: "Traduza para o inglês com UMA palavra: \"ninguém\" (escreva a forma com -body)",
        accept: ["nobody"],
        explanation: "ninguém = nobody (ou no one)."
      },
      {
        id: "a11-fill-12",
        type: "fill",
        topic: "indefinite-meaning",
        prompt: "Traduza: \"Eu deixei minha bolsa em algum lugar.\" → I left my bag ___.",
        accept: ["somewhere"],
        explanation: "algum lugar (afirmativa) → somewhere."
      },

      // ---------- verbo no singular ----------
      {
        id: "a11-mc-23",
        type: "mc",
        topic: "indefinite-singular-verb",
        prompt: "Everyone in my family ___ coffee.",
        options: ["likes", "like", "are liking"],
        answer: "likes",
        explanation: "Everyone pede verbo no singular → likes (3ª pessoa com -s)."
      },
      {
        id: "a11-mc-24",
        type: "mc",
        topic: "indefinite-singular-verb",
        prompt: "Don't worry. Nothing ___ broken.",
        options: ["is", "are", "am"],
        answer: "is",
        explanation: "Nothing + verbo no singular → is."
      },
      {
        id: "a11-mc-25",
        type: "mc",
        topic: "indefinite-singular-verb",
        prompt: "Everybody ___ very kind to us during the trip.",
        options: ["was", "were", "be"],
        answer: "was",
        explanation: "Mesmo significando \"todos\", everybody leva verbo no singular → was."
      },
      {
        id: "a11-fill-13",
        type: "fill",
        topic: "indefinite-singular-verb",
        prompt: "Complete com o verbo \"have\" no presente: Somebody ___ eaten my sandwich!",
        accept: ["has"],
        explanation: "Somebody = singular → has eaten."
      },
      {
        id: "a11-mc-26",
        type: "mc",
        topic: "indefinite-singular-verb",
        prompt: "Qual frase tem um ERRO?",
        options: ["Everyone know the answer.", "Nobody knows the answer.", "Does anybody know the answer?"],
        answer: "Everyone know the answer.",
        explanation: "Everyone → knows (singular). As outras estão corretas."
      },

      // ---------- else e adjetivo depois ----------
      {
        id: "a11-mc-27",
        type: "mc",
        topic: "indefinite-else-adjective",
        prompt: "Qual é a ordem certa?",
        options: ["I want to try something new.", "I want to try new something.", "I want to try something of new."],
        answer: "I want to try something new.",
        explanation: "O adjetivo vem DEPOIS de something/anything/nothing: something new."
      },
      {
        id: "a11-mc-28",
        type: "mc",
        topic: "indefinite-else-adjective",
        prompt: "This restaurant is full. Let's go ___.",
        options: ["somewhere else", "else somewhere", "somewhere other"],
        answer: "somewhere else",
        explanation: "else (= outro) vem depois: somewhere else = outro lugar."
      },
      {
        id: "a11-fill-14",
        type: "fill",
        topic: "indefinite-else-adjective",
        prompt: "Reescreva com something + adjetivo: \"I'd like a cold drink.\" → I'd like ___ to drink.",
        accept: ["something cold"],
        explanation: "a cold drink → something cold (adjetivo depois de something)."
      },
      {
        id: "a11-fill-15",
        type: "fill",
        topic: "indefinite-else-adjective",
        prompt: "Reescreva com anything + adjetivo: \"Is there a funny film at the cinema?\" → Is there ___ at the cinema?",
        accept: ["anything funny"],
        explanation: "a funny film (pergunta) → anything funny."
      },
      {
        id: "a11-fill-16",
        type: "fill",
        topic: "indefinite-else-adjective",
        prompt: "Reescreva com else: \"Can we talk about a different subject?\" → Can we talk about ___?",
        accept: ["something else"],
        explanation: "a different subject → something else (outra coisa). Pergunta que é pedido → some-."
      },
      {
        id: "a11-fill-17",
        type: "fill",
        topic: "indefinite-else-adjective",
        prompt: "Reescreva com anywhere + else: \"You won't find a better hotel in any other place.\" → You won't find a better hotel ___.",
        accept: ["anywhere else"],
        explanation: "in any other place (negativa: won't) → anywhere else."
      },
      {
        id: "a11-fill-18",
        type: "fill",
        topic: "indefinite-else-adjective",
        prompt: "Reescreva com somebody + else: \"This isn't my bag. It belongs to a different person.\" → It belongs to ___.",
        accept: ["somebody else", "someone else"],
        explanation: "a different person → somebody else / someone else."
      },
      {
        id: "a11-mc-29",
        type: "mc",
        topic: "indefinite-else-adjective",
        prompt: "\"I didn't tell anybody else.\" significa:",
        options: ["Não contei para mais ninguém.", "Não contei para ninguém.", "Contei para outra pessoa."],
        answer: "Não contei para mais ninguém.",
        explanation: "anybody else = outra pessoa / mais alguém → \"não contei para mais ninguém\" (só para você)."
      },

      // ---------- achar o erro (dupla negativa e cia.) ----------
      {
        id: "a11-mc-30",
        type: "mc",
        topic: "indefinite-no",
        prompt: "Corrija: \"I don't know nobody in this city.\"",
        options: ["I don't know anybody in this city.", "I don't know somebody in this city.", "I know anybody in this city."],
        answer: "I don't know anybody in this city.",
        explanation: "Dupla negativa (don't + nobody) é erro. Negativa → anybody (ou \"I know nobody\")."
      },
      {
        id: "a11-fill-19",
        type: "fill",
        topic: "indefinite-any",
        prompt: "Corrija a palavra errada (escreva só a palavra certa): \"Did you buy something at the mall?\" (pergunta comum, não é oferta)",
        accept: ["anything"],
        explanation: "Pergunta comum → anything. (Something em pergunta só para ofertas/pedidos ou quando esperamos \"sim\".)"
      },
      {
        id: "a11-fill-20",
        type: "fill",
        topic: "indefinite-no",
        prompt: "Corrija a palavra errada (escreva só a palavra certa): \"There wasn't nobody at the bus stop.\"",
        accept: ["anybody", "anyone", "was"],
        explanation: "wasn't + nobody = dupla negativa. Duas correções valem: trocar nobody → anybody/anyone (\"There wasn't anybody\") ou trocar wasn't → was (\"There was nobody\")."
      },
      {
        id: "a11-mc-31",
        type: "mc",
        topic: "indefinite-no",
        prompt: "Escolha a palavra certa: She has ___ to live — her flat was sold last week.",
        options: ["nowhere", "anywhere", "somewhere"],
        answer: "nowhere",
        explanation: "\"has\" é afirmativo e o sentido é negativo (não tem onde morar) → nowhere."
      }
    ],

    passages: [
      {
        id: "a11-passage-1",
        title: "A mudança da Clara",
        text:
          "Clara moved to a new city last month. On her first day, she didn't know anybody, and nobody " +
          "in her building said hello. She wanted to buy something for dinner, but she couldn't find a " +
          "supermarket anywhere near her flat. Everything was closed because it was Sunday. In the end, " +
          "she ate some biscuits she had in her bag. On Monday, everything changed. Someone from the " +
          "office invited her to lunch, and everybody at the table was friendly. Now Clara says there is " +
          "nowhere else she would prefer to live.",
        questions: [
          {
            id: "a11-r-1",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "How many people did Clara know on her first day?",
            options: ["Nobody.", "Somebody from work.", "Everybody in the building."],
            answer: "Nobody.",
            explanation: "O texto diz \"she didn't know anybody\" = ela não conhecia ninguém."
          },
          {
            id: "a11-r-2",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "Why couldn't she buy food on Sunday?",
            options: ["Everything was closed.", "She had no money.", "Nobody wanted to help her."],
            answer: "Everything was closed.",
            explanation: "\"Everything was closed because it was Sunday.\""
          },
          {
            id: "a11-r-3",
            type: "fill",
            topic: "reading-indefinite",
            prompt: "Complete com uma palavra do texto: She couldn't find a supermarket ___ near her flat.",
            accept: ["anywhere"],
            explanation: "Frase negativa (couldn't) + lugar → anywhere."
          },
          {
            id: "a11-r-4",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "\"There is nowhere else she would prefer to live\" means:",
            options: [
              "She doesn't want to live in any other place.",
              "She wants to move to another place.",
              "She doesn't have a place to live."
            ],
            answer: "She doesn't want to live in any other place.",
            explanation: "nowhere else = nenhum outro lugar. Ela não prefere morar em nenhum outro lugar."
          },
          {
            id: "a11-r-5",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "Who invited Clara to lunch?",
            options: ["Someone from the office.", "Everybody in the building.", "Nobody."],
            answer: "Someone from the office.",
            explanation: "\"Someone from the office invited her to lunch.\""
          }
        ]
      },
      {
        id: "a11-passage-2",
        title: "Diálogo: o livro misterioso",
        text:
          "Paulo: Have you watched anything good lately?\n" +
          "Nina: Not really, but I've read something amazing. Somebody at work lent me a book.\n" +
          "Paulo: What's it about?\n" +
          "Nina: A man wakes up somewhere in the mountains and remembers nothing. There's nobody " +
          "around, and his phone doesn't work anywhere.\n" +
          "Paulo: That sounds scary! Does anyone help him?\n" +
          "Nina: I'm not telling you anything else. Read it yourself! But everything makes sense at the end.",
        questions: [
          {
            id: "a11-r-6",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "Where did Nina get the book?",
            options: ["Somebody at work lent it to her.", "She bought it somewhere.", "Paulo gave it to her."],
            answer: "Somebody at work lent it to her.",
            explanation: "\"Somebody at work lent me a book.\""
          },
          {
            id: "a11-r-7",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "What does the man remember when he wakes up?",
            options: ["Nothing.", "Everything.", "Something about his family."],
            answer: "Nothing.",
            explanation: "\"...and remembers nothing\" = não se lembra de nada."
          },
          {
            id: "a11-r-8",
            type: "fill",
            topic: "reading-indefinite",
            prompt: "Complete com uma palavra do diálogo: Paulo pergunta: \"Does ___ help him?\"",
            accept: ["anyone", "anybody"],
            explanation: "Pergunta + pessoa → anyone/anybody."
          },
          {
            id: "a11-r-9",
            type: "mc",
            topic: "reading-indefinite",
            prompt: "Por que Nina diz \"I'm not telling you anything else\"?",
            options: [
              "Ela não quer contar mais nada sobre a história.",
              "Ela não sabe nada sobre o livro.",
              "Ela quer contar outra história."
            ],
            answer: "Ela não quer contar mais nada sobre a história.",
            explanation: "anything else = mais nada / outra coisa. Ela não quer dar spoiler."
          }
        ]
      }
    ]
  });
})();
