// Caderno de erros: guarda cada questão errada e a traz de volta depois. Na primeira volta vem a mesma
// questão; na segunda, outra do mesmo tema e da mesma aula, para testar a regra e não a memória.
// Questão de aula é guardada só pelo id (se a aula for corrigida, vale a versão nova). As dos cartões e
// textos das férias são sorteadas na hora, então vão inteiras.
(function () {
  var STORAGE_KEY = "quizEnglish4Life.mistakes.v1";
  var INTERVALS = [1, 4]; // dias até voltar; depois de acertar as duas voltas, sai do caderno
  var index = null;

  function load() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  }

  function save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function lessonItem(id) {
    if (!index) {
      index = {};
      Lessons.all.forEach(function (aula) {
        aula.questions.forEach(function (q) { index[q.id] = { question: q, aulaId: aula.id }; });
        (aula.passages || []).forEach(function (p) {
          p.questions.forEach(function (q) { index[q.id] = { question: q, passage: p, aulaId: aula.id }; });
        });
      });
    }
    return Object.prototype.hasOwnProperty.call(index, id) ? index[id] : null;
  }

  function itemOf(id, entry) {
    return lessonItem(id) || entry.item || null;
  }

  function schedule(level, today) {
    return { level: level, due: Vacation.addDays(today, INTERVALS[level]) };
  }

  // item: { question, passage?, aulaId, mistakeId? }. mistakeId diz qual erro uma questão substituta cobre.
  // solid = acertou sozinho; com ajuda ou errado, volta ao começo.
  function record(item, solid) {
    var data = load();
    var today = Vacation.todayIso();
    var id = item.mistakeId || item.question.id;
    var entry = data[id];
    if (solid) {
      if (!entry || entry.due > today) return;
      if (entry.level + 1 >= INTERVALS.length) delete data[id];
      else Object.assign(entry, schedule(entry.level + 1, today));
    } else {
      var next = schedule(0, today);
      if (entry && entry.item) next.item = entry.item;
      else if (!lessonItem(id)) next.item = { question: item.question, passage: item.passage, aulaId: item.aulaId };
      data[id] = next;
    }
    save(data);
  }

  function valid() {
    var data = load();
    return Object.keys(data).filter(function (id) { return data[id] && itemOf(id, data[id]); });
  }

  function dueIds() {
    var data = load();
    var today = Vacation.todayIso();
    return valid().filter(function (id) { return data[id].due <= today; })
      .sort(function (a, b) { return data[a].due < data[b].due ? -1 : data[a].due > data[b].due ? 1 : 0; });
  }

  function build(size) {
    var data = load();
    var ids = dueIds().slice(0, size);
    var used = ids.slice();
    return QuizEngine.shuffle(ids.map(function (id) {
      var item = itemOf(id, data[id]);
      var other = data[id].level > 0 && Lessons.sibling(item.aulaId, item.question.topic, used);
      if (other) used.push(other.id);
      return other ? { question: other, aulaId: item.aulaId, mistakeId: id }
        : { question: item.question, passage: item.passage, aulaId: item.aulaId, mistakeId: id };
    }));
  }

  window.Mistakes = {
    record: record, build: build,
    due: function () { return dueIds().length; },
    total: function () { return valid().length; }
  };
})();
