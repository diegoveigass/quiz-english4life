// Aba Férias: treino do dia (aquecimento, flashcards, leitura/escuta e atividade em dupla).
// O conteúdo mora em data/ferias.js; as rodadas de perguntas usam a tela de quiz do app.js, que
// entrega aqui (Vacation.init) o que esta aba precisa dele. A parte de cima deste arquivo é
// lógica pura (sem DOM), exposta em Vacation.logic para poder ser validada fora do navegador.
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
    interview: { icon: "🎤", name: "Entrevista", hint: "Um pergunta, o outro responde em frases completas." },
    dictation: { icon: "✍️", name: "Ditado", hint: "Um lê, o outro escreve no papel." },
    taboo: { icon: "🤐", name: "Adivinhe a palavra", hint: "Explique em inglês, sem dizer a palavra nem traduzir." },
    dialogue: { icon: "🎭", name: "Diálogo", hint: "Leiam, troquem os papéis e depois façam quase de cor." },
    listening: { icon: "👂", name: "Escuta em dupla", hint: "Ouçam juntos, respondam separados e comparem." },
    infogap: { icon: "🧩", name: "Informação dividida", hint: "Só um tem as respostas. O outro precisa perguntar." }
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

  // Seis perguntas avulsas das aulas: quatro do tema da semana (quando ele tem aulas ou tópicos
  // próprios) e o resto de qualquer aula. Tópicos com mais erro no histórico saem com mais frequência.
  function buildWarmup(day, aulas, getStats, size) {
    var theme = themeOfDay(day);
    var all = [];
    aulas.forEach(function (aula) {
      (aula.questions || []).forEach(function (q) {
        var s = getStats(aula.id, q.topic);
        var errorRate = s.attempts ? 1 - s.correct / s.attempts : 0.3;
        all.push({
          item: { question: q, aulaId: aula.id },
          weight: 0.2 + errorRate,
          inTheme: !!((theme.aulas && theme.aulas.indexOf(aula.id) !== -1) || (theme.topics && theme.topics.indexOf(q.topic) !== -1))
        });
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
    draw(all.filter(function (e) { return e.inTheme; }), 4);
    draw(all.filter(function (e) { return chosen.indexOf(e) === -1; }), size - chosen.length);
    return QuizEngine.shuffle(chosen.map(function (e) { return e.item; }));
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

  // ---------- Tela ----------

  var app = null; // { el, escapeHtml, speak, stopSpeak, startQueue, isIdle, aulas }
  var ui = { view: "home", day: 0, cards: null, duo: null };

  var BOX = "rounded-xl border border-slate-200 bg-white p-5 shadow-sm";
  var PRIMARY = "rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700";
  var SECONDARY = "rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100";

  function esc(s) { return app.escapeHtml(s); }
  function button(action, label, cls, extra) {
    return '<button type="button" data-act="' + action + '" ' + (extra || "") + ' class="' + cls + '">' + label + "</button>";
  }
  function speakButton(text, label) {
    return button("speak", "🔊" + (label ? " " + label : ""), SECONDARY, 'data-text="' + esc(text) + '" aria-label="Ouvir em inglês"');
  }
  function todayIndex() {
    return Math.max(0, Math.min(TOTAL_DAYS - 1, diffDays(DATA.start, todayIso())));
  }
  function formatDate(iso) {
    var p = iso.split("-");
    var names = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
    return names[new Date(toUtc(iso)).getUTCDay()] + ", " + p[2] + "/" + p[1];
  }

  function show(html, handlers) {
    var root = app.el("quiz-panel");
    root.innerHTML = html;
    Array.prototype.forEach.call(root.querySelectorAll("[data-act]"), function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-act");
        if (act === "speak") return app.speak(btn.getAttribute("data-text"), 0.9);
        if (act === "speak-slow") return app.speak(btn.getAttribute("data-text"), 0.7);
        if (act === "home") return goHome();
        handlers[act](btn);
      });
    });
  }

  function goHome() {
    app.stopSpeak();
    ui.view = "home";
    ui.cards = null;
    ui.duo = null;
    render();
  }

  function render() {
    if (ui.view === "cards") return renderCard();
    if (ui.view === "duo") return renderDuo();
    if (ui.view === "library") return renderLibrary();
    renderHome();
  }

  function renderHome() {
    var store = load();
    var day = ui.day;
    var iso = addDays(DATA.start, day);
    var done = store.days[iso] || {};
    var theme = themeOfDay(day);
    var deck = deckOfDay(day);
    var fresh = newCards(day);
    var due = dueCards(store, todayIso(), fresh.map(function (c) { return c.id; }));
    var text = passageOfDay(day, app.aulas);
    var duo = DUO_LABELS[duoOfDay(day).type];
    var doneDays = Object.keys(store.days).length;

    var blocks = [
      { id: "warmup", icon: "🔥", name: "Aquecimento", time: "5 min", desc: "6 questões misturadas das aulas, com mais chance para o que você erra." },
      { id: "cards", icon: "🃏", name: "Flashcards", time: "3 min", desc: deck.icon + " " + deck.title + ": 5 palavras novas" + (due.length ? " + " + Math.min(due.length, MAX_REVIEW) + " para revisar" : "") + "." },
      { id: "text", icon: text.listening ? "🎧" : "📖", name: text.listening ? "Escuta" : "Leitura", time: "5 min", desc: "“" + text.passage.title + "”" + (text.aula ? " (revisão da " + text.aula.label + ")" : "") },
      { id: "duo", icon: "👫", name: "Em dupla: " + duo.name, time: "5 a 10 min", desc: duo.hint }
    ];

    var grid = "";
    for (var i = 0; i < TOTAL_DAYS; i++) {
      var dIso = addDays(DATA.start, i);
      var cls = i === day ? "bg-indigo-600 text-white" : store.days[dIso] ? "bg-emerald-50 text-emerald-700 border border-emerald-300" : "bg-slate-100 text-slate-500";
      grid += button("day", String(Number(dIso.slice(8))), "h-9 rounded-md text-xs font-medium " + cls,
        'data-day="' + i + '" aria-label="' + formatDate(dIso) + (store.days[dIso] ? ", feito" : "") + '"');
    }

    show(
      '<div class="' + BOX + '">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
      '<p class="text-sm text-slate-500">Dia ' + (day + 1) + " de " + TOTAL_DAYS + " · " + formatDate(iso) + "</p>" +
      '<p class="text-sm font-medium text-emerald-700">' + doneDays + (doneDays === 1 ? " dia feito" : " dias feitos") + "</p></div>" +
      '<h2 class="mt-1 text-xl font-bold text-slate-900">' + esc(theme.title) + "</h2>" +
      '<p class="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">💡 ' + esc(theme.tip) + "</p>" +
      '<div class="mt-3 divide-y divide-slate-100">' +
      blocks.map(function (b) {
        return '<div class="flex items-center gap-3 py-3">' +
          '<span class="text-2xl">' + b.icon + "</span>" +
          '<div class="min-w-0 flex-1"><p class="text-sm font-semibold text-slate-900">' + esc(b.name) +
          ' <span class="font-normal text-slate-400">' + b.time + "</span></p>" +
          '<p class="text-sm text-slate-500">' + esc(b.desc) + "</p></div>" +
          button("start", done[b.id] ? "✅ Refazer" : "Começar", done[b.id] ? SECONDARY : PRIMARY, 'data-block="' + b.id + '"') +
          "</div>";
      }).join("") + "</div>" +
      '<p class="mt-2 text-xs text-slate-400">Um bloco só já conta como dia feito.</p></div>' +
      '<div class="mt-4 ' + BOX + '"><p class="mb-3 text-sm font-semibold text-slate-700">🗓️ Escolher outro dia</p>' +
      '<div class="grid grid-cols-7 gap-1.5">' + grid + "</div>" +
      '<div class="mt-4">' + button("library", "🎒 Treino livre: todos os flashcards e atividades", SECONDARY + " w-full") + "</div></div>",
      {
        day: function (btn) { ui.day = Number(btn.getAttribute("data-day")); render(); },
        library: function () { ui.view = "library"; render(); },
        start: function (btn) { startBlock(btn.getAttribute("data-block")); }
      }
    );
  }

  function startBlock(block) {
    var day = ui.day;
    var finish = function () { markDone(day, block); };
    if (block === "warmup") {
      app.startQueue(function () { return buildWarmup(day, app.aulas, ProgressStore.getTopicStats, 6); }, "Aquecimento", finish);
    } else if (block === "cards") {
      var fresh = newCards(day);
      var due = dueCards(load(), todayIso(), fresh.map(function (c) { return c.id; })).slice(0, MAX_REVIEW);
      startCards(due.concat(fresh), finish);
    } else if (block === "text") {
      var t = passageOfDay(day, app.aulas);
      app.startQueue(function () {
        return t.passage.questions.map(function (q) {
          return { question: q, passage: t.passage, aulaId: t.aula ? t.aula.id : ID };
        });
      }, t.listening ? "Escuta" : "Leitura", finish);
    } else {
      var d = duoOfDay(day);
      startDuo(d.type, d.set, day, finish);
    }
  }

  function renderLibrary() {
    show(
      '<div class="' + BOX + '">' + button("home", "← Voltar ao treino do dia", "text-sm text-indigo-600 underline") +
      '<h2 class="mt-3 text-lg font-bold text-slate-900">🃏 Flashcards por tema</h2>' +
      '<div class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">' +
      DATA.decks.map(function (d) {
        return button("deck", d.icon + " " + esc(d.title), SECONDARY + " text-left", 'data-id="' + d.id + '"');
      }).join("") + "</div>" +
      '<h2 class="mt-6 text-lg font-bold text-slate-900">👫 Atividades em dupla</h2>' +
      DUO_ORDER.map(function (type) {
        var l = DUO_LABELS[type];
        var sets = type === "taboo" ? [{ title: "Sortear 6 palavras" }] : DATA.duo[type];
        return '<p class="mb-2 mt-4 text-sm font-semibold text-slate-700">' + l.icon + " " + l.name + "</p>" +
          '<div class="flex flex-wrap gap-2">' + sets.map(function (s, i) {
            return button("duo", esc(s.title), SECONDARY, 'data-type="' + type + '" data-set="' + i + '"');
          }).join("") + "</div>";
      }).join("") + "</div>",
      {
        deck: function (btn) {
          var deck = DATA.decks.filter(function (d) { return d.id === btn.getAttribute("data-id"); })[0];
          startCards(deck.items, function () {});
        },
        duo: function (btn) {
          startDuo(btn.getAttribute("data-type"), Number(btn.getAttribute("data-set")), TOTAL_DAYS - 1, function () {});
        }
      }
    );
  }

  // ---------- Flashcards ----------

  function startCards(cards, onFinish) {
    ui.view = "cards";
    ui.cards = { all: cards, mode: null, onFinish: onFinish };
    render();
  }

  var CARD_MODES = {
    en: { label: "🇺🇸 Inglês → português", hint: "Veja a palavra e lembre o significado." },
    pt: { label: "🇧🇷 Português → inglês", hint: "Mais difícil: lembre a palavra em inglês." },
    ear: { label: "🎧 Só ouvindo", hint: "Ouça a palavra, sem ver a escrita." },
    duo: { label: "👫 Em dupla, valendo ponto", hint: "Um mostra a carta, o outro responde em voz alta." },
    quiz: { label: "📝 Exercícios com as palavras", hint: "Múltipla escolha, completar a frase e ouvir e escrever." }
  };

  function renderCard() {
    var c = ui.cards;
    if (!c.mode) {
      show(
        '<div class="' + BOX + '">' + button("home", "← Voltar", "text-sm text-indigo-600 underline") +
        '<h2 class="mt-3 text-lg font-bold text-slate-900">🃏 ' + c.all.length + " cartas. Como vocês querem treinar?</h2>" +
        '<div class="mt-3 space-y-2">' + Object.keys(CARD_MODES).map(function (m) {
          return button("mode", '<span class="block text-sm font-semibold text-slate-900">' + CARD_MODES[m].label + '</span><span class="text-sm text-slate-500">' + CARD_MODES[m].hint + "</span>",
            "block w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-left hover:border-indigo-300 hover:bg-indigo-50", 'data-mode="' + m + '"');
        }).join("") + "</div></div>",
        {
          mode: function (btn) {
            var mode = btn.getAttribute("data-mode");
            if (mode === "quiz") {
              ui.view = "home";
              return app.startQueue(function () { return buildCardQuiz(c.all); }, "Flashcards", c.onFinish);
            }
            c.mode = mode;
            c.queue = QuizEngine.shuffle(c.all);
            c.total = c.queue.length;
            c.seen = {};
            c.right = 0;
            c.count = 0;
            c.score = { A: 0, B: 0 };
            c.flipped = false;
            render();
            if (mode === "ear") app.speak(c.queue[0].en, 0.9);
          }
        }
      );
      return;
    }
    if (!c.queue.length) return renderCardsEnd();

    var card = c.queue[0];
    var player = c.count % 2 === 0 ? "A" : "B";
    var front = c.mode === "pt"
      ? '<p class="text-3xl font-bold text-slate-900">' + esc(card.pt) + "</p>"
      : c.mode === "ear"
        ? '<p class="mb-3 text-slate-500">Que palavra é essa?</p>'
        : '<p class="text-3xl font-bold text-slate-900">' + esc(card.en) + "</p>";
    if (c.mode !== "pt") front += '<div class="mt-4">' + speakButton(card.en, "Ouvir") + "</div>";
    var back = '<p class="text-3xl font-bold text-slate-900">' + esc(card.en) + "</p>" +
      '<p class="mt-1 text-lg text-indigo-600">' + esc(card.pt) + "</p>" +
      '<p class="mt-4 text-slate-600">' + esc(card.ex) + "</p>" +
      '<div class="mt-4 flex justify-center gap-2">' + speakButton(card.en, "Palavra") + speakButton(card.ex, "Frase") + "</div>";

    show(
      '<div class="' + BOX + '"><div class="flex items-center justify-between text-xs text-slate-400">' +
      button("home", "← Sair", "text-sm text-indigo-600 underline") +
      "<span>" + (c.queue.length === 1 ? "Última carta" : "Faltam " + c.queue.length) + "</span></div>" +
      (c.mode === "duo" ? '<p class="mt-3 rounded-lg bg-amber-50 p-2 text-center text-sm font-medium text-amber-800">Pessoa ' + player + " responde · A " + c.score.A + " x " + c.score.B + " B</p>" : "") +
      '<div class="my-5 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center" style="min-height:15rem">' +
      (c.flipped ? back : front) + "</div>" +
      (c.flipped
        ? '<div class="grid grid-cols-2 gap-2">' +
          button("no", "❌ Errei", "rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800") +
          button("yes", "✅ Acertei", "rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800") + "</div>"
        : button("flip", "Virar a carta", PRIMARY + " w-full")) + "</div>",
      {
        flip: function () { c.flipped = true; render(); },
        yes: function () { answerCard(true, player); },
        no: function () { answerCard(false, player); }
      }
    );
  }

  // Só a primeira resposta de cada carta conta na memorização; a errada volta no fim da rodada.
  function answerCard(ok, player) {
    var c = ui.cards;
    var card = c.queue.shift();
    app.stopSpeak();
    if (!c.seen[card.id]) {
      c.seen[card.id] = true;
      if (ok) c.right += 1;
      var store = load();
      gradeCard(store, card.id, ok, todayIso());
      save(store);
    }
    if (c.mode === "duo") {
      if (ok) c.score[player] += 1;
    } else if (!ok) {
      c.queue.push(card);
    }
    c.count += 1;
    c.flipped = false;
    if (!c.queue.length) c.onFinish();
    render();
    if (c.mode === "ear" && c.queue.length) app.speak(c.queue[0].en, 0.9);
  }

  function renderCardsEnd() {
    var c = ui.cards;
    var result = c.mode === "duo"
      ? (c.score.A === c.score.B ? "🤝 Empate!" : "🏆 Pessoa " + (c.score.A > c.score.B ? "A" : "B") + " venceu!") + " " + c.score.A + " x " + c.score.B
      : "🎉 " + c.right + " de " + c.total + " de primeira!";
    show(
      '<div class="' + BOX + ' text-center"><p class="text-2xl font-bold text-slate-900">' + result + "</p>" +
      '<p class="mt-2 text-sm text-slate-500">As cartas voltam para revisão nos próximos dias. As que você errou voltam amanhã.</p>' +
      '<div class="mt-5 flex flex-wrap justify-center gap-2">' + button("again", "Treinar de outro jeito", SECONDARY) + button("home", "Voltar ao treino", PRIMARY) + "</div></div>",
      { again: function () { c.mode = null; render(); } }
    );
  }

  // ---------- Atividades em dupla ----------
  // Cada atividade vira uma lista de passos { who, secret, title, html }. Passo secreto começa
  // coberto, com o aviso de para quem passar o celular.

  function list(items) {
    return '<ul class="space-y-3">' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
  }
  function sentence(text) {
    return '<div class="flex items-center justify-between gap-3"><span class="text-base font-medium text-slate-900">' + esc(text) + "</span>" + speakButton(text) + "</div>";
  }
  function note(text) {
    return '<p class="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">' + text + "</p>";
  }

  var DUO_STEPS = {
    interview: function (s) {
      var starters = note("Para começar a resposta: " + s.starters.map(esc).join(" · "));
      return [
        { title: "Pessoa A pergunta, Pessoa B responde", html: list(s.a.map(sentence)) + starters },
        { title: "Pessoa B pergunta, Pessoa A responde", html: list(s.b.map(sentence)) + starters },
        { title: "Conte sobre o outro", html: '<p class="text-slate-700">Sem olhar as respostas, cada um conta em inglês duas coisas que ouviu do outro.</p>' + note("Atenção aos pronomes: he/she antes do verbo, his/her antes do que é dele ou dela. E verbo no passado!") }
      ];
    },
    dictation: function (s) {
      var how = note("Leia cada frase duas vezes. Toque em 🔊 antes, se quiser conferir a pronúncia.");
      return [
        { who: "A", secret: true, title: "Pessoa A lê, Pessoa B escreve", html: list(s.a.map(sentence)) + how },
        { who: "B", secret: true, title: "Pessoa B lê, Pessoa A escreve", html: list(s.b.map(sentence)) + how },
        { title: "Confiram juntos", html: list(s.a.concat(s.b).map(sentence)) }
      ];
    },
    taboo: function (s) {
      function side(words) {
        return list(words.map(function (c) {
          return '<div class="flex items-center justify-between gap-3"><span><span class="text-xl font-bold text-slate-900">' + esc(c.en) + '</span> <span class="text-sm text-slate-500">' + esc(c.pt) + "</span></span>" + speakButton(c.en) + "</div>";
        })) + note("Ajuda: It's a thing that... · It's a place where... · You use it to... · It's the opposite of...");
      }
      return [
        { who: "A", secret: true, title: "Pessoa A explica 3 palavras", html: side(s.words.slice(0, 3)) },
        { who: "B", secret: true, title: "Pessoa B explica 3 palavras", html: side(s.words.slice(3, 6)) },
        { title: "Fechem com frases", html: '<p class="mb-3 text-slate-700">Cada um cria uma frase com uma destas palavras.</p>' + list(s.words.map(function (c) { return sentence(c.ex); })) }
      ];
    },
    dialogue: function (s) {
      function lines(fn) {
        return s.lines.map(function (l, i) {
          return '<p class="py-1.5"><span class="mr-2 rounded px-2 py-0.5 text-xs font-bold ' + (i % 2 ? "bg-emerald-50 text-emerald-700" : "bg-indigo-50 text-indigo-600") + '">' + (i % 2 ? "B" : "A") + '</span><span class="text-slate-800">' + esc(fn(l)) + "</span></p>";
        }).join("");
      }
      var firstWords = function (l) {
        var w = l.split(" ");
        return w.length <= 3 ? w[0] + " ..." : w.slice(0, 2).join(" ") + " ...";
      };
      return [
        { title: "Ouçam e leiam em voz alta", html: speakButton(s.lines.join(" "), "Ouvir o diálogo") + '<div class="mt-3">' + lines(function (l) { return l; }) + "</div>" + note("Depois troquem os papéis e leiam de novo.") },
        { title: "Agora quase de cor", html: lines(firstWords) + note("Só o começo de cada fala. Não precisa sair igual, precisa fazer sentido.") },
        { title: "Improviso", html: '<p class="text-slate-700">' + esc(s.twist) + "</p>" }
      ];
    },
    listening: function (s) {
      var controls = '<div class="flex flex-wrap gap-2">' + speakButton(s.text, "Ouvir") +
        button("speak-slow", "🐢 Devagar", SECONDARY, 'data-text="' + esc(s.text) + '"') + "</div>";
      return [
        { title: "Ouçam duas vezes, sem anotar", html: controls },
        { title: "Respondam separados, no papel", html: controls + '<div class="mt-4">' + list(s.q.map(function (q) { return '<span class="font-medium text-slate-900">' + esc(q[0]) + "</span>"; })) + "</div>" + note("Não vale olhar a resposta do outro! Comparem em inglês: I think... / Are you sure?") },
        { title: "Confiram", html: controls + '<div class="mt-4">' + list(s.q.map(function (q) { return '<span class="text-slate-500">' + esc(q[0]) + '</span><br><span class="font-medium text-emerald-700">' + esc(q[1]) + "</span>"; })) + '</div><p class="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">' + esc(s.text) + "</p>" }
      ];
    },
    infogap: function (s) {
      function toFind(facts) {
        return '<p class="mb-3 text-slate-700">Descubra, perguntando em inglês. Anote no papel:</p>' + list(facts.map(function (f) { return '<span class="text-lg font-medium text-slate-900">' + esc(f[0]) + "</span>"; }));
      }
      function answers(facts) {
        return list(facts.map(function (f) { return '<span class="text-sm text-slate-500">' + esc(f[0]) + "</span>" + sentence(f[1]); })) + note("Responda só o que for perguntado. Não mostre a tela!");
      }
      return [
        { title: "Pessoa B vai descobrir", html: toFind(s.a) },
        { who: "A", secret: true, title: "Pessoa A responde", html: answers(s.a) },
        { title: "Pessoa A vai descobrir", html: toFind(s.b) },
        { who: "B", secret: true, title: "Pessoa B responde", html: answers(s.b) },
        { title: "Perguntas-modelo", html: '<p class="mb-3 text-slate-700">Comparem com as perguntas que vocês fizeram.</p>' + list(s.a.concat(s.b).map(function (f) { return sentence(f[2]); })) }
      ];
    }
  };

  function startDuo(type, set, day, onFinish) {
    var content = type === "taboo" ? { title: "Palavras dos flashcards", words: tabooWords(day) } : DATA.duo[type][set];
    ui.view = "duo";
    ui.duo = { type: type, title: content.title, steps: DUO_STEPS[type](content), index: 0, open: false, onFinish: onFinish };
    render();
  }

  function renderDuo() {
    var d = ui.duo;
    var step = d.steps[d.index];
    var label = DUO_LABELS[d.type];
    var covered = step.secret && !d.open;
    var last = d.index === d.steps.length - 1;
    var body = covered
      ? '<div class="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center" style="min-height:15rem">' +
        '<p class="text-4xl">📱</p><p class="mt-3 text-lg font-bold text-slate-900">Passe o celular para a Pessoa ' + step.who + "</p>" +
        '<p class="mb-4 mt-1 text-sm text-slate-500">A outra pessoa não pode ver a tela.</p>' + button("open", "Estou com o celular", PRIMARY) + "</div>"
      : step.html;
    show(
      '<div class="' + BOX + '"><div class="flex items-center justify-between text-xs text-slate-400">' +
      button("home", "← Sair", "text-sm text-indigo-600 underline") + "<span>Passo " + (d.index + 1) + " de " + d.steps.length + "</span></div>" +
      '<p class="mt-3 text-sm text-slate-500">' + label.icon + " " + label.name + " · " + esc(d.title) + "</p>" +
      '<h2 class="mb-4 mt-1 text-lg font-bold text-slate-900">' + esc(step.title) + "</h2>" + body +
      '<div class="mt-5 flex justify-between gap-2">' +
      (d.index ? button("prev", "Anterior", SECONDARY) : "<span></span>") +
      (covered ? "" : button("next", last ? "Terminar 🏁" : "Próximo passo →", PRIMARY)) + "</div></div>",
      {
        open: function () { d.open = true; render(); },
        prev: function () { app.stopSpeak(); d.index -= 1; d.open = false; render(); },
        next: function () {
          app.stopSpeak();
          if (last) { d.onFinish(); return goHome(); }
          d.index += 1;
          d.open = false;
          render();
        }
      }
    );
  }

  window.Vacation = {
    id: ID,
    label: "🏖️ Férias",
    isActivePeriod: function () { var t = todayIso(); return t >= DATA.start && t <= DATA.end; },
    init: function (deps) {
      app = deps;
      ui.day = todayIndex();
      // No celular a página costuma ficar aberta de um dia para o outro: ao voltar, abre o dia certo.
      var openedOn = todayIso();
      document.addEventListener("visibilitychange", function () {
        if (document.hidden || todayIso() === openedOn) return;
        openedOn = todayIso();
        ui.day = todayIndex();
        if (ui.view === "home" && app.isIdle()) render();
      });
    },
    render: render,
    goHome: goHome,
    logic: {
      TOTAL_DAYS: TOTAL_DAYS, CARDS: CARDS, DUO_ORDER: DUO_ORDER, addDays: addDays, newCards: newCards, themeOfDay: themeOfDay,
      passageOfDay: passageOfDay, duoOfDay: duoOfDay, buildWarmup: buildWarmup, buildCardQuiz: buildCardQuiz,
      clozeOf: clozeOf, gradeCard: gradeCard, dueCards: dueCards
    }
  };
})();
