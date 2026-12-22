// Consultas sobre as aulas carregadas (window.QUIZ_AULAS) e o desempenho em cada uma.
(function () {
  var all = (window.QUIZ_AULAS || []).slice();

  function number(aula) {
    return Number(aula.id.replace(/\D/g, ""));
  }

  function byId(id) {
    return all.filter(function (a) { return a.id === id; })[0];
  }

  function newestFirst() {
    return all.slice().sort(function (a, b) { return number(b) - number(a); });
  }

  function topics(aula) {
    var list = aula.questions.slice();
    (aula.passages || []).forEach(function (p) { list = list.concat(p.questions); });
    return list.map(function (q) { return q.topic; }).filter(function (t, i, arr) { return arr.indexOf(t) === i; });
  }

  function topicLabel(topic) {
    return window.QUIZ_TOPIC_LABELS[topic] || topic;
  }

  // Tópicos já praticados da aula: [{ aula, topic, attempts, correct, pct }].
  function practised(aula) {
    return topics(aula).map(function (topic) {
      var s = ProgressStore.getTopicStats(aula.id, topic);
      return { aula: aula, topic: topic, attempts: s.attempts, correct: s.correct, pct: s.attempts ? Math.round((s.correct / s.attempts) * 100) : 0 };
    }).filter(function (t) { return t.attempts; });
  }

  // Acerto geral da aula em %, ou null se ainda não foi praticada.
  function score(aula) {
    var attempts = 0;
    var correct = 0;
    practised(aula).forEach(function (t) { attempts += t.attempts; correct += t.correct; });
    return attempts ? Math.round((correct / attempts) * 100) : null;
  }

  // Temas com pelo menos 3 respostas e menos de 80% de acerto, do pior para o melhor.
  function weakTopics(limit) {
    return all.reduce(function (acc, a) { return acc.concat(practised(a)); }, [])
      .filter(function (t) { return t.attempts >= 3 && t.pct < 80; })
      .sort(function (a, b) { return a.pct - b.pct; })
      .slice(0, limit);
  }

  // Outra questão do mesmo tema na mesma aula, de preferência ainda não vista, ou null.
  function sibling(aulaId, topic, excludeIds) {
    var aula = byId(aulaId);
    if (!aula) return null;
    var seen = ProgressStore.seenLookup();
    return QuizEngine.freshFirst(aula.questions.filter(function (q) {
      return q.topic === topic && excludeIds.indexOf(q.id) === -1;
    }), function (q) { return seen(q.id); })[0] || null;
  }

  // { topic: [aulaId, ...] }, usado na migração do histórico antigo.
  function topicOwners() {
    var map = {};
    all.forEach(function (aula) {
      topics(aula).forEach(function (t) { (map[t] = map[t] || []).push(aula.id); });
    });
    return map;
  }

  window.Lessons = {
    all: all, number: number, byId: byId, newestFirst: newestFirst, topics: topics, topicLabel: topicLabel,
    practised: practised, score: score, weakTopics: weakTopics, sibling: sibling, topicOwners: topicOwners
  };
})();
