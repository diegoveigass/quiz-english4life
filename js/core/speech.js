// Voz do navegador (Web Speech API): lê textos em inglês sem precisar de arquivos de áudio.
(function () {
  // Guarda as falas em andamento, senão o navegador pode descartá-las antes de tocar.
  var speaking = [];

  function supported() {
    return "speechSynthesis" in window;
  }

  function pickEnglishVoice() {
    var voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] ||
      voices.filter(function (v) { return /^en/i.test(v.lang); })[0] ||
      null
    );
  }

  // Uma fala por frase: as vozes online do Chrome cortam falas longas (uns 15 s) no meio.
  function speak(text, rate) {
    if (!supported()) return;
    window.speechSynthesis.cancel();
    var voice = pickEnglishVoice();
    speaking = (String(text).match(/[^.!?]+[.!?]*["”]?\s*/g) || [text]).map(function (sentence) {
      var u = new SpeechSynthesisUtterance(sentence.trim());
      u.lang = "en-US";
      u.rate = rate;
      if (voice) u.voice = voice;
      return u;
    });
    speaking.forEach(function (u) { window.speechSynthesis.speak(u); });
  }

  function stop() {
    if (supported()) window.speechSynthesis.cancel();
  }

  function controls(text) {
    if (!supported()) return '<p class="soft">Este navegador não lê textos em voz alta. Use o Chrome ou o Edge.</p>';
    var data = 'data-text="' + UI.esc(text) + '"';
    return '<div class="btn-row">' + UI.btn("speak", UI.icon("sound", 20) + "Ouvir", "", data) +
      UI.btn("speak-slow", "Devagar", "", data) + UI.btn("speak-stop", UI.icon("stop", 20) + "Parar") + "</div>";
  }

  window.Speech = { supported: supported, speak: speak, stop: stop, controls: controls };
})();
