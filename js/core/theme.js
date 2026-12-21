// Tema claro, escuro ou igual ao do aparelho. A classe "dark" no <html> troca as cores de
// css/tokens.css. O tema inicial é aplicado por um script no <head>, antes da primeira pintura.
(function () {
  var STORAGE_KEY = "quizEnglish4Life.theme.v1";
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function choice() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    return saved === "dark" || saved === "light" ? saved : "system";
  }

  function apply(theme) {
    var dark = theme === "dark" || (theme === "system" && mq.matches);
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]').content = dark ? "#1a2540" : "#ffffff";
  }

  function set(theme) {
    try {
      if (theme === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {} // sem localStorage, vale só para esta sessão
    apply(theme);
  }

  apply(choice());
  mq.addEventListener("change", function () { apply(choice()); });

  window.Theme = { choice: choice, set: set };
})();
