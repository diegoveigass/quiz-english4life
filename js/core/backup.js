// Backup do progresso num arquivo .json, para guardar ou levar a outro aparelho. Restaurar substitui
// tudo o que está salvo neste navegador, então a tela de Ajustes pede confirmação antes.
(function () {
  var PREFIX = "quizEnglish4Life.";
  var FORMAT = "english4life-backup";

  function isObject(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

  function collect() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key.indexOf(PREFIX) === 0) data[key] = localStorage.getItem(key);
    }
    return { format: FORMAT, version: 1, savedAt: Vacation.todayIso(), data: data };
  }

  // Lê o texto do arquivo. Lança erro se não for um backup deste app ou se algo dentro estiver estragado.
  function parse(text) {
    var file = JSON.parse(text);
    if (!isObject(file) || file.format !== FORMAT || file.version !== 1 || !isObject(file.data)) throw new Error("formato");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(file.savedAt)) throw new Error("data");
    var keys = Object.keys(file.data);
    if (!keys.length) throw new Error("vazio");
    keys.forEach(function (key) {
      var value = file.data[key];
      if (key.indexOf(PREFIX) !== 0 || typeof value !== "string") throw new Error("chave");
      if (key === PREFIX + "theme.v1") {
        if (value !== "dark" && value !== "light") throw new Error("tema");
        return;
      }
      var content = JSON.parse(value);
      if (!isObject(content)) throw new Error("conteúdo");
      if (key === PREFIX + "progress.v2") {
        Object.keys(content).forEach(function (k) {
          if (k === "__migratedFromV1") return;
          var s = content[k];
          if (!isObject(s) || typeof s.attempts !== "number" || typeof s.correct !== "number") throw new Error("progresso");
        });
      }
    });
    return file;
  }

  // Se faltar espaço no meio, devolve o que havia antes.
  function restore(file) {
    var before = collect().data;
    function replaceAll(data) {
      Object.keys(collect().data).forEach(function (k) { localStorage.removeItem(k); });
      Object.keys(data).forEach(function (k) { localStorage.setItem(k, data[k]); });
    }
    try { replaceAll(file.data); } catch (e) { replaceAll(before); throw e; }
  }

  function download(file) {
    var url = URL.createObjectURL(file);
    var a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  // No celular abre o menu de compartilhar (Arquivos, Drive, e-mail...); no computador, baixa.
  function exportFile() {
    var content = collect();
    var file = new File([JSON.stringify(content)], "english4life-" + content.savedAt + ".json", { type: "application/json" });
    var touch = window.matchMedia("(pointer: coarse)").matches;
    if (!touch || !navigator.canShare || !navigator.canShare({ files: [file] })) return download(file);
    navigator.share({ files: [file] }).catch(function (e) { if (e.name !== "AbortError") download(file); });
  }

  window.Backup = { collect: collect, parse: parse, restore: restore, exportFile: exportFile };
})();
