// Rodadas de perguntas: de onde vêm, para onde voltam e a rodada em andamento, que fica salva neste
// navegador para continuar depois. A origem ("source") é um objeto simples, que cabe no localStorage:
//   { kind: "lesson", aulaId }  { kind: "warmup", day }  { kind: "text", day }
//   { kind: "cards", ids, day? }  { kind: "review" }  { kind: "mistakes" }
(function () {
  var STORAGE_KEY = "quizEnglish4Life.session.v1";
  var MAX_AGE = 7 * 86400000;

  function build(source) {
    var seen = ProgressStore.seenLookup();
    if (source.kind === "lesson") return QuizEngine.buildPlayQueue(Lessons.byId(source.aulaId), seen);
    if (source.kind === "warmup") return Vacation.buildWarmup(source.day, Lessons.all, ProgressStore.getTopicStats, 6, null, seen);
    if (source.kind === "review") return Vacation.buildReview(Lessons.all, ProgressStore.getTopicStats, 10, seen);
    if (source.kind === "mistakes") return Mistakes.build(10);
    if (source.kind === "cards") return Vacation.buildCardQuiz(source.ids.map(Vacation.cardById).filter(Boolean));
    var t = Vacation.passageOfDay(source.day, Lessons.all);
    return t.passage.questions.map(function (q) {
      return { question: q, passage: t.passage, aulaId: t.aula ? t.aula.id : Vacation.ID };
    });
  }

  function title(source) {
    if (source.kind === "lesson") return Lessons.byId(source.aulaId).label;
    if (source.kind === "text") return Vacation.passageOfDay(source.day, Lessons.all).listening ? "Escuta" : "Leitura";
    return { warmup: "Aquecimento", review: "Revisão do que você mais erra", mistakes: "Caderno de erros", cards: "Cartões" }[source.kind];
  }

  function home(source) {
    if (source.kind === "lesson") return "#/lessons/" + source.aulaId;
    if (source.kind === "cards" && source.day == null) return "#/cards";
    return source.day == null ? "#/today" : "#/today/" + source.day;
  }

  function save(session) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(session)); } catch (e) {}
  }

  function clear() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  // Rodada salva, ou null. Ignora a que ficou velha ou aponta para uma aula que não existe mais.
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    var ok = s && s.source && Array.isArray(s.queue) && s.index < s.queue.length &&
      Date.now() - s.startedAt < MAX_AGE && (s.source.kind !== "lesson" || Lessons.byId(s.source.aulaId));
    return ok ? s : null;
  }

  function start(source) {
    var queue = build(source);
    if (!queue.length) return Router.go(home(source));
    save({ source: source, queue: queue, index: 0, results: [], startedAt: Date.now() });
    Router.go("#/quiz");
  }

  function finish(session) {
    clear();
    Habit.complete();
    var s = session.source;
    var block = { warmup: "warmup", text: "text", cards: "cards" }[s.kind];
    if (block && s.day != null) Vacation.markDone(s.day, block);
  }

  // Aviso "Continuar", para as telas que quiserem mostrar. Com aulaId, só vale para aquela aula.
  function resumeHtml(aulaId) {
    var s = load();
    if (!s || (aulaId && s.source.aulaId !== aulaId)) return "";
    return '<div class="panel stack"><p><strong>Rodada pela metade</strong><br><span class="soft">' + UI.esc(title(s.source)) +
      ", questão " + (s.index + 1) + " de " + s.queue.length + "</span></p>" +
      '<a class="btn btn-wide" href="#/quiz">Continuar</a></div>';
  }

  window.Rounds = { title: title, home: home, save: save, load: load, start: start, finish: finish, resumeHtml: resumeHtml };
})();
