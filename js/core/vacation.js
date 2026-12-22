// Treino das férias e cartões: o que cai em cada dia, revisão espaçada e o que já foi feito.
// Só lógica e armazenamento, sem tela (tests/validate.js usa este arquivo fora do navegador).
// O conteúdo mora em data/vacation.js.
(function () {
  var DATA = window.QUIZ_FERIAS;
  if (!DATA) return;

  var STORAGE_KEY = "quizEnglish4Life.vacation.v1";
  var ID = "ferias";
  var NEW_PER_DAY = 5;
  var MAX_REVIEW = 10;
  // Dias até a carta voltar, por nível de memorização: errou volta ao nível 0 (amanhã).
  var INTERVALS = [1, 2, 4, 8, 16];
  var DUO_ORDER = ["interview", "dictation", "taboo", "dialogue", "listening", "infogap"];
  var DUO_LABELS = {
    interview: { name: "Entrevista", hint: "Um pergunta, o outro responde em frases completas." },
    dictation: { name: "Ditado", hint: "Um lê, o outro escreve no papel." },
    taboo: { name: "Adivinhe a palavra", hint: "Explique em inglês, sem dizer a palavra nem traduzir." },
    dialogue: { name: "Diálogo", hint: "Leiam, troquem os papéis e depois façam quase de cor." },
    listening: { name: "Escuta em dupla", hint: "Ouçam juntos, respondam separados e comparem." },
    infogap: { name: "Informação dividida", hint: "Só um tem as respostas. O outro precisa perguntar." }
  };

  // ---------- Datas (só ano-mês-dia, para o fuso não mudar o dia) ----------

  function toUtc(iso) {
    var p = iso.split("-").map(Number);
    return Date.UTC(p[0], p[1] - 1, p[2]);
  }
  function addDays(iso, n) {
    return new Date(toUtc(iso) + n * 86400000).toISOString().slice(0, 10);
  }
  function diffDays(from, to) {
    return Math.round((toUtc(to) - toUtc(from)) / 86400000);
  }
  function todayIso() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  var TOTAL_DAYS = diffDays(DATA.start, DATA.end) + 1;

  // ---------- Conteúdo ----------

  var CARDS = [];
  DATA.decks.forEach(function (deck) {
    deck.items = deck.cards.map(function (line, i) {
      var p = line.split("|");
      var card = { id: deck.id + "-" + i, deck: deck.id, en: p[0], pt: p[1], ex: p[2] };
      CARDS.push(card);
      return card;
    });
  });

  function cardById(id) {
    return CARDS.filter(function (c) { return c.id === id; })[0];
  }
  function newCards(day) {
    return CARDS.slice(day * NEW_PER_DAY, (day + 1) * NEW_PER_DAY);
  }
  function deckOfDay(day) {
    return DATA.decks[Math.floor((day * NEW_PER_DAY) / 15)];
  }
  function themeOfDay(day) {
    return DATA.themes.filter(function (t) { return day >= t.from && day <= t.to; })[0];
  }

  // Palavras que não valem como lacuna: curtas demais, sem conteúdo ou fáceis de confundir.
  var CLOZE_SKIP = /^(about|after|again|always|because|before|could|every|first|their|there|these|those|which|while|would|where|other|little|about|still|never|really|didn't|wasn't|weren't|isn't|aren't|don't)$/i;

  // Lacunas possíveis num texto: frases sem aspas, de 6 a 22 palavras; palavra com 5+ letras, em
  // minúscula (nome próprio fica de fora) e que não seja a primeira da frase.
  function clozeCandidates(text) {
    var out = [];
    (text.match(/[^.!?]+[.!?]/g) || []).forEach(function (raw) {
      var sentence = raw.trim();
      if (/["“”]/.test(sentence)) return;
      var words = sentence.split(/\s+/);
      if (words.length < 6 || words.length > 22) return;
      words.forEach(function (w, i) {
        var word = w.replace(/[^A-Za-z']/g, "");
        if (i === 0 || word.length < 5 || !/^[a-z']+$/.test(word) || CLOZE_SKIP.test(word)) return;
        out.push({ sentence: sentence, word: word });
      });
    });
    return out;
  }

  // Monta as perguntas de um texto do treino. Cada vez sai uma mistura diferente: duas de
  // múltipla escolha, duas de verdadeiro ou falso e uma lacuna com palavra do texto.
  function passageQuestions(p, listening) {
    var topic = listening ? "vacation-listening" : "vacation-reading";
    var mc = p.q.map(function (q, i) {
      return {
        id: ID + "-" + p.id + "-" + i, type: "mc", topic: topic, prompt: q[0],
        options: q.slice(1, 4), answer: q[1], explanation: "No texto: \"" + q[4] + "\""
      };
    });
    var tf = (p.tf || []).map(function (t, i) {
      var yes = t[0] === "T";
      return {
        id: ID + "-" + p.id + "-tf" + i, type: "mc", topic: topic, prompt: "Verdadeiro ou falso?\n" + t[1],
        options: ["Verdadeiro", "Falso"], answer: yes ? "Verdadeiro" : "Falso", keepOrder: true,
        explanation: (yes ? "Verdadeiro" : "Falso") + ". No texto: \"" + t[2] + "\""
      };
    });
    var gap = QuizEngine.shuffle(clozeCandidates(p.text))[0];
    var picked = QuizEngine.shuffle(mc).slice(0, 2).concat(QuizEngine.shuffle(tf).slice(0, 2));
    picked = QuizEngine.shuffle(picked);
    if (gap) {
      picked.push({
        id: ID + "-" + p.id + "-gap", type: "fill", topic: topic,
        prompt: (listening ? "Ouça de novo e complete com a palavra do áudio:\n" : "Complete com a palavra do texto:\n") +
          gap.sentence.replace(new RegExp("\\b" + escapeRegExp(gap.word) + "\\b"), "___") +
          "\nDica: começa com \"" + gap.word.charAt(0) + "\" e tem " + gap.word.length + " letras",
        accept: [gap.word], explanation: "No texto: \"" + gap.sentence + "\""
      });
    }
    return picked;
  }

  function expandPassage(p, listening) {
    var out = { id: p.id, title: p.title, questions: passageQuestions(p, listening) };
    out[listening ? "audio" : "text"] = p.text;
    return out;
  }

  // Dias pares são de leitura e ímpares de escuta. A cada três dias, em vez de um texto novo, volta
  // um texto das aulas (de preferência das aulas do tema da semana); nos de escuta, ele é só ouvido.
  function passageOfDay(day, aulas) {
    var listening = day % 2 === 1;
    if (day % 3 !== 2) {
      var before = 0;
      for (var i = 0; i < day; i++) if (i % 3 !== 2 && (i % 2 === 1) === listening) before += 1;
      return { listening: listening, passage: expandPassage((listening ? DATA.listenings : DATA.readings)[before], listening) };
    }
    var theme = themeOfDay(day);
    var sources = theme.texts || theme.aulas;
    var pool = [];
    aulas.forEach(function (aula) {
      if (sources && sources.indexOf(aula.id) === -1) return;
      (aula.passages || []).forEach(function (p) { pool.push({ aula: aula, passage: p }); });
    });
    var pick = pool[Math.floor(day / 3) % pool.length];
    var body = pick.passage.text || pick.passage.audio;
    var copy = { id: pick.passage.id, title: pick.passage.title, questions: pick.passage.questions };
    copy[listening ? "audio" : "text"] = body;
    return { listening: listening, passage: copy, aula: pick.aula };
  }

  function duoOfDay(day) {
    return { type: DUO_ORDER[day % 6], set: Math.floor(day / 6) };
  }

  // Sorteia perguntas avulsas das aulas; tópicos com mais erro no histórico saem com mais frequência.
  // inTheme(aula, pergunta) marca as que são do tema da semana, e themed diz quantas vêm dele.
  // lastSeen(id), opcional, diminui a chance do que apareceu há pouco tempo.
  function drawQuestions(aulas, getStats, size, themed, inTheme, lastSeen) {
    var now = Math.floor(Date.now() / 86400000);
    function freshness(q) {
      var age = now - (lastSeen ? lastSeen(q.id) : 0);
      return age < 7 ? 0.05 : age < 30 ? 0.4 : 1;
    }
    var cache = {};
    function weight(aula, topic) {
      var key = aula.id + "::" + topic;
      if (!(key in cache)) {
        var s = getStats(aula.id, topic);
        cache[key] = 0.2 + (s.attempts ? 1 - s.correct / s.attempts : 0.3);
      }
      return cache[key];
    }
    var all = [];
    aulas.forEach(function (aula) {
      (aula.questions || []).forEach(function (q) {
        all.push({ item: { question: q, aulaId: aula.id }, weight: weight(aula, q.topic) * freshness(q), inTheme: inTheme(aula, q) });
      });
    });
    var chosen = [];
    function draw(pool, n) {
      while (n > 0 && pool.length) {
        var total = pool.reduce(function (sum, e) { return sum + e.weight; }, 0);
        var r = Math.random() * total;
        var i = 0;
        while (i < pool.length - 1 && (r -= pool[i].weight) > 0) i += 1;
        chosen.push(pool.splice(i, 1)[0]);
        n -= 1;
      }
    }
    draw(all.filter(function (e) { return e.inTheme; }), themed);
    draw(all.filter(function (e) { return chosen.indexOf(e) === -1; }), size - chosen.length);
    return QuizEngine.shuffle(chosen.map(function (e) { return e.item; }));
  }

  // Aquecimento do dia: até quatro perguntas do tema da semana, duas de vocabulário e o resto de
  // qualquer aula. O vocabulário vem das palavras já treinadas nos cartões (nível mais baixo primeiro)
  // ou, se ainda forem poucas, das palavras dos dias anteriores. store é opcional; sem ele, lê o que
  // está salvo neste navegador.
  function buildWarmup(day, aulas, getStats, size, store, lastSeen) {
    var theme = themeOfDay(day);
    var seen = (store || load()).cards;
    var ids = QuizEngine.shuffle(Object.keys(seen).filter(cardById))
      .sort(function (a, b) { return seen[a].level - seen[b].level; });
    if (ids.length < 4) ids = QuizEngine.shuffle(CARDS.slice(0, day * NEW_PER_DAY).map(function (c) { return c.id; }));
    var vocab = ids.slice(0, ids.length >= 4 ? 2 : 0)
      .map(function (id) { return cardQuestion(cardById(id), QuizEngine.shuffle(SINGLE_FORMATS)[0]); });
    var lessons = drawQuestions(aulas, getStats, size - vocab.length, 4, function (aula, q) {
      return !!((theme.aulas && theme.aulas.indexOf(aula.id) !== -1) || (theme.topics && theme.topics.indexOf(q.topic) !== -1));
    }, lastSeen);
    return QuizEngine.shuffle(lessons.concat(vocab));
  }

  // Revisão fora das férias: qualquer aula, puxando o que mais erra.
  function buildReview(aulas, getStats, size, lastSeen) {
    return drawQuestions(aulas, getStats, size, 0, function () { return false; }, lastSeen);
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function clozeOf(card) {
    return card.ex.replace(new RegExp(escapeRegExp(card.en), "i"), "___");
  }

  // Embaralha as letras de cada palavra (espaços e hífens ficam no lugar), sem devolver o original.
  function scramble(text) {
    for (var tries = 0; tries < 20; tries++) {
      var out = text.split(/(\s+|-)/).map(function (part) {
        return /^[A-Za-z']{2,}$/.test(part) ? QuizEngine.shuffle(part.toLowerCase().split("")).join("") : part.toLowerCase();
      }).join("");
      if (out !== text.toLowerCase()) return out.split("").join(" ").replace(/\s{3}/g, "   /   ");
    }
    return text.toLowerCase().split("").reverse().join(" ");
  }

  function deckOf(card) {
    return DATA.decks.filter(function (d) { return d.id === card.deck; })[0];
  }
  function distractors(card, n) {
    return QuizEngine.shuffle(deckOf(card).items.filter(function (o) { return o.id !== card.id; })).slice(0, n);
  }

  // Formatos de uma carta só. "pair" (ligar pares) junta várias cartas e é montado à parte.
  var SINGLE_FORMATS = ["meaning", "reverse", "hear-pick", "cloze", "hear-write", "scramble", "true-false", "dictation"];

  function cardQuestion(c, format) {
    var why = c.en + " = " + c.pt + ". \"" + c.ex + "\"";
    var q = { id: ID + "-card-" + c.id + "-" + format, topic: "vacation-vocab", explanation: why };
    if (format === "meaning") {
      q.type = "mc";
      q.prompt = "O que significa \"" + c.en + "\"?";
      q.options = [c.pt].concat(distractors(c, 3).map(function (o) { return o.pt; }));
      q.answer = c.pt;
    } else if (format === "reverse" || format === "hear-pick") {
      q.type = "mc";
      q.prompt = format === "reverse" ? "Como se diz \"" + c.pt + "\" em inglês?" : "Ouça e escolha a palavra que você ouviu.";
      if (format === "hear-pick") q.listen = c.en;
      q.options = [c.en].concat(distractors(c, 3).map(function (o) { return o.en; }));
      q.answer = c.en;
    } else if (format === "cloze") {
      q.type = "fill";
      q.prompt = "Complete: " + clozeOf(c) + "\nDica: " + c.pt + " (começa com \"" + c.en.charAt(0) + "\")";
      q.accept = [c.en];
    } else if (format === "hear-write") {
      q.type = "fill";
      q.prompt = "Ouça e escreva em inglês.\nDica: " + c.pt;
      q.listen = c.en;
      q.accept = [c.en];
    } else if (format === "scramble") {
      q.type = "fill";
      var words = c.en.split(/\s+/).length;
      q.prompt = "Desembaralhe as letras e escreva " + (words > 1 ? "as " + words + " palavras (a barra separa uma da outra)." : "a palavra.") + "\n" + scramble(c.en) + "\nDica: " + c.pt;
      q.accept = [c.en];
    } else if (format === "true-false") {
      var right = Math.random() < 0.5;
      var shown = right ? c.pt : distractors(c, 1)[0].pt;
      q.type = "mc";
      q.prompt = "Verdadeiro ou falso?\n\"" + c.en + "\" significa \"" + shown + "\".";
      q.options = ["Verdadeiro", "Falso"];
      q.keepOrder = true;
      q.answer = right ? "Verdadeiro" : "Falso";
    } else {
      // Ditado da frase de exemplo. Vírgula, ponto e maiúscula não contam.
      q.type = "fill";
      q.prompt = "Ouça a frase e escreva tudo em inglês.\nDica: tem a palavra \"" + c.en + "\" (" + c.pt + ")";
      q.listen = c.ex;
      q.accept = [c.ex, c.ex.replace(/[,.!?]/g, "")];
    }
    return { question: q, aulaId: ID };
  }

  function pairQuestion(cards) {
    return {
      question: {
        id: ID + "-pairs-" + cards.map(function (c) { return c.id; }).join("-"), type: "match", topic: "vacation-vocab",
        prompt: "Ligue cada palavra ao significado.",
        pairs: cards.map(function (c) { return { left: c.en, right: c.pt }; }),
        explanation: cards.map(function (c) { return c.en + " = " + c.pt; }).join("; ")
      },
      aulaId: ID
    };
  }

  // Transforma cartas em perguntas, uma por carta, em formatos sorteados sem repetir até esgotar a
  // lista. Com 4 cartas ou mais, entra também um "ligue os pares" com quatro delas.
  function buildCardQuiz(cards) {
    var formats = [];
    var queue = QuizEngine.shuffle(cards).map(function (c) {
      if (!formats.length) formats = QuizEngine.shuffle(SINGLE_FORMATS);
      return cardQuestion(c, formats.pop());
    });
    if (cards.length >= 4) {
      var group = QuizEngine.shuffle(cards).filter(function (c, i, all) {
        return all.findIndex(function (o) { return o.pt === c.pt; }) === i;
      }).slice(0, 4);
      if (group.length === 4) queue.splice(Math.floor(Math.random() * (queue.length + 1)), 0, pairQuestion(group));
    }
    return queue;
  }

  function dueCards(store, today, exclude) {
    return Object.keys(store.cards)
      .filter(function (id) { return store.cards[id].due <= today && exclude.indexOf(id) === -1 && cardById(id); })
      .sort(function (a, b) { return store.cards[a].due < store.cards[b].due ? -1 : 1; })
      .map(cardById);
  }
  function gradeCard(store, id, ok, today) {
    var prev = store.cards[id];
    var level = !ok ? 0 : prev ? Math.min(prev.level + 1, INTERVALS.length - 1) : 1;
    store.cards[id] = { level: level, due: addDays(today, INTERVALS[level]) };
  }

  // Conteúdo da atividade em dupla, com sorteio: no ditado, cada um lê duas frases do conjunto e uma
  // frase de exemplo dos cartões já vistos; na entrevista, entra uma pergunta extra para cada um; no
  // diálogo, um desafio extra.
  function knownCards(day) {
    return CARDS.slice(0, (Math.max(0, day) + 1) * NEW_PER_DAY);
  }
  function duoContent(type, set, day) {
    if (type === "taboo") return { title: "Palavras dos cartões", words: tabooWords(day) };
    var base = DATA.duo[type][set];
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    if (type === "dictation") {
      var used = base.a.concat(base.b);
      var extra = QuizEngine.shuffle(knownCards(day)).map(function (c) { return c.ex; })
        .filter(function (ex) { return used.indexOf(ex) === -1; });
      out.a = QuizEngine.shuffle(base.a).slice(0, 2).concat(extra[0]);
      out.b = QuizEngine.shuffle(base.b).slice(0, 2).concat(extra[1]);
    } else if (type === "interview") {
      var bonus = QuizEngine.shuffle(DATA.duoExtras.questions);
      out.a = base.a.concat(bonus[0]);
      out.b = base.b.concat(bonus[1]);
    } else if (type === "dialogue") {
      out.extra = QuizEngine.shuffle(DATA.duoExtras.twists)[0];
    }
    return out;
  }

  function tabooWords(day) {
    var known = CARDS.slice(0, (day + 1) * NEW_PER_DAY);
    return QuizEngine.shuffle(known).slice(0, 6);
  }

  // ---------- Armazenamento ----------

  function load() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    data = data || {};
    data.days = data.days || {};
    data.cards = data.cards || {};
    return data;
  }
  function save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }
  function markDone(day, block) {
    var data = load();
    var iso = addDays(DATA.start, day);
    data.days[iso] = data.days[iso] || {};
    data.days[iso][block] = true;
    save(data);
  }

  function todayIndex() {
    return Math.max(0, Math.min(TOTAL_DAYS - 1, diffDays(DATA.start, todayIso())));
  }
  function isActivePeriod() {
    var t = todayIso();
    return t >= DATA.start && t <= DATA.end;
  }
  function formatDate(iso) {
    var p = iso.split("-");
    var names = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
    return names[new Date(toUtc(iso)).getUTCDay()] + ", " + p[2] + "/" + p[1];
  }

  window.Vacation = {
    ID: ID, DATA: DATA, TOTAL_DAYS: TOTAL_DAYS, MAX_REVIEW: MAX_REVIEW, CARDS: CARDS, DUO_ORDER: DUO_ORDER, DUO_LABELS: DUO_LABELS,
    todayIso: todayIso, addDays: addDays, todayIndex: todayIndex, isActivePeriod: isActivePeriod, formatDate: formatDate,
    dateOfDay: function (day) { return addDays(DATA.start, day); },
    cardById: cardById, newCards: newCards, deckOfDay: deckOfDay, themeOfDay: themeOfDay,
    passageOfDay: passageOfDay, duoOfDay: duoOfDay, tabooWords: tabooWords, duoContent: duoContent,
    clozeCandidates: clozeCandidates, SINGLE_FORMATS: SINGLE_FORMATS, cardQuestion: cardQuestion,
    buildWarmup: buildWarmup, buildReview: buildReview, buildCardQuiz: buildCardQuiz,
    dueCards: dueCards, gradeCard: gradeCard, load: load, save: save, markDone: markDone
  };
})();
