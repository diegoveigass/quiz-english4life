// Constância: minutos de treino por dia, meta diária e sequência de dias. Um dia entra na sequência ao
// terminar qualquer rodada, treino de cartões ou atividade em dupla. A meta é à parte. Cada semana
// (segunda a domingo) tem uma folga: um dia sem treino não zera a sequência.
(function () {
  var STORAGE_KEY = "quizEnglish4Life.habit.v1";
  var GOALS = [5, 10, 15, 20];
  var DEFAULT_GOAL = 10;
  var last = 0;

  function load() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    if (data && data.days && typeof data.days === "object") return data;
    // Primeira vez: aproveita os dias já feitos no treino das férias.
    data = { goal: DEFAULT_GOAL, days: {} };
    var done = Vacation.load().days;
    Object.keys(done).forEach(function (iso) {
      if (iso <= Vacation.todayIso()) data.days[iso] = { sec: 0, done: true };
    });
    save(data);
    return data;
  }

  function save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function today(data) {
    var iso = Vacation.todayIso();
    return (data.days[iso] = data.days[iso] || { sec: 0, done: false });
  }

  // Relógio do treino: begin() ao abrir a tela e tick() a cada passo. O limite evita contar o tempo em
  // que o celular ficou parado.
  function begin() { last = Date.now(); }
  function tick(maxSeconds) {
    var now = Date.now();
    var spent = last ? Math.min((now - last) / 1000, maxSeconds || 120) : 0;
    last = now;
    var data = load();
    var day = today(data);
    day.sec = Math.round((Number(day.sec) || 0) + spent);
    save(data);
  }

  function complete() {
    var data = load();
    today(data).done = true;
    save(data);
  }

  function goal() {
    var g = Number(load().goal);
    return GOALS.indexOf(g) === -1 ? DEFAULT_GOAL : g;
  }
  function setGoal(minutes) {
    var data = load();
    data.goal = minutes;
    save(data);
  }

  function weekOf(iso) {
    var weekday = (new Date(iso + "T00:00:00Z").getUTCDay() + 6) % 7; // segunda = 0
    return Vacation.addDays(iso, -weekday);
  }

  // Dias treinados em seguida até hoje. Hoje ainda sem treino não quebra nem gasta a folga.
  function streak(days, todayIso) {
    var count = 0;
    var freeWeek = null;
    for (var iso = todayIso; ; iso = Vacation.addDays(iso, -1)) {
      if (days[iso] && days[iso].done) { count += 1; continue; }
      if (iso === todayIso) continue;
      if (freeWeek === weekOf(iso)) return count;
      freeWeek = weekOf(iso);
      // Duas faltas seguidas sempre quebram, mesmo no domingo e na segunda.
      var before = days[Vacation.addDays(iso, -1)];
      if (!before || !before.done) return count;
    }
  }

  function status() {
    var data = load();
    var day = data.days[Vacation.todayIso()] || {};
    return { streak: streak(data.days, Vacation.todayIso()), minutes: Math.floor((Number(day.sec) || 0) / 60), goal: goal(), doneToday: !!day.done };
  }

  function panelHtml() {
    var s = status();
    var reached = s.minutes >= s.goal;
    return '<div class="habit"><p><strong>' + (s.streak ? UI.plural(s.streak, "dia seguido", "dias seguidos") : "Comece sua sequência hoje") + "</strong>" +
      '<span class="' + (reached ? "done" : "soft") + '">' + (reached ? "Meta cumprida, " + s.minutes + " min" : s.minutes + " de " + s.goal + " min hoje") + "</span></p>" +
      UI.meter(Math.min(100, Math.round((s.minutes / s.goal) * 100))) + "</div>";
  }

  window.Habit = {
    GOALS: GOALS, begin: begin, tick: tick, complete: complete, goal: goal, setGoal: setGoal,
    streak: streak, status: status, panelHtml: panelHtml
  };
})();
