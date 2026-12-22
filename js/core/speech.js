// Voz do navegador (Web Speech API): lê textos em inglês sem precisar de arquivos de áudio.
//
// Cuidados por navegador:
// - Chrome: as vozes online cortam falas longas (uns 15 s) no meio, então o texto vai uma frase por vez.
// - Safari (iPhone, iPad e Mac): fala nova logo depois de cancel() costuma ser ignorada, então só
//   cancela quando há algo tocando e, nesse caso, espera um instante antes de falar. A lista de vozes
//   inclui vozes que não estão baixadas no aparelho (ficam mudas) e vozes de brincadeira (Bells,
//   Zarvox...), então lá só pedimos o idioma e o sistema escolhe a voz em inglês que tem.
// - iPhone: a primeira fala precisa nascer de um toque. O primeiro toque na página "destrava" a voz
//   com uma fala vazia, para o modo "só ouvindo" poder tocar sozinho depois.
//   Pelo mesmo motivo, falar logo depois de stop() também espera um instante no Safari.
// - iPhone com a chave lateral no silencioso não toca a voz do navegador. Isso o app não controla.
(function () {
  var STORAGE_KEY = "quizEnglish4Life.speed.v1";
  var RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
  var currentRate = savedRate();
  // Texto em andamento, por frase: mudar a velocidade no meio recomeça só a frase atual.
  var sentences = [];
  var position = 0;
  var active = false;
  // Guarda as falas em andamento, senão o navegador pode descartá-las antes de tocar.
  var speaking = [];
  var pending = null;
  var cancelledAt = 0;
  var voices = [];
  var IS_APPLE = /Apple/.test(navigator.vendor || "") && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
  var NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Kathy|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
  var PREFERRED = /Samantha|Google US English|Aria|Jenny|Zira|Ava|Allison|Alex/i;

  function savedRate() {
    var data = null;
    try { data = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    return data && RATES.indexOf(data.rate) !== -1 ? data.rate : 1;
  }

  function rate() { return currentRate; }

  function setRate(value) {
    if (RATES.indexOf(value) === -1) return;
    currentRate = value;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ rate: value })); } catch (e) {} // vale só para esta sessão
    if (active) start(position);
  }

  function supported() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  function loadVoices() {
    voices = window.speechSynthesis.getVoices() || [];
  }

  function pickEnglishVoice() {
    if (IS_APPLE) return null;
    if (!voices.length) loadVoices();
    var english = voices.filter(function (v) { return /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name); });
    var us = english.filter(function (v) { return /^en[-_]US/i.test(v.lang); });
    return us.filter(function (v) { return PREFERRED.test(v.name); })[0] || us[0] || english[0] || null;
  }

  function utterance(text) {
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = currentRate;
    var voice = pickEnglishVoice();
    if (voice) u.voice = voice;
    return u;
  }

  function play() {
    pending = null;
    var synth = window.speechSynthesis;
    if (synth.paused) synth.resume();
    speaking.forEach(function (u) { synth.speak(u); });
  }

  function speak(text) {
    if (!supported()) return;
    sentences = (String(text).match(/[^.!?]+[.!?]*["”]?\s*/g) || [String(text)])
      .map(function (sentence) { return sentence.trim(); })
      .filter(Boolean);
    start(0);
  }

  function start(from) {
    var synth = window.speechSynthesis;
    var busy = synth.speaking || synth.pending || pending;
    clearTimeout(pending);
    if (busy) synth.cancel();
    var justCancelled = busy || Date.now() - cancelledAt < 250;
    position = from;
    active = sentences.length > from;
    var batch = sentences.slice(from).map(utterance);
    // O navegador ainda avisa o fim das falas canceladas; só as do lote atual contam.
    batch.forEach(function (u, i) {
      u.onstart = function () { if (speaking === batch) position = from + i; };
      u.onend = u.onerror = function () { if (speaking === batch && i === batch.length - 1) active = false; };
    });
    speaking = batch;
    if (justCancelled && IS_APPLE) pending = setTimeout(play, 120);
    else play();
  }

  function stop() {
    if (!supported()) return;
    clearTimeout(pending);
    pending = null;
    speaking = [];
    active = false;
    cancelledAt = Date.now();
    window.speechSynthesis.cancel();
  }

  function speedControl() {
    if (!supported()) return "";
    return '<label class="speed">Velocidade<select data-speed>' + RATES.map(function (r) {
      return '<option value="' + r + '"' + (r === currentRate ? " selected" : "") + ">" + r + "x</option>";
    }).join("") + "</select></label>";
  }

  function controls(text) {
    if (!supported()) return '<p class="soft">Este navegador não lê textos em voz alta. Use o Chrome, o Edge ou o Safari.</p>';
    var data = 'data-text="' + UI.esc(text) + '"';
    return '<div class="btn-row">' + UI.btn("speak", UI.icon("sound", 20) + "Ouvir", "", data) +
      UI.btn("speak-stop", UI.icon("stop", 20) + "Parar") + speedControl() + "</div>";
  }

  if (supported()) {
    loadVoices();
    document.addEventListener("change", function (evt) {
      if (evt.target.matches("[data-speed]")) setRate(Number(evt.target.value));
    });
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    var unlock = function (evt) {
      document.removeEventListener("touchend", unlock, true);
      document.removeEventListener("click", unlock, true);
      // Toque num botão de ouvir já fala de verdade; destravar antes só atrapalharia.
      if (window.speechSynthesis.speaking || (evt.target.closest && evt.target.closest('[data-act^="speak"]'))) return;
      var silent = new SpeechSynthesisUtterance(" ");
      silent.volume = 0;
      window.speechSynthesis.speak(silent);
    };
    document.addEventListener("touchend", unlock, true);
    document.addEventListener("click", unlock, true);
  }

  window.Speech = { supported: supported, speak: speak, stop: stop, controls: controls, speedControl: speedControl, rate: rate, setRate: setRate, RATES: RATES };
})();
