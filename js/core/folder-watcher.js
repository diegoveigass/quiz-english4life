// Detecta pastas de aula novas (ex.: lessons/lesson_15_2027-02-01) na pasta do curso, comparando com as
// aulas que o app já conhece (window.QUIZ_AULAS). Usa a File System Access API (Chrome/Edge) —
// se o navegador não suportar, o app avisa e segue funcionando normalmente sem essa checagem.
(function () {
  var DB_NAME = "quiz-english4life";
  var STORE_NAME = "handles";
  var HANDLE_KEY = "courseFolder";

  function isSupported() {
    return typeof window.showDirectoryPicker === "function" && "indexedDB" in window;
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        req.result.createObjectStore(STORE_NAME);
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbSet(key, value) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = function () {
          resolve();
        };
        tx.onerror = function () {
          reject(tx.error);
        };
      });
    });
  }

  function idbGet(key) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_NAME, "readonly");
        var req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = function () {
          resolve(req.result || null);
        };
        req.onerror = function () {
          reject(req.error);
        };
      });
    });
  }

  function getSavedHandle() {
    return idbGet(HANDLE_KEY).catch(function () {
      return null;
    });
  }

  // Esquece a pasta salva, para a próxima verificação perguntar de novo em vez de insistir nela.
  function forgetHandle() {
    return idbSet(HANDLE_KEY, null).catch(function () {});
  }

  function pickCourseFolder() {
    return window
      .showDirectoryPicker({ id: "english4life-course", mode: "read" })
      .then(function (handle) {
        // Se não der para lembrar da pasta, a leitura de agora continua valendo.
        return idbSet(HANDLE_KEY, handle)
          .catch(function () {})
          .then(function () {
            return handle;
          });
      });
  }

  function ensurePermission(handle) {
    var opts = { mode: "read" };
    return handle.queryPermission(opts).then(function (state) {
      if (state === "granted") return true;
      return handle.requestPermission(opts).then(function (result) {
        return result === "granted";
      });
    });
  }

  function sleep(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  // Pastas de aula: "lesson_15_2027-02-01" (padrão) ou "aula_15_01_02_27" (nome antigo).
  // Devolve o número da aula, ou null se o nome não for de uma pasta de aula.
  function lessonNumber(name) {
    var m = /^(?:lesson|aula)[_-]0*(\d+)(?=[_-]|$)/i.exec(name);
    return m ? Number(m[1]) : null;
  }

  // Compara pelo número da aula: renomear a pasta não faz a aula parecer nova.
  function isKnown(name, knownFolderNames) {
    var n = lessonNumber(name);
    return knownFolderNames.some(function (k) { return lessonNumber(k) === n; });
  }

  // Varre as pastas de aula em "lessons/" e também soltas na pasta escolhida (vale escolher tanto
  // a pasta do curso quanto a própria "lessons"). onProgress é chamado a cada pasta processada.
  function scanCourseFolder(rootHandle, knownFolderNames, onProgress) {
    var pending = [];
    async function scan(dir, isRoot) {
      for await (var pair of dir.entries()) {
        var name = pair[0];
        var entry = pair[1];
        if (entry.kind !== "directory") continue;
        if (isRoot && name.toLowerCase() === "lessons") {
          await scan(entry, false);
          continue;
        }
        if (lessonNumber(name) === null) continue;

        var evt = { status: "known", name: name };
        if (!isKnown(name, knownFolderNames)) {
          evt = { status: "pending", name: name, files: [] };
          for await (var filePair of entry.entries()) {
            if (filePair[1].kind === "file") evt.files.push(filePair[0]);
          }
          pending.push(evt);
        }
        onProgress && onProgress(evt);
      }
    }
    return scan(rootHandle, true).then(function () { return pending; });
  }

  // Alternativa sem File System Access API: recebe os arquivos de um <input webkitdirectory> e
  // separa as pastas de aula pelo caminho ("Ingles - English4Life/lessons/lesson_13_2026-11-30/aux.txt").
  function scanFileList(fileList, knownFolderNames) {
    var filesByFolder = {};
    Array.prototype.forEach.call(fileList, function (file) {
      var parts = (file.webkitRelativePath || "").split("/");
      var at = parts[1] && parts[1].toLowerCase() === "lessons" ? 2 : 1;
      if (parts.length < at + 2 || lessonNumber(parts[at]) === null) return;
      var name = parts[at];
      if (!filesByFolder[name]) filesByFolder[name] = [];
      if (parts.length === at + 2) filesByFolder[name].push(parts[at + 1]);
    });
    return Object.keys(filesByFolder).map(function (name) {
      return { status: isKnown(name, knownFolderNames) ? "known" : "pending", name: name, files: filesByFolder[name] };
    });
  }

  window.FolderWatcher = {
    isSupported: isSupported,
    lessonNumber: lessonNumber,
    getSavedHandle: getSavedHandle,
    forgetHandle: forgetHandle,
    pickCourseFolder: pickCourseFolder,
    ensurePermission: ensurePermission,
    scanCourseFolder: scanCourseFolder,
    scanFileList: scanFileList
  };
})();
