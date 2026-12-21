// Aulas: lista com busca (#/lessons) e página de uma aula (#/lessons/aula14), com praticar no topo e
// a teoria em seções.
(function () {
  var esc = UI.esc;

  function plain(text) {
    return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function haystack(aula) {
    return plain([aula.label, aula.theory.title, aula.theory.explanation].concat(Lessons.topics(aula).map(Lessons.topicLabel)).join(" "));
  }

  function listHtml(query) {
    var words = plain(query).split(/\s+/).filter(Boolean);
    var found = Lessons.newestFirst().filter(function (aula) {
      var text = haystack(aula);
      return words.every(function (w) { return text.indexOf(w) !== -1; });
    });
    var status = '<p class="' + (words.length ? "soft small" : "sr-only") + '" role="status">' + UI.plural(found.length, "aula", "aulas") + "</p>";
    if (!found.length) return status + '<p style="margin-top:1rem">Nenhuma aula fala de “' + esc(query) + "”. Tente outro termo, como “was” ou “pronome”.</p>";
    return status + '<ul class="rows">' + found.map(function (aula) {
      var pct = Lessons.score(aula);
      return '<li><a class="row" href="#/lessons/' + aula.id + '"><span class="row-num" aria-hidden="true">' + Lessons.number(aula) + "</span>" +
        '<span class="row-main"><span class="sr-only">' + esc(aula.label) + ': </span><span class="row-title">' + UI.title(aula.theory.title) + "</span>" +
        '<span class="soft">' + esc(aula.dateLabel) + (pct === null ? ", ainda não praticada" : ", acerto de " + pct + "%") + "</span></span>" + UI.icon("next", 20) + "</a></li>";
    }).join("") + "</ul>";
  }

  function list() {
    UI.mount(
      '<h1 class="page-title">Aulas</h1>' +
      '<div class="search">' + UI.icon("search", 20) + '<label class="sr-only" for="search">Buscar tema</label>' +
      '<input id="search" class="field" type="search" autocomplete="off" placeholder="Buscar tema, como used to"></div><div data-list>' + listHtml("") + "</div>",
      { title: "Aulas" }
    );
    UI.el("search").addEventListener("input", function (evt) {
      UI.el("view").querySelector("[data-list]").innerHTML = listHtml(evt.target.value);
    });
  }

  // ---------- Uma aula ----------

  // A explicação vem como um texto corrido. Quebra em parágrafos curtos: um novo a cada termo em
  // MAIÚSCULAS no começo da frase (PAST CONTINUOUS = ...) ou quando o parágrafo já está longo.
  function paragraphs(text) {
    var out = [];
    text.replace(/([.!?]["”)]*)\s+(?=["“(]?[A-ZÀ-Ú])/g, "$1\u0001").split("\u0001").forEach(function (s) {
      var last = out[out.length - 1];
      if (last && last.length < 200 && !/^[A-ZÀ-Ú]{3,}/.test(s)) out[out.length - 1] = last + " " + s;
      else out.push(s);
    });
    return out;
  }

  function tableHtml(tb) {
    return '<div class="table-wrap" tabindex="0" role="region" aria-label="' + esc(tb.title || "Colinha") + '"><table><thead><tr><td></td>' +
      tb.headers.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      tb.rows.map(function (r) {
        return '<tr><th scope="row">' + esc(r.label) + "</th>" + r.cells.map(function (c) {
          return "<td>" + (c === true ? "Sim" : c === false ? '<span class="soft">Não</span>' : esc(c)) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>" + (tb.note ? '<p class="soft small" style="margin-top:.5rem">' + esc(tb.note) + "</p>" : "");
  }

  function detail(aula) {
    var t = aula.theory;
    var bank = aula.questions.length;
    var round = Math.min(bank, QuizEngine.ROUND.standalone);
    var practised = Lessons.practised(aula);

    UI.mount(
      '<a class="back" href="#/lessons">' + UI.icon("back", 20) + "Aulas</a>" +
      '<p class="soft">' + esc(aula.label) + ", " + esc(aula.dateLabel) + "</p>" +
      '<h1 style="margin:.25rem 0 1.25rem">' + UI.title(t.title) + "</h1>" +
      '<div class="stack">' + Rounds.resumeHtml(aula.id) + UI.btn("practice", "Praticar", "btn-primary btn-wide") +
      '<p class="soft small">' + round + " questões sorteadas de " + bank + (aula.passages.length ? ", mais 1 texto" : "") + ". Cada rodada é diferente.</p></div>" +
      '<section class="section"><h2>Teoria</h2>' +
      UI.fold("Explicação", '<div class="stack">' + paragraphs(t.explanation).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>", true) +
      (t.table ? UI.fold(esc(t.table.title || "Colinha"), tableHtml(t.table)) : "") +
      UI.fold("Exemplos", '<ul class="examples">' + t.examples.map(function (ex) {
        return "<li>" + UI.en(ex.en) + '<span class="soft">' + esc(ex.pt) + "</span></li>";
      }).join("") + "</ul>") +
      UI.fold("Dicas", '<ul class="stack">' + t.tips.map(function (tip) { return '<li class="tip">' + esc(tip) + "</li>"; }).join("") + "</ul>") + "</section>" +
      (practised.length ? '<section class="section"><h2>Seu desempenho</h2>' + Screens.progress.topicsHtml(practised) + "</section>" : ""),
      { title: aula.label, handlers: { practice: function () { Rounds.start({ kind: "lesson", aulaId: aula.id }); } } }
    );
  }

  Screens.lessons = function (id) {
    var aula = id && Lessons.byId(id);
    if (aula) detail(aula);
    else list();
  };
})();
