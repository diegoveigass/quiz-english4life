// Navegação pelo endereço (#/lessons/aula14). Assim o botão voltar do celular funciona, e o app
// continua abrindo com duplo clique, sem servidor. Cada tela se registra em window.Screens.
(function () {
  window.Screens = {};
  var current = null;
  var previous = null;

  function parse() {
    return location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  }

  function render() {
    var parts = parse();
    var name = Screens[parts[0]] ? parts[0] : "today";
    if (window.Speech) Speech.stop();
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function (a) {
      if (a.getAttribute("data-tab") === name) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    Screens[name].apply(null, name === parts[0] ? parts.slice(1) : []);
  }

  function onChange() {
    previous = current;
    current = location.hash;
    render();
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function replace(hash) {
    location.replace(hash);
  }

  // Sai de uma tela cheia. Se a tela de origem é a anterior no histórico, volta de verdade; senão
  // (página recarregada, por exemplo) vai para ela sem deixar a tela cheia no histórico.
  function back(hash) {
    if (previous === hash) history.back();
    else replace(hash);
  }

  function start() {
    current = location.hash;
    window.addEventListener("hashchange", onChange);
    render();
  }

  window.Router = { go: go, replace: replace, back: back, start: start, render: render, parse: parse };
})();
