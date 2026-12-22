// Cartões: escolha do baralho (#/cards) e o treino em si (#/cards/play). A memorização (quando cada
// carta volta) fica em Vacation.gradeCard.
(function () {
  var esc = UI.esc;
  var c = null; // treino atual: { all, day, home, mode, queue, total, seen, right, count, score, flipped }

  var MODES = {
    en: { label: "Inglês para português", hint: "Veja a palavra e lembre o significado." },
    pt: { label: "Português para inglês", hint: "Mais difícil: lembre a palavra em inglês." },
    ear: { label: "Só ouvindo", hint: "Ouça a palavra, sem ver a escrita." },
    duo: { label: "Em dupla, valendo ponto", hint: "Um mostra a carta, o outro responde em voz alta." },
    quiz: { label: "Exercícios com as palavras", hint: "Escolher, completar a frase, ouvir e escrever." }
  };

  // ---------- Baralhos e atividades ----------

  function library() {
    var due = Vacation.dueCards(Vacation.load(), Vacation.todayIso(), []);
    UI.mount(
      '<h1 class="page-title">Cartões</h1>' +
      (due.length
        ? UI.btn("due", "Revisar " + UI.plural(Math.min(due.length, Vacation.MAX_REVIEW), "palavra", "palavras"), "btn-primary btn-wide")
        : '<p class="soft">Nada para revisar hoje. Cada palavra treinada volta aqui nos dias seguintes.</p>') +
      '<section class="section"><h2>Baralhos</h2><ul class="rows">' + Vacation.DATA.decks.map(function (d, i) {
        return '<li><button type="button" class="row" data-act="deck" data-i="' + i + '"><span class="row-main"><span class="row-title">' + esc(d.title) + '</span><span class="soft">' + d.items.length + " palavras</span></span>" + UI.icon("next", 20) + "</button></li>";
      }).join("") + "</ul></section>" +
      '<section class="section"><h2>Atividades em dupla</h2>' + Vacation.DUO_ORDER.map(function (type) {
        var label = Vacation.DUO_LABELS[type];
        var sets = type === "taboo" ? [{ title: "Sortear 6 palavras" }] : Vacation.DATA.duo[type];
        return UI.fold(label.name, '<p class="soft" style="margin-bottom:.75rem">' + label.hint + '</p><div class="btn-row">' + sets.map(function (s, i) {
          return UI.btn("duo", esc(s.title), "", 'data-type="' + type + '" data-set="' + i + '"');
        }).join("") + "</div>");
      }).join("") + "</section>",
      {
        title: "Cartões",
        handlers: {
          due: function () { play(due.slice(0, Vacation.MAX_REVIEW)); },
          deck: function (b) { play(Vacation.DATA.decks[Number(b.getAttribute("data-i"))].items); },
          duo: function (b) { Screens.duo.play(b.getAttribute("data-type"), Number(b.getAttribute("data-set"))); }
        }
      }
    );
  }

  // ---------- Treino ----------

  // day só vem no treino das férias: terminar marca o bloco daquele dia como feito.
  function play(cards, day) {
    c = { all: cards, day: day, home: location.hash || "#/today", mode: null };
    Router.go("#/cards/play");
  }

  function exit() {
    Router.back(c.home);
  }

  function chooseMode() {
    UI.mount(
      '<div class="stage"><div class="stage-top"><button type="button" class="icon-btn" data-act="exit" aria-label="Sair">' + UI.icon("close") + "</button></div>" +
      '<div class="stage-body"><h1>Como treinar ' + UI.plural(c.all.length, "palavra", "palavras") + '</h1><ul class="rows" style="margin-top:1rem">' +
      Object.keys(MODES).map(function (m) {
        return '<li><button type="button" class="row" data-act="mode" data-mode="' + m + '"><span class="row-main"><span class="row-title">' + MODES[m].label + '</span><span class="soft">' + MODES[m].hint + "</span></span>" + UI.icon("next", 20) + "</button></li>";
      }).join("") + "</ul></div></div>",
      { title: "Cartões", immersive: true, handlers: { exit: exit, mode: function (b) { begin(b.getAttribute("data-mode")); } } }
    );
  }

  function begin(mode) {
    if (mode === "quiz") {
      return Rounds.start({ kind: "cards", ids: c.all.map(function (x) { return x.id; }), day: c.day });
    }
    c.mode = mode;
    c.queue = QuizEngine.shuffle(c.all);
    c.total = c.queue.length;
    c.seen = {};
    c.right = 0;
    c.count = 0;
    c.score = { A: 0, B: 0 };
    c.flipped = false;
    Habit.begin();
    renderCard();
    if (mode === "ear") Speech.speak(c.queue[0].en);
  }

  function renderCard() {
    var card = c.queue[0];
    var player = c.count % 2 === 0 ? "A" : "B";
    var face;
    if (c.flipped) {
      face = '<h1 class="flash-word" lang="en">' + esc(card.en) + '</h1><p class="flash-meaning">' + esc(card.pt) + '</p><p class="soft" lang="en">' + esc(card.ex) + "</p>" +
        '<div class="btn-row" style="justify-content:center">' + UI.speakBtn(card.en, "Palavra") + UI.speakBtn(card.ex, "Frase") + "</div>" + Speech.speedControl();
    } else {
      face = c.mode === "ear" ? '<h1 class="flash-meaning">Que palavra é essa?</h1>'
        : c.mode === "pt" ? '<h1 class="flash-word">' + esc(card.pt) + "</h1>"
        : '<h1 class="flash-word" lang="en">' + esc(card.en) + "</h1>";
      if (c.mode !== "pt") face += UI.speakBtn(card.en, "Ouvir") + Speech.speedControl();
    }
    UI.mount(
      '<div class="stage">' + UI.stageTop(Math.round(((c.total - Math.min(c.queue.length, c.total)) / c.total) * 100), c.queue.length === 1 ? "Última carta" : "Faltam " + c.queue.length) +
      '<div class="stage-body stack">' + (c.mode === "duo" ? '<p class="tip">Pessoa ' + player + " responde. Placar: A " + c.score.A + ", B " + c.score.B + "</p>" : "") +
      '<div class="flash">' + face + "</div></div>" +
      '<div class="dock">' + (c.flipped
        ? '<div class="btn-pair">' + UI.btn("no", UI.icon("close", 20) + "Errei", "btn-wrong") + UI.btn("yes", UI.icon("check", 20) + "Acertei", "btn-right") + "</div>"
        : UI.btn("flip", "Virar a carta", "btn-primary btn-wide")) + "</div></div>",
      {
        title: "Cartões",
        immersive: true,
        handlers: {
          exit: exit,
          flip: function () { c.flipped = true; renderCard(); },
          yes: function () { answer(true, player); },
          no: function () { answer(false, player); }
        }
      }
    );
  }

  // Só a primeira resposta de cada carta conta na memorização; a errada volta no fim da rodada.
  function answer(ok, player) {
    var card = c.queue.shift();
    Speech.stop();
    Habit.tick(60);
    if (!c.seen[card.id]) {
      c.seen[card.id] = true;
      if (ok) c.right += 1;
      var store = Vacation.load();
      Vacation.gradeCard(store, card.id, ok, Vacation.todayIso());
      Vacation.save(store);
    }
    if (c.mode === "duo") {
      if (ok) c.score[player] += 1;
    } else if (!ok) {
      c.queue.push(card);
    }
    c.count += 1;
    c.flipped = false;
    if (!c.queue.length) return finish();
    renderCard();
    if (c.mode === "ear") Speech.speak(c.queue[0].en);
  }

  function finish() {
    Habit.complete();
    if (c.day != null) Vacation.markDone(c.day, "cards");
    var s = c.score;
    var result = c.mode !== "duo" ? c.right + " de " + c.total + " de primeira"
      : s.A === s.B ? "Empate, " + s.A + " a " + s.B
      : "Pessoa " + (s.A > s.B ? "A" : "B") + " venceu por " + Math.max(s.A, s.B) + " a " + Math.min(s.A, s.B);
    UI.mount(
      '<div class="stage"><div class="stage-body stack" style="padding-top:3rem"><h1 class="score">' + result + "</h1>" +
      "<p>As palavras voltam para revisão nos próximos dias. As que você errou voltam amanhã.</p>" + Habit.panelHtml() + "</div>" +
      '<div class="dock btn-pair">' + UI.btn("again", "Treinar de outro jeito") + UI.btn("exit", "Concluir", "btn-primary") + "</div></div>",
      { title: "Resultado", immersive: true, handlers: { exit: exit, again: chooseMode } }
    );
  }

  Screens.cards = function (view) {
    if (view !== "play") return library();
    if (!c) return Router.replace("#/cards");
    chooseMode();
  };
  Screens.cards.play = play;
})();
