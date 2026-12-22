// Publica o app: confere os dados, sobe a versão, faz o commit dela e envia para o GitHub.
//   node tools/publish.js patch   correção                                       1.2.3 -> 1.2.4
//   node tools/publish.js minor   aula, exercício ou recurso novo                1.2.3 -> 1.3.0
//   node tools/publish.js major   reformulação, ou progresso salvo incompatível  1.2.3 -> 2.0.0
// Um commit não consegue conter o próprio hash. Por isso o hash gravado é o do último commit com
// mudanças, e a versão vai num commit separado logo depois.
// Texto extra depois do nível entra no fim da mensagem do commit.
var fs = require("fs"), path = require("path"), run = require("child_process").execFileSync;
var root = path.join(__dirname, ".."), FILE = "js/version.js";
var LEVELS = ["major", "minor", "patch"];
var level = LEVELS.indexOf(process.argv[2]), extra = process.argv.slice(3).join(" ");

function git() {
  return run("git", Array.prototype.slice.call(arguments), { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}
function stop(msg) { console.error(msg); process.exit(1); }

function bump() {
  var found = fs.readFileSync(path.join(root, FILE), "utf8").match(/"number":"(\d+)\.(\d+)\.(\d+)"/);
  if (!found) stop("Não achei a versão atual em " + FILE + ".");
  var number = found.slice(1).map(Number).map(function (n, i) { return i < level ? n : i === level ? n + 1 : 0; }).join(".");
  var info = { number: number, commit: git("log", "-1", "--format=%h"), date: git("log", "-1", "--format=%cs") };
  fs.writeFileSync(path.join(root, FILE), "// Gerado por tools/publish.js. Não edite à mão.\nwindow.APP_VERSION = " + JSON.stringify(info) + ";\n");
  return "Versão " + info.number + " (" + info.commit + ")";
}

if (level === -1) stop("Diga o tipo da mudança: node tools/publish.js patch | minor | major");
if (git("branch", "--show-current") !== "main") stop("Troque para a branch main antes de publicar.");
if (git("status", "--porcelain")) stop("Há mudanças sem commit. Faça o commit delas antes de publicar.");
run(process.execPath, [path.join(root, "tests/validate.js")], { stdio: "inherit" });
// Se o último commit já é só o da versão (um envio que falhou, por exemplo), apenas envia.
if (git("show", "--name-only", "--format=", "HEAD") !== FILE) {
  var label = bump();
  git("add", FILE);
  git.apply(null, ["commit", "-m", label].concat(extra ? ["-m", extra] : []));
  console.log(label);
}
git("push", "origin", "main");
console.log("Enviado. O site atualiza em cerca de 1 minuto.");
