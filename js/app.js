// Liga tudo: ícones do menu, histórico antigo, primeira tela e uso sem internet.
(function () {
  Array.prototype.forEach.call(document.querySelectorAll("[data-icon]"), function (slot) {
    slot.innerHTML = UI.icon(slot.getAttribute("data-icon"));
  });

  ProgressStore.migrateLegacyIfNeeded(Lessons.topicOwners());
  Router.start();

  // Só existe em site publicado (https) ou localhost; aberto com duplo clique, o app já é local.
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js");
  }
})();
