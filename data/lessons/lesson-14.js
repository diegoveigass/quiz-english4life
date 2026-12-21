// Aula 14 — Passado: simple past (regulares e irregulares), didn't / Did...?, past continuous
// (was/were + -ing), past continuous x simple past (when / while) e used to.
// Baseado em: lesson_14_2026-12-14 (Murphy, Basic Grammar in Use, unid. 11-15, págs. 22-31, sem respostas
// preenchidas) + aux.txt (News in Levels: carro que afunda no gelo, bebê que embarca sozinho num ônibus,
// crianças que param um ônibus; ESL-Lab e Perfect English Grammar: past continuous).
// Frases, textos e áudios originais, inspirados nesses materiais. Listening usa a voz do navegador.
(function () {
  window.QUIZ_AULAS = window.QUIZ_AULAS || [];

  window.QUIZ_AULAS.push({
    id: "aula14",
    label: "Aula 14",
    dateLabel: "14/12/2026",
    folder: "lesson_14_2026-12-14",

    theory: {
      title: "Passado: simple past, past continuous e used to",
      explanation:
        "SIMPLE PAST = ação terminada no passado (fiz, fui, comprei). Regulares ganham -ed (work → worked, " +
        "stop → stopped, study → studied); irregulares têm forma própria (go → went, buy → bought, see → saw) " +
        "e precisam ser decorados. A mesma forma serve para todas as pessoas: I went, she went, they went. " +
        "Na negativa e na pergunta entra DID, e o verbo principal volta à forma base: \"I didn't go\" (não " +
        "\"didn't went\"), \"Did you see...?\" (não \"Did you saw\"). Ordem da pergunta: (Wh-) + did + sujeito + " +
        "verbo base. Exceção: o verbo to be não usa did (Were you...? / I wasn't). " +
        "PAST CONTINUOUS = was/were + -ing (estava fazendo): ação em andamento num momento do passado " +
        "(\"At 8:00 I was having breakfast\") ou o cenário de uma história (\"It was raining...\"). " +
        "Juntos: a ação longa (em andamento) vai no past continuous e a ação curta que a interrompe vai no " +
        "simple past: \"I was cooking when the phone rang.\" / \"While she was driving, she saw an accident.\" " +
        "USED TO + verbo base = hábito ou situação do passado que não é mais verdade (\"I used to play " +
        "football\" = eu jogava, hoje não jogo). Negativa: didn't use to; pergunta: Did you use to...? " +
        "Para o presente não existe \"use to\": diga \"I usually...\".",
      table: {
        title: "Colinha: os três passados da aula",
        headers: ["Afirmativa", "Negativa", "Pergunta", "Quando usar"],
        rows: [
          { label: "Simple past", cells: ["I worked / I went", "I didn't work / go", "Did you work / go?", "Ação terminada (yesterday, last week, ago, in 2010)"] },
          { label: "Past continuous", cells: ["I was / they were working", "I wasn't / they weren't working", "Were you working?", "Em andamento num momento do passado; cenário"] },
          { label: "Used to", cells: ["I used to work", "I didn't use to work", "Did you use to work?", "Hábito antigo que acabou (\"eu costumava\")"] }
        ],
        note:
          "Depois de did / didn't, o verbo SEMPRE fica na forma base. Ação longa + interrupção: was/were + -ing " +
          "… when + simple past. While + past continuous."
      },
      examples: [
        { en: "We visited my aunt last Sunday and stayed for lunch.", pt: "Visitamos minha tia no domingo passado e ficamos para o almoço (regulares: -ed)." },
        { en: "I lost my umbrella and bought a new one.", pt: "Perdi meu guarda-chuva e comprei um novo (irregulares: lose → lost, buy → bought)." },
        { en: "She didn't call me yesterday.", pt: "Ela não me ligou ontem (didn't + call, não \"didn't called\")." },
        { en: "Where did you have dinner? — At a Japanese restaurant.", pt: "Onde você jantou? — Num restaurante japonês." },
        { en: "Did they win the game? — No, they didn't.", pt: "Eles ganharam o jogo? — Não." },
        { en: "At ten o'clock last night I was watching a series.", pt: "Às dez da noite de ontem eu estava assistindo a uma série." },
        { en: "I was walking home when I met an old friend.", pt: "Eu estava indo a pé para casa quando encontrei um velho amigo." },
        { en: "While we were having dinner, the lights went out.", pt: "Enquanto estávamos jantando, a luz acabou." },
        { en: "My dad used to smoke, but he stopped ten years ago.", pt: "Meu pai fumava, mas parou há dez anos." },
        { en: "I didn't use to like coffee. Now I drink it every day.", pt: "Eu não gostava de café. Agora tomo todo dia." }
      ],
      tips: [
        "Ortografia do -ed: verbo em -e só ganha -d (dance → danced); consoante + y vira -ied (study → studied, mas play → played); CVC curto dobra a consoante (stop → stopped, plan → planned).",
        "Did já carrega o passado: \"Did you went?\" ✗ → \"Did you go?\" ✓; \"I didn't saw\" ✗ → \"I didn't see\" ✓.",
        "Pergunta com wh-: What / Where / How + did + sujeito + verbo base. \"What happened?\" não leva did quando o wh- é o próprio sujeito.",
        "Resposta curta: \"Yes, I did.\" / \"No, she didn't.\" — sem repetir o verbo principal.",
        "\"Estava + -ndo\" = was/were + -ing: \"Eu estava dormindo\" = \"I was sleeping\". I/he/she/it → was; you/we/they → were.",
        "When + ação curta (simple past); while + ação longa (past continuous): \"I was sleeping when you called\" / \"You called while I was sleeping\".",
        "Ações em sequência (uma depois da outra) vão todas no simple past: \"She got up, had a shower and left.\"",
        "Used to só existe no passado. Hoje → usually + presente: \"I usually walk to work\" (não \"I use to walk\"). Na negativa e na pergunta: didn't USE to / Did you USE to (sem -d).",
        "Verbos de estado (know, like, want, need) não costumam ir para o contínuo: \"I didn't know about it\" (não \"I wasn't knowing\")."
      ]
    },

    questions: [
      // ---------- simple past: regulares e ortografia ----------
      { id: "a14-mc-1", type: "mc", topic: "past-simple-regular", prompt: "It was cold in the office, so I ___ the window.", options: ["closed", "close", "closing"], answer: "closed",
        explanation: "Ação terminada no passado → simple past. close termina em -e, então só ganha -d: closed." },
      { id: "a14-mc-2", type: "mc", topic: "past-simple-regular", prompt: "The concert ___ at nine and finished after midnight.", options: ["started", "starts", "was start"], answer: "started",
        explanation: "Simple past regular: start → started. \"was start\" mistura to be com verbo base, o que não existe." },
      { id: "a14-mc-3", type: "mc", topic: "past-simple-spelling", prompt: "Qual é o passado de \"study\"?", options: ["studied", "studyed", "studed"], answer: "studied",
        explanation: "Consoante + y → troca o y por -ied: study → studied (igual a try → tried, copy → copied)." },
      { id: "a14-mc-4", type: "mc", topic: "past-simple-spelling", prompt: "Qual é o passado de \"plan\"?", options: ["planned", "planed", "planted"], answer: "planned",
        explanation: "Verbo curto terminado em consoante-vogal-consoante dobra a última consoante: plan → planned, stop → stopped." },
      { id: "a14-mc-5", type: "mc", topic: "past-simple-spelling", prompt: "Qual é o passado de \"enjoy\"?", options: ["enjoyed", "enjoied", "enjoyyed"], answer: "enjoyed",
        explanation: "Vogal + y só ganha -ed: enjoy → enjoyed, play → played, stay → stayed." },
      { id: "a14-fill-1", type: "fill", topic: "past-simple-spelling", prompt: "Escreva o passado de \"stop\".", accept: ["stopped"],
        explanation: "stop termina em consoante-vogal-consoante → dobra o p: stopped." },
      { id: "a14-fill-2", type: "fill", topic: "past-simple-spelling", prompt: "Escreva o passado de \"carry\".", accept: ["carried"],
        explanation: "Consoante + y → -ied: carry → carried." },
      { id: "a14-fill-3", type: "fill", topic: "past-simple-regular", prompt: "Complete com o passado de \"rain\": \"It ___ all weekend, so we stayed at home.\"", accept: ["rained"],
        explanation: "Regular: rain → rained." },
      { id: "a14-fill-4", type: "fill", topic: "past-simple-regular", prompt: "Complete com o passado de \"die\": \"My grandmother ___ when she was 94.\"", accept: ["died"],
        explanation: "die termina em -e → só ganha -d: died." },
      { id: "a14-match-1", type: "match", topic: "past-simple-spelling", prompt: "Classifique: como cada verbo forma o passado?",
        pairs: [
          { left: "dance", right: "só + d" },
          { left: "cry", right: "y → ied" },
          { left: "drop", right: "dobra a consoante + ed" },
          { left: "clean", right: "+ ed" },
          { left: "hope", right: "só + d" },
          { left: "stay", right: "+ ed" }
        ],
        explanation: "danced, hoped (-e + d); cried (consoante + y); dropped (CVC curto); cleaned, stayed (regra geral; vogal + y não muda)." },

      // ---------- simple past: irregulares ----------
      { id: "a14-mc-6", type: "mc", topic: "past-simple-irregular", prompt: "Last summer we ___ to Chile by plane.", options: ["flew", "flied", "flown"], answer: "flew",
        explanation: "fly é irregular: fly → flew. \"flown\" é o particípio (have flown), não o passado simples." },
      { id: "a14-mc-7", type: "mc", topic: "past-simple-irregular", prompt: "I ___ my phone at the restaurant, but the waiter found it.", options: ["left", "leaved", "leave"], answer: "left",
        explanation: "leave → left (irregular). Também: the waiter found it (find → found)." },
      { id: "a14-mc-8", type: "mc", topic: "past-simple-irregular", prompt: "Who ___ you that story?", options: ["told", "telled", "tell"], answer: "told",
        explanation: "tell → told. Aqui \"Who\" é o sujeito da pergunta, então não entra did: \"Who told you?\"." },
      { id: "a14-mc-9", type: "mc", topic: "past-simple-irregular", prompt: "She ___ a great idea at the meeting yesterday.", options: ["had", "haved", "has"], answer: "had",
        explanation: "have → had (para todas as pessoas). \"yesterday\" pede passado." },
      { id: "a14-mc-10", type: "mc", topic: "past-simple-irregular", prompt: "We ___ the bus because we woke up late.", options: ["took", "taked", "take"], answer: "took",
        explanation: "take → took; wake up → woke up." },
      { id: "a14-mc-11", type: "mc", topic: "past-simple-irregular", prompt: "Como se pronuncia \"read\" no passado (\"I read the book last week\")?", options: ["Como \"red\"", "Como \"reed\"", "Como \"readed\""], answer: "Como \"red\"",
        explanation: "read → read: a escrita é igual, mas no passado a pronúncia muda para /red/." },
      { id: "a14-fill-5", type: "fill", topic: "past-simple-irregular", prompt: "Escreva o passado de \"buy\".", accept: ["bought"],
        explanation: "buy → bought (irregular)." },
      { id: "a14-fill-6", type: "fill", topic: "past-simple-irregular", prompt: "Escreva o passado de \"think\".", accept: ["thought"],
        explanation: "think → thought. Cuidado: bought (buy), brought (bring), thought (think), caught (catch)." },
      { id: "a14-fill-7", type: "fill", topic: "past-simple-irregular", prompt: "Complete com o passado de \"pay\": \"Marcos ___ for everybody's coffee.\"", accept: ["paid"],
        explanation: "pay → paid (não \"payed\"). Mesmo padrão de say → said." },
      { id: "a14-fill-8", type: "fill", topic: "past-simple-irregular", prompt: "Complete com o passado de \"put\": \"I ___ the keys on the table an hour ago.\"", accept: ["put"],
        explanation: "put → put: forma igual no presente e no passado (como cut, hit, let). \"an hour ago\" mostra que é passado." },
      { id: "a14-fill-9", type: "fill", topic: "past-simple-irregular", prompt: "Complete com o passado de \"speak\": \"The teacher ___ very slowly, so we understood everything.\"", accept: ["spoke"],
        explanation: "speak → spoke; understand → understood." },
      { id: "a14-multi-1", type: "multi", topic: "past-simple-irregular", prompt: "Escreva o simple past de cada verbo.",
        blanks: [
          { label: "go", accept: ["went"] },
          { label: "see", accept: ["saw"] },
          { label: "write", accept: ["wrote"] },
          { label: "catch", accept: ["caught"] },
          { label: "sell", accept: ["sold"] },
          { label: "win", accept: ["won"] }
        ],
        explanation: "go → went, see → saw, write → wrote, catch → caught, sell → sold, win → won." },
      { id: "a14-match-2", type: "match", topic: "past-simple-irregular", prompt: "Ligue cada verbo ao seu passado.",
        pairs: [
          { left: "bring", right: "brought" },
          { left: "begin", right: "began" },
          { left: "know", right: "knew" },
          { left: "sleep", right: "slept" },
          { left: "break", right: "broke" },
          { left: "meet", right: "met" }
        ],
        explanation: "Irregulares do quadro do Murphy: brought, began, knew, slept, broke, met." },
      { id: "a14-multi-2", type: "multi", topic: "past-simple-irregular", prompt: "A viagem do Bruno a Salvador. Complete com o simple past dos verbos entre parênteses.",
        blanks: [
          { label: "Last Friday, Bruno (1. get) ___ up at 5:00.", accept: ["got"] },
          { label: "He (2. drink) ___ a coffee and called a taxi.", accept: ["drank"] },
          { label: "The taxi (3. arrive) ___ at 5:30.", accept: ["arrived"] },
          { label: "At the airport he (4. eat) ___ a sandwich.", accept: ["ate"] },
          { label: "The plane (5. leave) ___ on time.", accept: ["left"] },
          { label: "Two hours later he (6. land) ___ in Salvador.", accept: ["landed"] }
        ],
        explanation: "Sequência de ações terminadas → todas no simple past: got, drank, arrived, ate, left, landed." },
      { id: "a14-fill-10", type: "fill", topic: "past-simple-regular", prompt: "Reescreva no passado: \"Carla always forgets her password.\" → \"Yesterday Carla ___ her password.\"", accept: ["forgot"],
        explanation: "forget → forgot. No passado não existe -s da 3ª pessoa: she forgot." },
      { id: "a14-fill-11", type: "fill", topic: "past-simple-regular", prompt: "Reescreva no passado: \"We often meet at the café.\" → \"Last Saturday we ___ at the café.\"", accept: ["met"],
        explanation: "meet → met." },

      // ---------- didn't / Did...? ----------
      { id: "a14-mc-12", type: "mc", topic: "past-negative-question", prompt: "I went to the bank, but I ___ to the post office.", options: ["didn't go", "didn't went", "wasn't go"], answer: "didn't go",
        explanation: "Negativa do simple past: didn't + verbo base. \"didn't went\" repete o passado duas vezes." },
      { id: "a14-mc-13", type: "mc", topic: "past-negative-question", prompt: "___ you sleep well last night?", options: ["Did", "Were", "Do"], answer: "Did",
        explanation: "Pergunta no passado com verbo comum (sleep) → Did + sujeito + verbo base." },
      { id: "a14-mc-14", type: "mc", topic: "past-negative-question", prompt: "Escolha a pergunta correta.", options: ["Where did you buy that jacket?", "Where did you bought that jacket?", "Where you bought that jacket?"], answer: "Where did you buy that jacket?",
        explanation: "Wh- + did + sujeito + verbo base: Where did you buy...?" },
      { id: "a14-mc-15", type: "mc", topic: "past-negative-question", prompt: "\"Did Paula come to the party?\" — \"No, ___.\"", options: ["she didn't", "she didn't come", "she wasn't"], answer: "she didn't",
        explanation: "Resposta curta: No, she didn't. (sem repetir o verbo principal)." },
      { id: "a14-mc-16", type: "mc", topic: "past-negative-question", prompt: "\"Did it rain on your holiday?\" — \"Yes, ___.\"", options: ["it did", "it rained", "it was"], answer: "it did",
        explanation: "Pergunta com Did → resposta curta com did: Yes, it did." },
      { id: "a14-mc-17", type: "mc", topic: "past-negative-question", prompt: "\"I was late for work.\" — \"What time ___?\"", options: ["did you arrive", "did you arrived", "you arrived"], answer: "did you arrive",
        explanation: "What time + did + you + arrive (base)." },
      { id: "a14-mc-18", type: "mc", topic: "past-negative-question", prompt: "\"The vase is broken.\" — \"How ___?\" — \"I don't know.\"", options: ["did it happen", "did it happened", "it happened"], answer: "did it happen",
        explanation: "How + did + it + happen. Compare: \"What happened?\" (sem did, porque what é o sujeito)." },
      { id: "a14-mc-19", type: "mc", topic: "past-negative-question", prompt: "\"We went to the beach yesterday.\" — Qual é a melhor pergunta de volta?", options: ["Did you have a good time?", "Did you had a good time?", "Were you have a good time?"], answer: "Did you have a good time?",
        explanation: "have a good time = divertir-se. Did you + have (base)." },
      { id: "a14-fill-12", type: "fill", topic: "past-negative-question", prompt: "Complete na negativa: \"They watched the first episode, but they ___ the second one.\" (watch)", accept: ["didn't watch", "did not watch"],
        explanation: "didn't + verbo base: didn't watch." },
      { id: "a14-fill-13", type: "fill", topic: "past-negative-question", prompt: "Complete na negativa: \"She had a laptop, but she ___ a charger.\" (have)", accept: ["didn't have", "did not have"],
        explanation: "had → didn't have (o did já marca o passado)." },
      { id: "a14-fill-14", type: "fill", topic: "past-negative-question", prompt: "\"I finished work early. How about you?\" Escreva a pergunta: \"___ work early?\"", accept: ["did you finish", "did you finish work early"],
        explanation: "Did + you + finish (base) + work early?" },
      { id: "a14-fill-15", type: "fill", topic: "past-negative-question", prompt: "\"I played chess with Rui.\" — \"___?\" — \"No, I lost.\" (Escreva a pergunta com win.)", accept: ["did you win", "did you win the game"],
        explanation: "A resposta \"No, I lost\" mostra a pergunta: Did you win?" },
      { id: "a14-fill-16", type: "fill", topic: "past-negative-question", prompt: "\"We came home by Uber.\" — \"How much ___?\" — \"Thirty reais.\" (cost)", accept: ["did it cost"],
        explanation: "How much + did + it + cost (base)?" },
      { id: "a14-multi-3", type: "multi", topic: "past-negative-question", prompt: "Afirmativa, negativa ou pergunta? Complete com o verbo entre parênteses.",
        blanks: [
          { label: "The film was boring. We ___ it. (enjoy)", accept: ["didn't enjoy", "did not enjoy"] },
          { label: "\"___ Marta this morning?\" \"No, I didn't have time.\" (you / call)", accept: ["did you call"] },
          { label: "I was tired, so I ___ long at the party. (stay)", accept: ["didn't stay", "did not stay"] },
          { label: "Lia ___ some new shoes yesterday: two pairs! (buy)", accept: ["bought"] },
          { label: "\"Why weren't you at the class?\" \"I ___ about it.\" (know)", accept: ["didn't know", "did not know"] }
        ],
        explanation: "didn't enjoy (não gostamos), Did you call, didn't stay (estava cansado), bought (afirmativa), didn't know (não sabia)." },

      // ---------- past continuous: forma ----------
      { id: "a14-mc-20", type: "mc", topic: "past-continuous-form", prompt: "At 7:00 this morning, my kids ___ breakfast.", options: ["were having", "was having", "are having"], answer: "were having",
        explanation: "Ação em andamento num momento do passado → past continuous. my kids = they → were having." },
      { id: "a14-mc-21", type: "mc", topic: "past-continuous-form", prompt: "\"What did he say?\" \"Sorry, I don't know. I ___.\"", options: ["wasn't listening", "didn't listening", "weren't listening"], answer: "wasn't listening",
        explanation: "Negativa do past continuous: I wasn't + -ing. \"didn't listening\" mistura as duas estruturas." },
      { id: "a14-mc-22", type: "mc", topic: "past-continuous-form", prompt: "In 2019 we ___ in Curitiba.", options: ["were living", "was living", "were live"], answer: "were living",
        explanation: "we → were + -ing (situação temporária naquele período). \"were live\" está sem o -ing." },
      { id: "a14-mc-23", type: "mc", topic: "past-continuous-form", prompt: "Today she's wearing a dress, but yesterday she ___ jeans.", options: ["was wearing", "were wearing", "is wearing"], answer: "was wearing",
        explanation: "Presente contínuo (is wearing) → passado contínuo (was wearing)." },
      { id: "a14-mc-24", type: "mc", topic: "past-continuous-form", prompt: "Qual é a forma -ing de \"lie\" (deitar)?", options: ["lying", "lieing", "liing"], answer: "lying",
        explanation: "-ie vira -ying: lie → lying, die → dying." },
      { id: "a14-fill-17", type: "fill", topic: "past-continuous-form", prompt: "Complete: \"When I woke up, the sun ___ (shine) and the birds were singing.\"", accept: ["was shining"],
        explanation: "Cenário da cena no passado: the sun (it) → was shining. shine perde o -e: shining." },
      { id: "a14-fill-18", type: "fill", topic: "past-continuous-form", prompt: "Complete: \"At 3:00 yesterday Diana and Leo ___ (wait) for a train at the station.\"", accept: ["were waiting"],
        explanation: "Diana and Leo = they → were waiting." },
      { id: "a14-fill-19", type: "fill", topic: "past-continuous-form", prompt: "Complete na negativa: \"We went out because it ___ (not / rain) anymore.\"", accept: ["wasn't raining", "was not raining"],
        explanation: "it → wasn't + raining." },
      { id: "a14-fill-20", type: "fill", topic: "past-continuous-form", prompt: "Escreva a forma -ing de \"run\".", accept: ["running"],
        explanation: "CVC curto dobra a consoante: run → running, swim → swimming." },
      { id: "a14-multi-4", type: "multi", topic: "past-continuous-form", prompt: "O dia da Sofia. Onde ela estava e o que estava fazendo? Complete com was + -ing.",
        blanks: [
          { label: "At 7:20 she ___ a shower. (take)", accept: ["was taking"] },
          { label: "At 8:15 she ___ to work. (drive)", accept: ["was driving"] },
          { label: "At 10:30 she ___ an email to a client. (write)", accept: ["was writing"] },
          { label: "At 12:30 she ___ lunch with her team. (have)", accept: ["was having"] }
        ],
        explanation: "she → was + -ing. Verbos terminados em -e perdem o -e: taking, driving, writing, having." },
      { id: "a14-multi-5", type: "multi", topic: "past-continuous-form", prompt: "Você viu o Téo na rua ontem à tarde: ele usava boné, carregava uma mochila e comia uma maçã; não estava de bicicleta nem usava casaco. Complete com was ou wasn't.",
        blanks: [
          { label: "He ___ wearing a cap.", accept: ["was"] },
          { label: "He ___ riding a bike.", accept: ["wasn't", "was not"] },
          { label: "He ___ carrying a backpack.", accept: ["was"] },
          { label: "He ___ wearing a coat.", accept: ["wasn't", "was not"] },
          { label: "He ___ eating an apple.", accept: ["was"] }
        ],
        explanation: "Descrição de alguém num momento do passado: he was / wasn't + -ing." },

      // ---------- past continuous: perguntas ----------
      { id: "a14-mc-25", type: "mc", topic: "past-continuous-question", prompt: "\"___ at 11 last night?\" \"I was sleeping.\"", options: ["What were you doing", "What did you doing", "What you were doing"], answer: "What were you doing",
        explanation: "Pergunta no past continuous: Wh- + was/were + sujeito + -ing." },
      { id: "a14-mc-26", type: "mc", topic: "past-continuous-question", prompt: "\"___ so fast?\" \"Because she was late for the interview.\"", options: ["Why was Bia driving", "Why Bia was driving", "Why did Bia driving"], answer: "Why was Bia driving",
        explanation: "Why + was + Bia + driving. O verbo to be vem antes do sujeito." },
      { id: "a14-fill-21", type: "fill", topic: "past-continuous-question", prompt: "Complete a pergunta: \"___ (it / rain) when you left home?\" \"No, it was sunny.\"", accept: ["was it raining"],
        explanation: "Pergunta sim/não: Was + it + raining?" },
      { id: "a14-fill-22", type: "fill", topic: "past-continuous-question", prompt: "Complete a pergunta: \"Where ___ (you / live) in 2015?\" \"In Recife.\"", accept: ["were you living"],
        explanation: "Where + were + you + living?" },
      { id: "a14-mc-27", type: "mc", topic: "past-continuous-question", prompt: "\"Were you working when I called?\" — \"Yes, ___.\"", options: ["I was", "I did", "I were"], answer: "I was",
        explanation: "Pergunta com Were you...? → resposta curta com was: Yes, I was." },

      // ---------- past continuous x simple past ----------
      { id: "a14-mc-28", type: "mc", topic: "past-continuous-vs-simple", prompt: "I ___ a film when the lights went out.", options: ["was watching", "watched", "am watching"], answer: "was watching",
        explanation: "Ação longa (estava assistindo) interrompida por uma curta (the lights went out) → past continuous + simple past." },
      { id: "a14-mc-29", type: "mc", topic: "past-continuous-vs-simple", prompt: "While Gabi was cooking, she ___ her finger.", options: ["cut", "was cutting", "cuts"], answer: "cut",
        explanation: "While + ação longa (was cooking); a ação curta que acontece no meio vai no simple past: cut (cut → cut)." },
      { id: "a14-mc-30", type: "mc", topic: "past-continuous-vs-simple", prompt: "\"What did you do when the phone rang?\" — Qual é a resposta lógica?", options: ["I stopped working and answered it.", "I was stopping working and answering it.", "I was answering it."], answer: "I stopped working and answered it.",
        explanation: "\"What did you DO when...\" pergunta a reação (ações em sequência) → simple past." },
      { id: "a14-mc-31", type: "mc", topic: "past-continuous-vs-simple", prompt: "\"What were you doing when the phone rang?\" — Qual é a resposta lógica?", options: ["I was working.", "I worked.", "I answered it."], answer: "I was working.",
        explanation: "\"What were you DOING when...\" pergunta o que estava em andamento → past continuous." },
      { id: "a14-mc-32", type: "mc", topic: "past-continuous-vs-simple", prompt: "Yesterday I ___ tennis from 10:00 to 11:30.", options: ["played", "was playing", "was play"], answer: "played",
        explanation: "Ação do começo ao fim, completa (from 10:00 to 11:30) → simple past. \"At 10:30 I was playing\" seria o meio da ação." },
      { id: "a14-mc-33", type: "mc", topic: "past-continuous-vs-simple", prompt: "Kelly ___ asleep while she was reading.", options: ["fell", "was falling", "falls"], answer: "fell",
        explanation: "Ação curta (adormeceu) durante a longa (was reading): fall → fell." },
      { id: "a14-mc-34", type: "mc", topic: "past-continuous-vs-simple", prompt: "When I got to the station, my friends ___ for me.", options: ["were waiting", "waited", "was waiting"], answer: "were waiting",
        explanation: "Eles já estavam esperando quando eu cheguei → past continuous (my friends = they → were)." },
      { id: "a14-mc-35", type: "mc", topic: "past-continuous-vs-simple", prompt: "Qual frase significa \"A chuva começou ANTES de sairmos\"?", options: ["It was raining when we went out.", "It rained when we went out.", "It started to rain after we went out."], answer: "It was raining when we went out.",
        explanation: "\"was raining\" = já estava chovendo no momento em que saímos (a chuva começou antes)." },
      { id: "a14-mc-36", type: "mc", topic: "past-continuous-vs-simple", prompt: "I ___ about the meeting, so I didn't go.", options: ["didn't know", "wasn't knowing", "weren't knowing"], answer: "didn't know",
        explanation: "know é verbo de estado: não costuma ir para o contínuo → didn't know." },
      { id: "a14-mc-37", type: "mc", topic: "past-continuous-vs-simple", prompt: "Escolha a conjunção: \"I saw an accident ___ I was going to work.\"", options: ["while", "during", "because of"], answer: "while",
        explanation: "while + sujeito + past continuous. \"during\" e \"because of\" vêm antes de substantivo (during the trip), não de uma frase." },
      { id: "a14-fill-23", type: "fill", topic: "past-continuous-vs-simple", prompt: "Complete: \"Lucas broke his leg when he ___ (ski) in Bariloche.\"", accept: ["was skiing"],
        explanation: "Ação longa em andamento: he was skiing (ski → skiing). A curta: broke." },
      { id: "a14-fill-24", type: "fill", topic: "past-continuous-vs-simple", prompt: "Complete: \"The package ___ (arrive) while I was having lunch.\"", accept: ["arrived"],
        explanation: "Ação curta → simple past: arrived. A longa já está no contínuo (was having)." },
      { id: "a14-fill-25", type: "fill", topic: "past-continuous-vs-simple", prompt: "Complete: \"How fast ___ (you / drive) when the police stopped you?\"", accept: ["were you driving"],
        explanation: "A ação em andamento no momento em que a polícia parou: were you driving?" },
      { id: "a14-fill-26", type: "fill", topic: "past-continuous-vs-simple", prompt: "Complete: \"I lost my key, so I ___ (climb) in through the window.\"", accept: ["climbed"],
        explanation: "Ação completa, consequência da outra → simple past: climbed." },
      { id: "a14-multi-6", type: "multi", topic: "past-continuous-vs-simple", prompt: "Past continuous ou simple past? Complete a história.",
        blanks: [
          { label: "Yesterday Nara (1. walk) ___ in the park", accept: ["was walking"] },
          { label: "when she (2. see) ___ a small dog alone.", accept: ["saw"] },
          { label: "The dog (3. shake) ___ because it was cold.", accept: ["was shaking"] },
          { label: "Nara (4. pick) ___ it up", accept: ["picked"] },
          { label: "and (5. take) ___ it to a vet near the park.", accept: ["took"] }
        ],
        explanation: "Cenário/ação longa: was walking, was shaking. Ações curtas e em sequência: saw, picked, took." },
      { id: "a14-multi-7", type: "multi", topic: "past-continuous-vs-simple", prompt: "Complete o diálogo com a forma certa (past continuous ou simple past).",
        blanks: [
          { label: "A: How ___ (you / break) the window?", accept: ["did you break"] },
          { label: "B: We ___ (play) football in the garden.", accept: ["were playing"] },
          { label: "B: I ___ (kick) the ball very hard", accept: ["kicked"] },
          { label: "B: and it ___ (hit) the window.", accept: ["hit"] }
        ],
        explanation: "Pergunta sobre o fato: did you break. O cenário: were playing. As ações curtas: kicked, hit (hit → hit)." },
      { id: "a14-match-3", type: "match", topic: "past-continuous-vs-simple", prompt: "Ligue o começo ao final mais natural.",
        pairs: [
          { left: "I was taking a shower", right: "when the doorbell rang." },
          { left: "While we were sleeping,", right: "somebody stole our car." },
          { left: "She got up, made coffee", right: "and left for work." },
          { left: "At midnight they", right: "were still dancing." }
        ],
        explanation: "Ação longa + interrupção (when/while); sequência de ações → só simple past; num momento exato → past continuous." },

      // ---------- used to ----------
      { id: "a14-mc-38", type: "mc", topic: "used-to", prompt: "Rita has short hair now, but it ___ very long.", options: ["used to be", "use to be", "used to being"], answer: "used to be",
        explanation: "Situação passada que mudou → used to + verbo base." },
      { id: "a14-mc-39", type: "mc", topic: "used-to", prompt: "\"Do you have a car?\" \"Not now. I ___ one, but I sold it.\"", options: ["used to have", "use to have", "usually have"], answer: "used to have",
        explanation: "Tinha antes, não tem mais → used to have." },
      { id: "a14-mc-40", type: "mc", topic: "used-to", prompt: "Most days I ___ to work by train.", options: ["go", "use to go", "used to go"], answer: "go",
        explanation: "Hábito de hoje → simple present (go). \"use to\" não existe para o presente; \"used to go\" seria um hábito que acabou." },
      { id: "a14-mc-41", type: "mc", topic: "used-to", prompt: "When I was a child, I ___ like tomatoes. Now I love them!", options: ["didn't use to", "didn't used to", "used not like"], answer: "didn't use to",
        explanation: "Negativa: didn't use to (sem -d, porque didn't já marca o passado)." },
      { id: "a14-mc-42", type: "mc", topic: "used-to", prompt: "Escolha a pergunta correta.", options: ["Where did you use to live before?", "Where did you used to live before?", "Where you used to live before?"], answer: "Where did you use to live before?",
        explanation: "Pergunta: Wh- + did + you + use to + verbo base." },
      { id: "a14-mc-43", type: "mc", topic: "used-to", prompt: "O que \"My grandfather used to work in a factory\" quer dizer?", options: ["Ele trabalhava numa fábrica antes, mas não trabalha mais.", "Ele está acostumado a trabalhar numa fábrica.", "Ele trabalha numa fábrica até hoje."], answer: "Ele trabalhava numa fábrica antes, mas não trabalha mais.",
        explanation: "used to + verbo = hábito/situação do passado que acabou (\"costumava\", \"-ava\")." },
      { id: "a14-fill-27", type: "fill", topic: "used-to", prompt: "Complete com used to: \"Fábio ___ (be) a taxi driver. Now he's a chef.\"", accept: ["used to be"],
        explanation: "Era antes, não é mais → used to be." },
      { id: "a14-fill-28", type: "fill", topic: "used-to", prompt: "Complete com used to: \"There's a pharmacy here now, but this building ___ (be) a cinema.\"", accept: ["used to be"],
        explanation: "Situação antiga do prédio → used to be." },
      { id: "a14-fill-29", type: "fill", topic: "used-to", prompt: "Used to ou presente? \"Clara loves podcasts. She ___ (listen) to one every morning.\"", accept: ["listens"],
        explanation: "Hábito de agora → simple present, com -s da 3ª pessoa: listens." },
      { id: "a14-multi-8", type: "multi", topic: "used-to", prompt: "Hoje a Renata trabalha muito e não tem tempo livre. Há alguns anos era diferente. Complete com used to.",
        blanks: [
          { label: "She ___ every day. (swim)", accept: ["used to swim"] },
          { label: "She ___ out three nights a week. (go)", accept: ["used to go"] },
          { label: "She ___ the guitar. (play)", accept: ["used to play"] },
          { label: "She ___ two or three trips a year. (take)", accept: ["used to take"] }
        ],
        explanation: "Hábitos que acabaram → used to + verbo base (swim, go, play, take)." },

      // ---------- achar o erro ----------
      { id: "a14-mc-44", type: "mc", topic: "past-error", prompt: "Qual frase está CORRETA?", options: ["I didn't see Joe at the party.", "I didn't saw Joe at the party.", "I not saw Joe at the party."], answer: "I didn't see Joe at the party.",
        explanation: "didn't + verbo base: didn't see." },
      { id: "a14-mc-45", type: "mc", topic: "past-error", prompt: "Qual frase está CORRETA?", options: ["We were having dinner when you called.", "We was having dinner when you called.", "We were have dinner when you called."], answer: "We were having dinner when you called.",
        explanation: "we → were + -ing." },
      { id: "a14-mc-46", type: "mc", topic: "past-error", prompt: "Qual frase está ERRADA?", options: ["I use to get up early on weekdays.", "I usually get up early on weekdays.", "I used to get up early, but now I work from home."], answer: "I use to get up early on weekdays.",
        explanation: "\"use to\" não existe no presente. Para hábito atual: I usually get up early." },
      { id: "a14-fill-30", type: "fill", topic: "past-error", prompt: "Corrija a frase (escreva a frase inteira): \"Did you went to the gym yesterday?\"", accept: ["did you go to the gym yesterday", "did you go to the gym yesterday?"],
        explanation: "Did + verbo base: Did you go...?" },
      { id: "a14-fill-31", type: "fill", topic: "past-error", prompt: "Corrija a palavra errada (escreva só a correta): \"She was cook when the fire alarm went off.\"", accept: ["cooking", "was cooking"],
        explanation: "Past continuous precisa do -ing: was cooking." },
      { id: "a14-fill-32", type: "fill", topic: "past-error", prompt: "Corrija a palavra errada (escreva só a correta): \"My parents buyed a new sofa last month.\"", accept: ["bought"],
        explanation: "buy é irregular: bought." },

      // ---------- tradução ----------
      { id: "a14-mc-47", type: "mc", topic: "past-translation", prompt: "Traduza: \"Eu estava dormindo quando você chegou.\"", options: ["I was sleeping when you arrived.", "I slept when you were arriving.", "I was sleep when you arrived."], answer: "I was sleeping when you arrived.",
        explanation: "\"estava dormindo\" = was sleeping (ação longa); \"chegou\" = arrived (ação curta)." },
      { id: "a14-mc-48", type: "mc", topic: "past-translation", prompt: "Traduza: \"Quando eu era criança, eu morava perto da praia.\"", options: ["When I was a child, I used to live near the beach.", "When I was a child, I use to live near the beach.", "When I was a child, I was live near the beach."], answer: "When I was a child, I used to live near the beach.",
        explanation: "\"morava\" (situação antiga que mudou) = used to live (ou simplesmente lived)." },
      { id: "a14-fill-33", type: "fill", topic: "past-translation", prompt: "Traduza: \"Você gostou do filme?\"", accept: ["did you like the film", "did you like the movie", "did you enjoy the film", "did you enjoy the movie"],
        explanation: "Did + you + like/enjoy (base) + the film/movie?" },

      // ---------- listening ----------
      { id: "a14-l-1", type: "mc", topic: "listening-past", prompt: "Ouça. A ação estava em andamento ou foi completa?", listen: "We were walking to the car.", options: ["Em andamento (was/were + -ing)", "Completa (simple past)"], answer: "Em andamento (was/were + -ing)",
        explanation: "\"were walking\" = estávamos andando." },
      { id: "a14-l-2", type: "mc", topic: "listening-past", prompt: "Ouça e escolha o que foi dito.", listen: "She didn't open the door.", options: ["She didn't open the door.", "She doesn't open the door.", "She opened the door."], answer: "She didn't open the door.",
        explanation: "\"didn't open\": negativa no passado." },
      { id: "a14-l-3", type: "fill", topic: "listening-past", prompt: "Ouça e escreva a palavra que falta: \"I ___ my wallet on the bus.\"", listen: "I left my wallet on the bus.", accept: ["left"],
        explanation: "leave → left." },
      { id: "a14-l-4", type: "mc", topic: "listening-past", prompt: "Ouça a pergunta e escolha a melhor resposta.", listen: "What were you doing at nine o'clock?", options: ["I was reading.", "I read a book.", "Yes, I was."], answer: "I was reading.",
        explanation: "\"What were you doing...?\" → resposta no past continuous." },
      { id: "a14-l-5", type: "mc", topic: "listening-past", prompt: "Ouça e escolha o que foi dito.", listen: "I used to play the piano.", options: ["I used to play the piano.", "I use to play the piano.", "I'm used to the piano."], answer: "I used to play the piano.",
        explanation: "used to play = eu tocava (não toco mais). O -d quase não se ouve: preste atenção no contexto de passado." }
    ],

    passages: [
      {
        id: "a14-passage-1",
        title: "News: A car on a frozen river",
        text:
          "Last Sunday, hundreds of people were enjoying a winter festival on a frozen river in the north of the " +
          "country. Families were skating, and some men were fishing through small holes in the ice. At about " +
          "three o'clock, a red car drove onto the river. Two women and a man were inside. They wanted a good place " +
          "to watch the festival. Suddenly, the ice broke under the back of the car. The car started to go down into " +
          "the cold water. The three passengers didn't panic. They opened a window and climbed out onto the ice. " +
          "Nobody was hurt. People ran to help them, and later a big truck pulled the car out of the river. " +
          "\"We were very lucky,\" one of the women said. \"We didn't know the ice was so thin.\"",
        questions: [
          { id: "a14-r-1", type: "mc", topic: "reading-past", prompt: "What were the families doing when the car arrived?", options: ["They were skating.", "They were driving.", "They were swimming."], answer: "They were skating.",
            explanation: "\"Families were skating\": past continuous para o cenário." },
          { id: "a14-r-2", type: "mc", topic: "reading-past", prompt: "Why did the car go onto the river?", options: ["The passengers wanted a good place to watch the festival.", "The driver wanted to go fishing.", "The road was closed."], answer: "The passengers wanted a good place to watch the festival.",
            explanation: "\"They wanted a good place to watch the festival.\"" },
          { id: "a14-r-3", type: "fill", topic: "reading-past", prompt: "How did the passengers get out of the car? They climbed out through a ___.", accept: ["window", "the window"],
            explanation: "\"They opened a window and climbed out onto the ice.\"" },
          { id: "a14-r-4", type: "multi", topic: "reading-past", prompt: "Complete sobre o texto com o verbo no passado certo.",
            blanks: [
              { label: "The ice ___ under the back of the car. (break)", accept: ["broke"] },
              { label: "The passengers ___ panic. (not)", accept: ["didn't", "did not"] },
              { label: "Some men ___ fishing when the car arrived. (be)", accept: ["were"] }
            ],
            explanation: "broke (ação curta), didn't panic (negativa), were fishing (ação em andamento)." },
          { id: "a14-r-5", type: "mc", topic: "reading-past", prompt: "Was anybody hurt?", options: ["No, nobody was hurt.", "Yes, the man was hurt.", "Yes, two women were hurt."], answer: "No, nobody was hurt.",
            explanation: "\"Nobody was hurt.\"" }
        ]
      },
      {
        id: "a14-passage-2",
        title: "News: The little passenger",
        text:
          "On Tuesday morning, a two-year-old boy was playing in front of his grandmother's bakery. His grandmother " +
          "was serving customers, so she wasn't watching him. A bus stopped at the corner, and the little boy walked " +
          "to the door and got on, alone! The driver didn't see him at first. A few minutes later, a passenger " +
          "noticed the boy. He was sitting on a seat and he was eating a biscuit. \"Where's your mum?\" she asked. " +
          "The boy didn't answer. The driver stopped the bus and called the police. While they were waiting, the " +
          "passengers looked after the boy and sang songs with him. The police took him back to the bakery an hour " +
          "later. His grandmother cried when she saw him.",
        questions: [
          { id: "a14-r-6", type: "mc", topic: "reading-past", prompt: "Why wasn't the grandmother watching the boy?", options: ["Because she was serving customers.", "Because she was on the bus.", "Because she was sleeping."], answer: "Because she was serving customers.",
            explanation: "\"His grandmother was serving customers, so she wasn't watching him.\"" },
          { id: "a14-r-7", type: "mc", topic: "reading-past", prompt: "What was the boy doing when the passenger noticed him?", options: ["He was eating a biscuit.", "He was crying.", "He was talking to the driver."], answer: "He was eating a biscuit.",
            explanation: "\"He was sitting on a seat and he was eating a biscuit.\"" },
          { id: "a14-r-8", type: "mc", topic: "reading-past", prompt: "Did the driver see the boy when he got on?", options: ["No, he didn't.", "Yes, he did.", "No, he wasn't."], answer: "No, he didn't.",
            explanation: "\"The driver didn't see him at first.\" Pergunta com Did → No, he didn't." },
          { id: "a14-r-9", type: "fill", topic: "reading-past", prompt: "Who called the police? (two words)", accept: ["the driver", "driver", "the bus driver"],
            explanation: "\"The driver stopped the bus and called the police.\"" },
          { id: "a14-r-10", type: "mc", topic: "reading-past", prompt: "What did the passengers do while they were waiting?", options: ["They looked after the boy and sang songs.", "They took the boy to the bakery.", "They bought him a biscuit."], answer: "They looked after the boy and sang songs.",
            explanation: "\"While they were waiting, the passengers looked after the boy and sang songs with him.\"" }
        ]
      },
      {
        id: "a14-passage-3",
        title: "Listening: What happened on the school bus?",
        audio:
          "Reporter: Hi, Maya. You're famous today! What happened yesterday? " +
          "Maya: Well, we were going home on the school bus. It was raining, and we were talking and laughing. " +
          "Suddenly, the driver felt ill and fell asleep at the wheel. " +
          "Reporter: That's terrible! What did you do? " +
          "Maya: My friend Ben ran to the front and held the wheel. I pressed the brake with my hands. " +
          "Another girl called the emergency number. " +
          "Reporter: Was anybody hurt? " +
          "Maya: No, nobody. The bus stopped at the side of the road. " +
          "Reporter: Did you know what to do before? " +
          "Maya: No, I didn't. But now I know!",
        questions: [
          { id: "a14-lp-1", type: "mc", topic: "listening-past", prompt: "What was the weather like?", options: ["It was raining.", "It was sunny.", "It was snowing."], answer: "It was raining.",
            explanation: "\"It was raining, and we were talking and laughing.\"" },
          { id: "a14-lp-2", type: "mc", topic: "listening-past", prompt: "What were the children doing when the driver felt ill?", options: ["They were talking and laughing.", "They were sleeping.", "They were singing."], answer: "They were talking and laughing.",
            explanation: "Ação em andamento quando tudo aconteceu: were talking and laughing." },
          { id: "a14-lp-3", type: "fill", topic: "listening-past", prompt: "Who held the wheel? (um nome)", accept: ["ben", "her friend ben", "maya's friend ben"],
            explanation: "\"My friend Ben ran to the front and held the wheel.\" (hold → held)" },
          { id: "a14-lp-4", type: "mc", topic: "listening-past", prompt: "What did Maya do?", options: ["She pressed the brake with her hands.", "She called the emergency number.", "She drove the bus."], answer: "She pressed the brake with her hands.",
            explanation: "\"I pressed the brake with my hands.\" Outra menina ligou para a emergência." },
          { id: "a14-lp-5", type: "mc", topic: "listening-past", prompt: "Was anybody hurt?", options: ["No, nobody was hurt.", "Yes, the driver was.", "Yes, Ben was."], answer: "No, nobody was hurt.",
            explanation: "\"No, nobody. The bus stopped at the side of the road.\"" }
        ]
      }
    ]
  });
})();
