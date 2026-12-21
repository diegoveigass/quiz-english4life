// Confere os dados e a lógica sem navegador. Rodar com: node tests/validate.js
var fs = require("fs"), path = require("path"), vm = require("vm");
var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var errors = [];
function check(ok, msg) { if (!ok) errors.push(msg); }

var ctx = { console: console };
ctx.window = ctx;
vm.createContext(ctx);
var scripts = (html.match(/<script src="[^"]+"/g) || []).map(function (s) { return s.slice(13, -1); });
scripts.forEach(function (s) { check(fs.existsSync(path.join(root, s)), "index.html aponta para arquivo inexistente: " + s); });
function run(file) { vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx, { filename: file }); }
scripts.filter(function (s) { return s.indexOf("data/") === 0; }).forEach(run);
["js/core/quiz-engine.js", "js/core/folder-watcher.js", "js/core/vacation.js"].filter(function (f) {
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
  V.buildCardQuiz(V.CARDS).forEach(function (i) {
    check(i.question.type !== "fill" || E.checkAnswer(i.question, i.question.accept[0]).correct, "carta com resposta inválida");
  });
}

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
