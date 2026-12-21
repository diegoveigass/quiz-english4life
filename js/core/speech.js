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
  // Guarda as falas em andamento, senão o navegador pode descartá-las antes de tocar.
  var speaking = [];
  var pending = null;
  var cancelledAt = 0;
  var voices = [];
  var IS_APPLE = /Apple/.test(navigator.vendor || "") && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
  var NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Kathy|Fred|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
  var PREFERRED = /Samantha|Google US English|Aria|Jenny|Zira|Ava|Allison|Alex/i;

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

  function utterance(text, rate) {
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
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

  function speak(text, rate) {
    if (!supported()) return;
    var synth = window.speechSynthesis;
    var busy = synth.speaking || synth.pending || pending;
    clearTimeout(pending);
    if (busy) synth.cancel();
    var justCancelled = busy || Date.now() - cancelledAt < 250;
    speaking = (String(text).match(/[^.!?]+[.!?]*["”]?\s*/g) || [String(text)])
      .map(function (sentence) { return sentence.trim(); })
      .filter(Boolean)
      .map(function (sentence) { return utterance(sentence, rate); });
    if (justCancelled && IS_APPLE) pending = setTimeout(play, 120);
    else play();
  }

  function stop() {
    if (!supported()) return;
    clearTimeout(pending);
    pending = null;
    speaking = [];
    cancelledAt = Date.now();
    window.speechSynthesis.cancel();
  }

  function controls(text) {
    if (!supported()) return '<p class="soft">Este navegador não lê textos em voz alta. Use o Chrome, o Edge ou o Safari.</p>';
    var data = 'data-text="' + UI.esc(text) + '"';
    return '<div class="btn-row">' + UI.btn("speak", UI.icon("sound", 20) + "Ouvir", "", data) +
      UI.btn("speak-slow", "Devagar", "", data) + UI.btn("speak-stop", UI.icon("stop", 20) + "Parar") + "</div>";
  }

  if (supported()) {
    loadVoices();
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

  window.Speech = { supported: supported, speak: speak, stop: stop, controls: controls };
})();
