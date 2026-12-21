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

  function expandPassage(p, listening) {
    var topic = listening ? "vacation-listening" : "vacation-reading";
    var out = {
      id: p.id,
      title: p.title,
      questions: p.q.map(function (q, i) {
        return {
          id: ID + "-" + p.id + "-" + i, type: "mc", topic: topic, prompt: q[0],
          options: q.slice(1, 4), answer: q[1], explanation: "No texto: \"" + q[4] + "\""
        };
      })
    };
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
  function drawQuestions(aulas, getStats, size, themed, inTheme) {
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
        all.push({ item: { question: q, aulaId: aula.id }, weight: weight(aula, q.topic), inTheme: inTheme(aula, q) });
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

  // Aquecimento do dia: até quatro perguntas do tema da semana e o resto de qualquer aula.
  function buildWarmup(day, aulas, getStats, size) {
    var theme = themeOfDay(day);
    return drawQuestions(aulas, getStats, size, 4, function (aula, q) {
      return !!((theme.aulas && theme.aulas.indexOf(aula.id) !== -1) || (theme.topics && theme.topics.indexOf(q.topic) !== -1));
    });
  }

  // Revisão fora das férias: qualquer aula, puxando o que mais erra.
  function buildReview(aulas, getStats, size) {
    return drawQuestions(aulas, getStats, size, 0, function () { return false; });
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function clozeOf(card) {
    return card.ex.replace(new RegExp(escapeRegExp(card.en), "i"), "___");
  }

  // Transforma cartas em perguntas: significado (múltipla escolha), completar a frase, ouvir e escrever.
  function buildCardQuiz(cards) {
    return QuizEngine.shuffle(cards).map(function (c, i) {
      var why = c.en + " = " + c.pt + ". \"" + c.ex + "\"";
      var q = { id: ID + "-card-" + c.id, topic: "vacation-vocab", explanation: why };
      if (i % 3 === 0) {
        var deck = DATA.decks.filter(function (d) { return d.id === c.deck; })[0];
        var others = QuizEngine.shuffle(deck.items.filter(function (o) { return o.id !== c.id; })).slice(0, 3);
        q.type = "mc";
        q.prompt = "O que significa \"" + c.en + "\"?";
        q.options = [c.pt].concat(others.map(function (o) { return o.pt; }));
        q.answer = c.pt;
      } else if (i % 3 === 1) {
        q.type = "fill";
        q.prompt = "Complete: " + clozeOf(c) + "\nDica: " + c.pt + " (começa com \"" + c.en.charAt(0) + "\")";
        q.accept = [c.en];
      } else {
        q.type = "fill";
        q.prompt = "Ouça e escreva em inglês.\nDica: " + c.pt;
        q.listen = c.en;
        q.accept = [c.en];
      }
      return { question: q, aulaId: ID };
    });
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
    todayIso: todayIso, todayIndex: todayIndex, isActivePeriod: isActivePeriod, formatDate: formatDate,
    dateOfDay: function (day) { return addDays(DATA.start, day); },
    cardById: cardById, newCards: newCards, deckOfDay: deckOfDay, themeOfDay: themeOfDay,
    passageOfDay: passageOfDay, duoOfDay: duoOfDay, tabooWords: tabooWords,
    buildWarmup: buildWarmup, buildReview: buildReview, buildCardQuiz: buildCardQuiz,
    dueCards: dueCards, gradeCard: gradeCard, load: load, save: save, markDone: markDone
  };
})();
