// Progresso (#/progress): o que reforçar primeiro e o acerto por aula e por tema.
(function () {
  var esc = UI.esc;

  function topicsHtml(topics) {
    return '<ul>' + topics.map(function (t) {
      return '<li class="meter-row"><div><span>' + esc(Lessons.topicLabel(t.topic)) + "</span><span>" + t.correct + " de " + t.attempts + " (" + t.pct + "%)</span></div>" + UI.meter(t.pct) + "</li>";
    }).join("") + "</ul>";
  }

  function mistakesHtml() {
    var total = Mistakes.total();
    var due = Mistakes.due();
    return '<section class="section"><h2>Caderno de erros</h2><p>' + (total
      ? UI.plural(total, "questão guardada", "questões guardadas") + ", " + (due ? due + " para refazer hoje." : "nenhuma para hoje.")
      : "Vazio. As questões que você errar ficam aqui e voltam nos dias seguintes.") + "</p>" +
      (due ? '<p style="margin-top:.75rem">' + UI.btn("mistakes", "Refazer " + UI.plural(Math.min(due, 10), "questão", "questões"), "btn-wide") + "</p>" : "") + "</section>";
  }

  Screens.progress = function () {
    var played = Lessons.newestFirst().filter(function (a) { return Lessons.score(a) !== null; });
    var weak = Lessons.weakTopics(5);
    if (!played.length) {
      UI.mount('<h1 class="page-title">Progresso</h1><p>Faça a primeira rodada e aqui aparece seu acerto por tema.</p>' +
        '<p style="margin-top:1.25rem"><a class="btn btn-primary btn-wide" href="#/lessons">Escolher uma aula</a></p>', { title: "Progresso" });
      return;
    }
    UI.mount(
      '<h1 class="page-title">Progresso</h1>' + Habit.panelHtml() + mistakesHtml() +
      '<section class="section"><h2>Para reforçar</h2>' + (weak.length
        ? '<ul class="rows">' + weak.map(function (t) {
          return '<li><a class="row" href="#/lessons/' + t.aula.id + '"><span class="row-main"><span class="row-title">' + esc(Lessons.topicLabel(t.topic)) + '</span><span class="soft">' +
            esc(t.aula.label) + ", " + t.correct + " de " + t.attempts + " certas</span></span><strong>" + t.pct + "%</strong>" + UI.icon("next", 20) + "</a></li>";
        }).join("") + "</ul>" + '<p style="margin-top:.75rem">' + UI.btn("review", "Praticar o que mais erra", "btn-primary btn-wide") + "</p>"
        : "<p>Nenhum tema abaixo de 80% de acerto. Um tema entra aqui depois de 3 respostas.</p>") + "</section>" +
      '<section class="section"><h2>Por aula</h2>' + played.map(function (a) {
        return UI.fold(esc(a.label) + ", acerto de " + Lessons.score(a) + "%", topicsHtml(Lessons.practised(a)));
      }).join("") + "</section>",
      { title: "Progresso", handlers: { mistakes: function () { Rounds.start({ kind: "mistakes" }); }, review: function () { Rounds.start({ kind: "review" }); } } }
    );
  };
  Screens.progress.topicsHtml = topicsHtml;
})();
