// Peças pequenas usadas por todas as telas: escapar texto, ícones, montar a tela e ouvir cliques.
(function () {
  // Traços de 24x24, desenhados com a cor do texto.
  var ICONS = {
    today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    lessons: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    cards: '<rect x="8" y="3" width="13" height="16" rx="2"/><path d="M5 7H4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2h10a1 1 0 0 0 1-1"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    sound: '<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
    warmup: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    review: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
    pair: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4.3a4 4 0 0 1 0 7.4M19 14.5A7 7 0 0 1 22 21"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'
  };

  function icon(name, size) {
    return '<svg width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  function el(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Títulos: segura "-ed" e "-ing" inteiros, sem quebrar a linha depois do hífen.
  function title(str) {
    return esc(str).replace(/(^|[\s(])-(?=\S)/g, "$1-\u2060");
  }

  // Trecho em inglês: o leitor de tela troca a pronúncia por causa do lang.
  function en(text) {
    return '<span lang="en">' + esc(text) + "</span>";
  }

  function plural(n, one, many) {
    return n + " " + (n === 1 ? one : many);
  }

  function btn(action, label, cls, attrs) {
    return '<button type="button" data-act="' + action + '" class="btn ' + (cls || "") + '" ' + (attrs || "") + ">" + label + "</button>";
  }

  function speakBtn(text, label) {
    return label
      ? btn("speak", icon("sound", 20) + label, "", 'data-text="' + esc(text) + '"')
      : '<button type="button" class="icon-btn" data-act="speak" data-text="' + esc(text) + '" aria-label="Ouvir: ' + esc(text) + '">' + icon("sound", 22) + "</button>";
  }

  function meter(pct) {
    return '<div class="meter" aria-hidden="true"><span style="width:' + pct + '%"></span></div>';
  }

  function fold(title, body, open) {
    return '<details class="fold"' + (open ? " open" : "") + "><summary>" + title + icon("down", 20) + '</summary><div class="fold-body">' + body + "</div></details>";
  }

  function stageTop(pct, count) {
    return '<div class="stage-top"><button type="button" class="icon-btn" data-act="exit" aria-label="Sair">' + icon("close") + "</button>" +
      meter(pct) + '<span class="stage-count">' + count + "</span></div>";
  }

  // Rodapé com a versão e o commit publicado, para conferir se o aparelho já tem a última mudança.
  function versionHtml() {
    var v = window.APP_VERSION;
    if (!v) return "";
    return '<footer class="version">Versão ' + esc(v.number) + ", " + esc(v.date.split("-").reverse().join("/")) +
      ', commit <a href="https://github.com/diegoveigass/quiz-english4life/commit/' + esc(v.commit) + '" target="_blank" rel="noopener">' + esc(v.commit) + "</a></footer>";
  }

  // Desenha uma tela. opts: { title, immersive, handlers, focus }. Cada botão com data-act="x" chama
  // handlers.x(botão). O foco vai para o título, para quem usa teclado ou leitor de tela.
  function mount(html, opts) {
    var view = el("view");
    document.body.classList.toggle("immersive", !!opts.immersive);
    document.title = opts.title + " | English4Life";
    view.innerHTML = html + (opts.immersive ? "" : versionHtml());
    view.onclick = function (evt) {
      var hit = evt.target.closest("[data-act]");
      if (!hit) return;
      var act = hit.getAttribute("data-act");
      if (act === "speak") return Speech.speak(hit.getAttribute("data-text"), 0.9);
      if (act === "speak-slow") return Speech.speak(hit.getAttribute("data-text"), 0.7);
      if (act === "speak-stop") return Speech.stop();
      if (opts.handlers && opts.handlers[act]) opts.handlers[act](hit);
    };
    window.scrollTo(0, 0);
    var target = view.querySelector(opts.focus || "h1");
    if (!target) return;
    if (!target.matches("input, select, button, a")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }

  window.UI = {
    el: el, esc: esc, title: title, en: en, icon: icon, plural: plural, btn: btn, speakBtn: speakBtn,
    meter: meter, fold: fold, stageTop: stageTop, mount: mount
  };
})();
