// Ajustes (#/settings): tema, meta diária, velocidade dos áudios, backup e verificação de aulas novas na pasta do curso.
(function () {
  var esc = UI.esc;
  var scanning = false;
  // Cada varredura tem um número: se outra começar, o que a anterior ainda responder é ignorado.
  var scanRun = 0;
  var incoming = null; // backup lido, esperando confirmação

  Screens.settings = function () {
    var themes = { system: "Igual ao do aparelho", light: "Claro", dark: "Escuro" };
    UI.mount(
      '<h1 class="page-title">Ajustes</h1>' +
      '<section><fieldset data-theme><legend style="font-size:var(--text-l);font-weight:700;margin-bottom:.75rem">Tema</legend>' + Object.keys(themes).map(function (t) {
        return '<label class="choice"><input type="radio" name="theme" value="' + t + '"' + (Theme.choice() === t ? " checked" : "") + "><span>" + themes[t] + "</span></label>";
      }).join("") + "</fieldset></section>" +
      '<section class="section"><fieldset data-goal><legend style="font-size:var(--text-l);font-weight:700;margin-bottom:.75rem">Meta diária</legend>' + Habit.GOALS.map(function (g) {
        return '<label class="choice"><input type="radio" name="goal" value="' + g + '"' + (Habit.goal() === g ? " checked" : "") + "><span>" + g + " minutos</span></label>";
      }).join("") + "</fieldset></section>" +
      (Speech.supported() ? '<section class="section stack"><h2>Áudios</h2><p>Vale para todos os áudios. Também dá para mudar durante o exercício.</p><div class="btn-row">' +
        Speech.speedControl() + UI.speakBtn("This is how fast the audio will sound. Is it good for you?", "Testar") + "</div></section>" : "") +
      '<section class="section stack"><h2>Aulas novas</h2><p>Procura na pasta do curso as aulas que ainda não têm exercícios. Funciona no computador onde a pasta está.</p>' +
      UI.btn("scan", "Verificar pasta do curso") + '<div data-scan role="status"></div></section>' +
      '<section class="section stack"><h2>Seu progresso</h2><p>Fica salvo só neste navegador. Salve uma cópia de vez em quando, ou para levar a outro aparelho.</p>' +
      '<div class="btn-row">' + UI.btn("export", "Salvar cópia") + UI.btn("import", "Restaurar cópia") + '</div><div data-backup role="status"></div></section>',
      {
        title: "Ajustes",
        handlers: {
          scan: function () { startScan(false); },
          repick: function () { startScan(true); },
          alt: scanWithInput,
          copy: copyPrompt,
          "export": Backup.exportFile,
          "import": pickBackup,
          restore: restoreBackup,
          cancel: function () { incoming = null; showBackup(""); }
        }
      }
    );
    UI.el("view").querySelector("[data-theme]").addEventListener("change", function (evt) { Theme.set(evt.target.value); });
    UI.el("view").querySelector("[data-goal]").addEventListener("change", function (evt) { Habit.setGoal(Number(evt.target.value)); });
  };

  // ---------- Backup ----------

  function showBackup(html) {
    var box = UI.el("view").querySelector("[data-backup]");
    if (box) box.innerHTML = html && '<div class="panel stack">' + html + "</div>";
  }

  function pickBackup() {
    var input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.addEventListener("change", function () {
      if (!input.files.length) return;
      input.files[0].text().then(function (text) {
        incoming = Backup.parse(text);
        showBackup("<p><strong>Restaurar a cópia de " + esc(incoming.savedAt.split("-").reverse().join("/")) + "?</strong><br>O progresso salvo neste navegador será substituído. Isso não pode ser desfeito.</p>" +
          '<div class="btn-row">' + UI.btn("restore", "Substituir meu progresso", "btn-wrong") + UI.btn("cancel", "Cancelar") + "</div>");
      }).catch(function () {
        incoming = null;
        showBackup("<p>Este arquivo não é uma cópia válida do English4Life. Nada foi alterado.</p>");
      });
    });
    input.click();
  }

  function restoreBackup() {
    if (!incoming) return;
    try { Backup.restore(incoming); } catch (e) {
      return showBackup("<p>O navegador não conseguiu gravar a cópia. Seu progresso continua como estava.</p>");
    }
    location.reload();
  }

  // ---------- Varredura ----------

  function show(html) {
    var box = UI.el("view").querySelector("[data-scan]");
    if (box) box.innerHTML = '<div class="panel stack">' + html + "</div>";
  }

  // Saídas da varredura: escolher outra pasta, ou a seleção simples do navegador, que não depende da
  // permissão salva e funciona também sem a File System Access API.
  function actionsHtml() {
    return '<div class="btn-row">' + (FolderWatcher.isSupported() ? UI.btn("repick", "Escolher outra pasta") : "") + UI.btn("alt", "Ler a pasta de outro jeito") + "</div>";
  }

  function message(text) {
    show("<p>" + esc(text) + "</p>" + actionsHtml());
  }

  function promptFor(p) {
    var n = FolderWatcher.lessonNumber(p.name);
    var file = "data/lessons/lesson-" + ("0" + n).slice(-2) + ".js";
    return "Gera os exercícios da aula da pasta \"" + p.name + "\" (projeto quiz-app do curso English4Life). " +
      "Leia os arquivos dessa pasta (" + p.files.join(", ") + "), identifique o tema gramatical e crie " + file +
      " seguindo o mesmo padrão das aulas em data/lessons/ (id \"aula" + n + "\"; label, dateLabel, folder, theory, questions e passages). " +
      "Frases originais, inspiradas nos exercícios da pasta, não copiadas. Depois inclua <script src=\"" + file +
      "\"></script> no index.html, registre os tópicos novos em data/resources.js e rode node tests/validate.js.";
  }

  function result(lines, running) {
    var pending = lines.filter(function (l) { return l.status === "pending"; });
    var known = lines.length - pending.length;
    show(
      "<p><strong>" + (running ? "Lendo a pasta..." : pending.length ? UI.plural(pending.length, "aula nova encontrada", "aulas novas encontradas") : "Nenhuma aula nova") + "</strong><br>" +
      '<span class="soft">' + UI.plural(known, "aula já tem", "aulas já têm") + " exercícios.</span></p>" +
      (running ? "" : pending.map(function (p) {
        return '<div class="stack"><p><strong>' + esc(p.name) + '</strong><br><span class="soft">' + (esc(p.files.join(", ")) || "Pasta vazia") + "</span></p>" +
          UI.btn("copy", "Copiar pedido para o Claude", "", 'data-prompt="' + esc(promptFor(p)) + '"') + "</div>";
      }).join("") + (pending.length ? '<p class="soft small">Cole o pedido numa conversa do Claude Code, na pasta do curso.</p>' : "") + actionsHtml())
    );
  }

  function copyPrompt(btn) {
    var done = function (text) {
      var original = btn.textContent;
      btn.textContent = text;
      setTimeout(function () { btn.textContent = original; }, 2000);
    };
    if (!navigator.clipboard) return done("Este navegador não deixou copiar");
    navigator.clipboard.writeText(btn.getAttribute("data-prompt")).then(
      function () { done("Copiado"); },
      function () { done("Este navegador não deixou copiar"); }
    );
  }

  function knownFolders() {
    return Lessons.all.map(function (a) { return a.folder; });
  }

  function wrongFolder(name) {
    message('A pasta "' + name + '" não tem aulas. Escolha a pasta do curso (Ingles - English4Life), aquela que contém a pasta lessons.');
  }

  function startScan(forcePick) {
    if (scanning && !forcePick) return;
    if (!FolderWatcher.isSupported()) {
      return message('Este navegador não verifica a pasta sozinho (Chrome e Edge no computador verificam). Use "Ler a pasta de outro jeito".');
    }
    var run = ++scanRun;
    function isCurrent() { return run === scanRun; }
    scanning = true;

    Promise.resolve(forcePick ? null : FolderWatcher.getSavedHandle())
      .then(function (saved) {
        if (!saved) return FolderWatcher.pickCourseFolder();
        message('Esperando você autorizar a leitura de "' + saved.name + '" no aviso do navegador. Se o aviso não aparecer, use um dos botões abaixo.');
        return FolderWatcher.ensurePermission(saved).then(function (ok) {
          if (ok) return saved;
          if (!isCurrent()) return null;
          return FolderWatcher.forgetHandle().then(function () { throw new Error("o navegador não liberou a leitura da pasta salva"); });
        });
      })
      .then(function (handle) {
        if (!handle || !isCurrent()) return;
        var lines = [];
        return FolderWatcher.scanCourseFolder(handle, knownFolders(), function (evt) {
          lines.push(evt);
          if (isCurrent()) result(lines, true);
        }).then(function () {
          if (!isCurrent()) return;
          if (lines.length) return result(lines, false);
          return FolderWatcher.forgetHandle().then(function () { wrongFolder(handle.name); });
        });
      })
      .catch(function (err) {
        if (!isCurrent()) return;
        // Pasta salva que foi movida, renomeada ou apagada: não adianta insistir nela.
        if (err && err.name === "NotFoundError") FolderWatcher.forgetHandle();
        var reason = !err ? "" : err.name === "AbortError" ? "a seleção foi cancelada"
          : err.name === "NotFoundError" ? "a pasta salva não existe mais" : /^o navegador/.test(err.message) ? err.message : "o navegador não conseguiu ler a pasta";
        message("Não deu para verificar: " + reason + ".");
      })
      .finally(function () { if (isCurrent()) scanning = false; });
  }

  function scanWithInput() {
    var input = document.createElement("input");
    input.type = "file";
    input.webkitdirectory = true;
    input.addEventListener("change", function () {
      if (!input.files.length) return;
      scanRun += 1; // encerra uma varredura que ainda esteja esperando permissão
      scanning = false;
      var lines = FolderWatcher.scanFileList(input.files, knownFolders());
      if (lines.length) result(lines, false);
      else wrongFolder((input.files[0].webkitRelativePath || "").split("/")[0]);
    });
    input.click();
  }
})();
