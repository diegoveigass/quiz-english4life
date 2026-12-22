// Tela Hoje (#/today). Nas férias, o treino do dia (#/today/5 abre outro dia). Fora delas, a aula mais
// recente, a revisão do que mais erra e os cartões que venceram.
(function () {
  var esc = UI.esc;

  function row(icon, title, desc, side, attrs, done) {
    return '<li><button type="button" class="row" ' + attrs + ">" + UI.icon(icon) +
      '<span class="row-main"><span class="row-title">' + title + '</span><span class="soft">' + desc + "</span></span>" +
      (done ? '<span class="done">' + UI.icon("check") + '<span class="sr-only">Feito</span></span>' : '<span class="soft">' + side + "</span>") + "</button></li>";
  }

  function dueNow(exclude) {
    return Vacation.dueCards(Vacation.load(), Vacation.todayIso(), exclude || []);
  }

  function mistakesRow() {
    var due = Mistakes.due();
    return due ? row("review", "Caderno de erros", UI.plural(Math.min(due, 10), "questão que você errou", "questões que você errou"), "5 min", 'data-act="mistakes"') : "";
  }

  // ---------- Férias ----------

  function blocksOf(day) {
    var fresh = Vacation.newCards(day);
    var due = dueNow(fresh.map(function (c) { return c.id; })).slice(0, Vacation.MAX_REVIEW);
    var text = Vacation.passageOfDay(day, Lessons.all);
    var duo = Vacation.duoOfDay(day);
    return [
      { id: "warmup", icon: "warmup", name: "Aquecimento", time: "5 min", desc: "6 questões das aulas e dos cartões, puxando o que você mais erra",
        start: function () { Rounds.start({ kind: "warmup", day: day }); } },
      { id: "cards", icon: "cards", name: "Cartões", time: "3 min",
        desc: esc(Vacation.deckOfDay(day).title) + ": 5 palavras novas" + (due.length ? " e " + due.length + " para revisar" : ""),
        start: function () { Screens.cards.play(due.concat(fresh), day); } },
      { id: "text", icon: text.listening ? "sound" : "lessons", name: text.listening ? "Escuta" : "Leitura", time: "5 min",
        desc: UI.en(text.passage.title) + (text.aula ? ", revisão da " + esc(text.aula.label) : ""),
        start: function () { Rounds.start({ kind: "text", day: day }); } },
      { id: "duo", optional: true, icon: "pair", name: "Em dupla: " + Vacation.DUO_LABELS[duo.type].name.toLowerCase(), time: "Opcional", desc: Vacation.DUO_LABELS[duo.type].hint,
        start: function () { Screens.duo.play(duo.type, duo.set, day); } }
    ];
  }

  function calendarHtml(day, days) {
    var html = "";
    for (var i = 0; i < Vacation.TOTAL_DAYS; i++) {
      var iso = Vacation.dateOfDay(i);
      html += '<a href="#/today/' + i + '"' + (i === day ? ' aria-current="date"' : "") + (days[iso] ? ' class="is-done' + (days[iso].duo ? " has-duo" : "") + '"' : "") +
        ' aria-label="' + Vacation.formatDate(iso) + (days[iso] ? ", feito" + (days[iso].duo ? ", com atividade em dupla" : "") : "") + '">' + Number(iso.slice(8)) + "</a>";
    }
    return '<div class="days">' + html + '</div><p class="soft small" style="margin-top:.75rem">O ponto marca os dias com atividade em dupla.</p>';
  }

  function vacation(day) {
    var store = Vacation.load();
    var iso = Vacation.dateOfDay(day);
    var done = store.days[iso] || {};
    var theme = Vacation.themeOfDay(day);
    var blocks = blocksOf(day);
    // A atividade em dupla depende de outra pessoa: não conta para completar o dia, só fica registrada.
    var next = blocks.filter(function (b) { return !b.optional && !done[b.id]; })[0];
    var total = Object.keys(store.days).length;
    var duos = Object.keys(store.days).filter(function (d) { return store.days[d].duo; }).length;

    UI.mount(
      '<p class="soft">' + (day === Vacation.todayIndex() ? "Hoje, " : "") + Vacation.formatDate(iso) + "</p>" +
      '<h1 style="margin:.25rem 0 .75rem">' + UI.title(theme.title) + "</h1>" +
      '<p class="tip">' + esc(theme.tip) + "</p>" +
      Habit.panelHtml() +
      '<div class="stack" style="margin-top:1.25rem">' + Rounds.resumeHtml() +
      (next
        ? UI.btn("next", "Começar " + next.name.toLowerCase(), "btn-primary btn-wide")
        : '<p class="panel done"><strong>Treino do dia completo.</strong></p>') + "</div>" +
      '<ul class="rows section" style="margin-top:1.25rem">' + blocks.map(function (b, i) {
        return row(b.icon, b.name, b.desc, b.time, 'data-act="block" data-i="' + i + '"', done[b.id]);
      }).join("") + mistakesRow() + "</ul>" +
      '<p class="soft small">Um bloco só já conta como dia feito.</p>' +
      '<section class="section">' + UI.fold("Dia " + (day + 1) + " de " + Vacation.TOTAL_DAYS + ", " + UI.plural(total, "feito", "feitos") + ", " + duos + " em dupla", calendarHtml(day, store.days)) + "</section>",
      {
        title: "Hoje",
        handlers: {
          next: function () { next.start(); },
          mistakes: function () { Rounds.start({ kind: "mistakes" }); },
          block: function (btn) { blocks[Number(btn.getAttribute("data-i"))].start(); }
        }
      }
    );
  }

  // ---------- Dia comum ----------

  function regular() {
    var aula = Lessons.newestFirst()[0];
    var due = dueNow().slice(0, Vacation.MAX_REVIEW);
    var weak = Lessons.weakTopics(3);
    UI.mount(
      '<p class="soft">' + esc(aula.label) + ", a mais recente</p>" +
      '<h1 style="margin:.25rem 0 1.25rem">' + UI.title(aula.theory.title) + "</h1>" + Habit.panelHtml() +
      '<div class="stack">' + Rounds.resumeHtml() + UI.btn("lesson", "Praticar " + esc(aula.label.toLowerCase()), "btn-primary btn-wide") +
      '<a class="btn btn-wide" href="#/lessons/' + aula.id + '">Ver a teoria</a></div>' +
      '<section class="section"><h2>Revisar</h2><ul class="rows">' + mistakesRow() +
      row("warmup", "O que você mais erra", weak.length ? weak.map(function (t) { return esc(Lessons.topicLabel(t.topic)); }).join("; ") : "10 questões misturadas de todas as aulas", "5 min", 'data-act="review"') +
      (due.length ? row("cards", "Cartões", UI.plural(due.length, "palavra para revisar", "palavras para revisar"), "3 min", 'data-act="cards"') : "") +
      "</ul></section>",
      {
        title: "Hoje",
        handlers: {
          lesson: function () { Rounds.start({ kind: "lesson", aulaId: aula.id }); },
          mistakes: function () { Rounds.start({ kind: "mistakes" }); },
          review: function () { Rounds.start({ kind: "review" }); },
          cards: function () { Screens.cards.play(due); }
        }
      }
    );
  }

  Screens.today = function (dayParam) {
    var day = parseInt(dayParam, 10);
    if (day >= 0 && day < Vacation.TOTAL_DAYS) return vacation(day);
    if (Vacation.isActivePeriod()) return vacation(Vacation.todayIndex());
    regular();
  };

  // No celular a página fica aberta de um dia para o outro: ao voltar, mostra o dia certo.
  var openedOn = Vacation.todayIso();
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || Vacation.todayIso() === openedOn) return;
    openedOn = Vacation.todayIso();
    var parts = Router.parse();
    if (!parts.length || (parts[0] === "today" && !parts[1])) Router.render();
  });
})();
