// Confere os dados e a lógica sem navegador. Rodar com: node tests/validate.js
var fs = require("fs"), path = require("path"), vm = require("vm");
var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var errors = [];
function check(ok, msg) { if (!ok) errors.push(msg); }

var saved = {};
var ctx = {
  console: console,
  localStorage: {
    getItem: function (k) { return k in saved ? saved[k] : null; },
    setItem: function (k, v) { saved[k] = String(v); },
    removeItem: function (k) { delete saved[k]; },
    key: function (i) { return Object.keys(saved)[i]; },
    get length() { return Object.keys(saved).length; }
  }
};
ctx.window = ctx;
vm.createContext(ctx);
var scripts = (html.match(/<script src="[^"]+"/g) || []).map(function (s) { return s.slice(13, -1); });
scripts.forEach(function (s) { check(fs.existsSync(path.join(root, s)), "index.html aponta para arquivo inexistente: " + s); });
function run(file) { vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file }); }
scripts.filter(function (s) { return s.indexOf("data/") === 0; }).forEach(run);
["js/core/quiz-engine.js", "js/core/folder-watcher.js", "js/core/vacation.js", "js/core/progress-store.js", "js/core/lessons.js", "js/core/mistakes.js", "js/core/habit.js", "js/core/backup.js"].filter(function (f) {
  return fs.existsSync(path.join(root, f));
}).forEach(run);

fs.readdirSync(path.join(root, "data/lessons")).forEach(function (f) {
  check(scripts.indexOf("data/lessons/" + f) !== -1, "Aula fora do index.html: " + f);
});

var E = ctx.QuizEngine, ids = {}, count = 0;
function checkQuestion(q, where) {
  var at = where + " / " + q.id;
  count += 1;
  check(q.id && !ids[q.id], "id repetido ou vazio: " + at);
  ids[q.id] = true;
  check(q.prompt && q.explanation, "sem enunciado ou explicação: " + at);
  check(ctx.QUIZ_TOPIC_LABELS[q.topic], "tópico sem rótulo (" + q.topic + "): " + at);
  check(ctx.QUIZ_RESOURCES[ctx.QUIZ_TOPIC_RESOURCE_MAP[q.topic]] || /^vacation-/.test(q.topic), "tópico sem reforço (" + q.topic + "): " + at);
  var good = q.type === "match" ? q.pairs.map(function (p) { return p.right; })
    : q.type === "multi" ? q.blanks.map(function (b) { return b.accept[0]; })
    : q.type === "fill" ? (q.accept ? q.accept[0] : q.answer) : q.answer;
  check(E.checkAnswer(q, good).correct, "a resposta certa não é aceita: " + at);
  if (q.options) {
    check(q.options.indexOf(q.answer) !== -1, "resposta fora das opções: " + at);
    check(new Set(q.options).size === q.options.length, "opção repetida: " + at);
  }
}
ctx.QUIZ_AULAS.forEach(function (a) {
  check(ctx.FolderWatcher.lessonNumber(a.folder) === Number(a.id.replace("aula", "")), "pasta não bate com a aula: " + a.id);
  a.questions.forEach(function (q) { checkQuestion(q, a.id); });
  a.passages.forEach(function (p) { p.questions.forEach(function (q) { checkQuestion(q, a.id); }); });
});

if (ctx.Vacation) {
  var V = ctx.Vacation, none = function () { return { attempts: 0, correct: 0 }; };
  for (var d = 0; d < V.TOTAL_DAYS; d++) {
    check(V.newCards(d).length === 5, "dia " + d + " sem 5 cartas");
    check(V.passageOfDay(d, ctx.QUIZ_AULAS).passage.questions.length, "dia " + d + " sem texto");
    check(V.buildWarmup(d, ctx.QUIZ_AULAS, none, 6).length === 6, "dia " + d + " sem aquecimento");
    var duo = V.duoOfDay(d);
    check(duo.type === "taboo" || ctx.QUIZ_FERIAS.duo[duo.type][duo.set], "dia " + d + " sem atividade em dupla");
  }
  // Cada carta em cada formato: a resposta certa precisa ser aceita, e as opções não podem repetir.
  function checkItem(q, where) {
    if (q.type === "mc") {
      check(q.options.indexOf(q.answer) !== -1 && new Set(q.options).size === q.options.length, "opções inválidas: " + where);
      check(E.checkAnswer(q, q.answer).correct, "resposta recusada: " + where);
    } else if (q.type === "fill") {
      check(E.checkAnswer(q, q.accept[0]).correct, "resposta recusada: " + where);
    } else if (q.type === "match") {
      check(new Set(q.pairs.map(function (p) { return p.right; })).size === q.pairs.length, "pares repetidos: " + where);
      check(E.checkAnswer(q, q.pairs.map(function (p) { return p.right; })).correct, "pares recusados: " + where);
    }
  }
  V.CARDS.forEach(function (c) {
    V.SINGLE_FORMATS.forEach(function (fmt) {
      var q = V.cardQuestion(c, fmt).question;
      checkItem(q, c.id + " " + fmt);
      if (fmt === "scramble") check(q.prompt.split("\n")[1].replace(/ {3}\/ {3}/g, "  ").replace(/ (?! )/g, "") !== c.en.toLowerCase(), "letras não embaralhadas: " + c.id);
    });
  });
  for (var rep = 0; rep < 21; rep++) {
    V.buildCardQuiz(V.CARDS.slice(rep * 10, rep * 10 + 10)).forEach(function (i) { checkItem(i.question, "rodada de cartões " + rep); });
  }
  // Textos do treino: trecho de prova presente no texto e lacuna possível em todos.
  ctx.QUIZ_FERIAS.readings.concat(ctx.QUIZ_FERIAS.listenings).forEach(function (p) {
    check((p.tf || []).length >= 3, "texto sem verdadeiro ou falso: " + p.id);
    (p.tf || []).forEach(function (t) { check((t[0] === "T" || t[0] === "F") && p.text.indexOf(t[2]) !== -1, "trecho fora do texto: " + p.id + " " + t[2]); });
    check(V.clozeCandidates(p.text).length >= 3, "texto sem lacuna possível: " + p.id);
  });
  for (var day = 0; day < V.TOTAL_DAYS; day++) {
    V.passageOfDay(day, ctx.QUIZ_AULAS).passage.questions.forEach(function (q) { checkItem(q, "texto do dia " + day); });
    V.DUO_ORDER.forEach(function (type) {
      var c = V.duoContent(type, Math.floor(day / 6), day);
      check(type !== "dictation" || (c.a.length === 3 && c.b.length === 3 && c.a.every(Boolean) && c.b.every(Boolean) && new Set(c.a.concat(c.b)).size === 6), "ditado incompleto no dia " + day);
      check(type !== "interview" || (c.a.length === 4 && c.b.length === 4), "entrevista incompleta no dia " + day);
      check(type !== "dialogue" || !!c.extra, "diálogo sem desafio no dia " + day);
    });
  }
  var seenStore = { cards: {} };
  V.CARDS.slice(0, 8).forEach(function (c) { seenStore.cards[c.id] = { level: 1, due: "2027-01-01" }; });
  var warm = V.buildWarmup(20, ctx.QUIZ_AULAS, none, 6, seenStore);
  check(warm.length === 6 && warm.filter(function (i) { return i.aulaId === V.ID; }).length === 2, "aquecimento sem as 2 de vocabulário");
  var early = V.buildWarmup(5, ctx.QUIZ_AULAS, none, 6, { cards: {} });
  check(early.filter(function (i) { return i.aulaId === V.ID; }).length === 2, "aquecimento sem vocabulário dos dias anteriores");
  check(V.buildWarmup(0, ctx.QUIZ_AULAS, none, 6, { cards: {} }).length === 6, "primeiro aquecimento incompleto");
}

run("js/version.js");
check(/^[0-9a-f]{7,40}$/.test(ctx.APP_VERSION.commit) && /^\d+\.\d+\.\d+$/.test(ctx.APP_VERSION.number) && /^\d{4}-\d{2}-\d{2}$/.test(ctx.APP_VERSION.date), "js/version.js inválido");

// Rodada: quem nunca apareceu entra antes.
var a14 = ctx.Lessons.byId("aula14");
var fresh = a14.questions.slice(-20).map(function (q) { return q.id; });
var queue = E.buildPlayQueue(a14, function (id) { return fresh.indexOf(id) === -1 ? 20000 : 0; });
check(queue.filter(function (i) { return !i.passage; }).every(function (i) { return fresh.indexOf(i.question.id) !== -1; }), "rodada repetiu questão com outras ainda não vistas");

// Ajuda de montar a frase: sempre dá para chegar na resposta com as palavras oferecidas.
var sentences = [];
ctx.QUIZ_AULAS.forEach(function (a) { sentences = sentences.concat(a.questions.filter(function (q) { return E.sentenceTiles(q); })); });
V.CARDS.forEach(function (c) { var q = V.cardQuestion(c, "dictation").question; if (E.sentenceTiles(q)) sentences.push(q); });
check(sentences.length > 100, "poucas frases com ajuda: " + sentences.length);
sentences.forEach(function (q) {
  var bank = E.sentenceTiles(q);
  var words = q.accept[0].split(/\s+/).map(function (w) { return w.replace(/[.,!?;:]+$/, ""); });
  words.forEach(function (w) {
    var i = bank.findIndex(function (b) { return b.toLowerCase() === w.toLowerCase(); });
    check(i !== -1, "falta a palavra " + w + " em " + q.id);
    bank.splice(i, 1);
  });
  check(E.checkTiles(q, words).correct, "frase montada recusada: " + q.id);
});

// Erro de digitação ganha aviso; erro de gramática não.
function typo(right, given, topic) { return E.isTypo({ type: "fill", topic: topic || "x", accept: [right] }, given); }
check(typo("because", "becuase") && typo("i am sleeping now", "I am sleping now."), "tropeço de digitação sem aviso");
check(!typo("lives", "live") && !typo("played", "play") && !typo("quiet", "quite") && !typo("was", "wos") && !typo("stopped", "stoped", "past-simple-spelling"), "erro de gramática tratado como digitação");

// Caderno de erros: volta amanhã com a mesma, depois com outra do tema, e sai.
var clock = "2027-03-01";
V.todayIso = function () { return clock; };
var M = ctx.Mistakes, missed = { question: a14.questions[0], aulaId: "aula14" };
M.record(missed, false);
check(M.total() === 1 && M.due() === 0, "erro novo não deveria voltar no mesmo dia");
clock = "2027-03-02";
var first = M.build(10);
check(first.length === 1 && first[0].question.id === missed.question.id, "primeira volta não trouxe a mesma questão");
M.record(first[0], true);
check(M.due() === 0 && M.total() === 1, "acerto não adiou a questão");
clock = "2027-03-06";
var second = M.build(10);
check(second.length === 1 && second[0].question.id !== missed.question.id && second[0].question.topic === missed.question.topic, "segunda volta não trouxe outra do tema");
M.record(second[0], false);
check(M.total() === 1, "errar a substituta duplicou o caderno");
clock = "2027-03-07"; M.record(M.build(10)[0], true);
clock = "2027-03-11"; M.record(M.build(10)[0], true);
check(M.total() === 0, "questão dominada não saiu do caderno");
M.record(V.cardQuestion(V.CARDS[0], "cloze"), false);
clock = "2027-03-12";
check(M.build(10)[0].question.accept[0] === V.CARDS[0].en, "erro de cartão se perdeu");

// Sequência: 2027-03-01 é segunda.
function streak(list, today) {
  var days = {};
  list.forEach(function (d) { days["2027-03-" + d] = { done: true }; });
  return ctx.Habit.streak(days, "2027-03-" + today);
}
check(streak([], "10") === 0, "sequência vazia");
check(streak(["08", "09", "10"], "10") === 3 && streak(["08", "09"], "10") === 2, "sequência simples");
check(streak(["08", "10"], "10") === 2, "folga da semana não valeu");
check(streak(["08", "10", "12"], "12") === 2, "duas faltas na mesma semana deveriam quebrar");
check(streak(["06", "09"], "09") === 1, "duas faltas seguidas deveriam quebrar");

// Backup: ida e volta, e arquivo estranho recusado.
var copy = JSON.stringify(ctx.Backup.collect()), beforeRestore = JSON.stringify(saved);
ctx.localStorage.setItem("quizEnglish4Life.seen.v1", "{}");
ctx.localStorage.setItem("outroApp", "1");
ctx.Backup.restore(ctx.Backup.parse(copy));
check(saved.outroApp === "1", "restaurar mexeu em dado de outro app");
delete saved.outroApp;
check(JSON.stringify(saved) === beforeRestore, "backup não voltou igual");
["{}", "x", '{"format":"english4life-backup","version":1,"savedAt":"2027-01-01","data":{"outro":"{}"}}',
  '{"format":"english4life-backup","version":1,"savedAt":"2027-01-01","data":{"quizEnglish4Life.progress.v2":"{\\"a\\":{\\"attempts\\":\\"<b>\\",\\"correct\\":1}}"}}'].forEach(function (bad) {
  var refused = false;
  try { ctx.Backup.parse(bad); } catch (e) { refused = true; }
  check(refused, "backup inválido aceito: " + bad);
});

// Velocidade dos áudios: vale na fala, fica salva e, no meio de um texto, recomeça só a frase atual.
(function () {
  var spoken = [], store = {};
  var synth = { speaking: false, getVoices: function () { return []; }, speak: function (u) { spoken.push(u); synth.speaking = true; }, cancel: function () { synth.speaking = false; } };
  function load() {
    var c = {
      navigator: { vendor: "", userAgent: "" }, speechSynthesis: synth, document: { addEventListener: function () {} },
      SpeechSynthesisUtterance: function (text) { this.text = text; }, setTimeout: setTimeout, clearTimeout: clearTimeout,
      localStorage: { getItem: function (k) { return k in store ? store[k] : null; }, setItem: function (k, v) { store[k] = v; } }
    };
    c.window = c;
    vm.runInContext(fs.readFileSync(path.join(root, "js/core/speech.js"), "utf8"), vm.createContext(c));
    return c.Speech;
  }
  function log() { return spoken.map(function (u) { return u.text + u.rate; }).join("|"); }
  var S = load();
  check(S.RATES.join() === "0.5,0.75,1,1.25,1.5,2" && S.rate() === 1, "velocidades ou padrão errados");
  S.setRate(0.75);
  check(!spoken.length, "mudar a velocidade parado não deveria falar");
  S.speak("One. Two. Three.");
  check(log() === "One.0.75|Two.0.75|Three.0.75", "fala fora da velocidade: " + log());
  var old = spoken;
  old[1].onstart();
  spoken = [];
  S.setRate(1.5);
  check(log() === "Two.1.5|Three.1.5", "não recomeçou da frase atual: " + log());
  old[2].onend(); // aviso atrasado da fala cancelada
  var latest;
  spoken = [];
  S.setRate(2);
  check(log() === "Two.2|Three.2", "aviso de fala cancelada parou o áudio: " + log());
  latest = spoken;
  latest[1].onend();
  spoken = [];
  S.setRate(0.5);
  check(!spoken.length, "falou de novo depois de terminar");
  S.setRate(3);
  check(load().rate() === 0.5, "velocidade não ficou salva, ou aceitou valor inválido");
  store["quizEnglish4Life.speed.v1"] = "{";
  check(load().rate() === 1, "velocidade estragada deveria voltar a 1x");
})();

[["lesson_01_2026-08-17", 1], ["aula_15_01_02_27", 15], ["lessons", null], ["lesson_x", null]].forEach(function (t) {
  check(ctx.FolderWatcher.lessonNumber(t[0]) === t[1], "lessonNumber errado para " + t[0]);
});
var scan = ctx.FolderWatcher.scanFileList([
  { webkitRelativePath: "Curso/lessons/lesson_01_2026-08-17/a.pdf" },
  { webkitRelativePath: "Curso/lessons/lesson_15_2027-02-01/b.pdf" },
  { webkitRelativePath: "Curso/aula_16_08_02_27/c.pdf" },
  { webkitRelativePath: "Curso/plans/x.md" }
], ["lesson_01_2026-08-17"]).map(function (x) { return x.name + ":" + x.status; }).join();
check(scan === "lesson_01_2026-08-17:known,lesson_15_2027-02-01:pending,aula_16_08_02_27:pending", "varredura errada: " + scan);

if (errors.length) { console.error(errors.join("\n") + "\n" + errors.length + " erro(s)"); process.exit(1); }
console.log("OK: " + ctx.QUIZ_AULAS.length + " aulas, " + count + " questões, " + scripts.length + " scripts.");
