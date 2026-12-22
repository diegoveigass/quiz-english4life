// Publica o app: confere os dados, carimba a versão e envia para o GitHub.
//   node tools/publish.js            carimba, faz o commit da versão e envia
//   node tools/publish.js --stamp    só grava js/version.js, sem commit nem envio
// Um commit não consegue conter o próprio hash. Por isso o hash carimbado é o do último commit com
// mudanças, e o carimbo vai num commit separado logo depois. O número da versão é a contagem de commits.
// Texto extra depois do comando entra no fim da mensagem do commit.
var fs = require("fs"), path = require("path"), run = require("child_process").execFileSync;
var root = path.join(__dirname, ".."), FILE = "js/version.js";
var args = process.argv.slice(2), stampOnly = args[0] === "--stamp";

function git() {
  return run("git", Array.prototype.slice.call(arguments), { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}
function stop(msg) { console.error(msg); process.exit(1); }

function stamp() {
  var info = { number: Number(git("rev-list", "--count", "HEAD")), commit: git("log", "-1", "--format=%h"), date: git("log", "-1", "--format=%cs") };
  fs.writeFileSync(path.join(root, FILE), "// Gerado por tools/publish.js. Não edite à mão.\nwindow.APP_VERSION = " + JSON.stringify(info) + ";\n");
  return "Versão " + info.number + " (" + info.commit + ")";
}

if (stampOnly) {
  console.log(stamp());
} else {
  if (git("branch", "--show-current") !== "main") stop("Troque para a branch main antes de publicar.");
  if (git("status", "--porcelain")) stop("Há mudanças sem commit. Faça o commit delas antes de publicar.");
  run(process.execPath, [path.join(root, "tests/validate.js")], { stdio: "inherit" });
  // Se o último commit já é só o carimbo, não há o que carimbar: apenas envia.
  if (git("show", "--name-only", "--format=", "HEAD") !== FILE) {
    var label = stamp();
    git("add", FILE);
    git.apply(null, ["commit", "-m", label].concat(args.length ? ["-m", args.join(" ")] : []));
    console.log(label);
  }
  git("push", "origin", "main");
  console.log("Enviado. O site atualiza em cerca de 1 minuto.");
}
