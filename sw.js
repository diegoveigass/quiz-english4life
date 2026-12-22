// Uso sem internet. Com rede, sempre busca a versão mais nova e atualiza a cópia; sem rede, usa a cópia.
// A lista de arquivos sai do próprio index.html, então uma aula nova não exige mexer aqui.
var CACHE = "english4life-v3";
var EXTRAS = ["fonts/atkinson-hyperlegible-next.woff2", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", function (evt) {
  evt.waitUntil((async function () {
    var cache = await caches.open(CACHE);
    var page = await fetch("./", { cache: "no-cache" });
    var html = await page.clone().text();
    await cache.put("./", page);
    var files = Array.from(html.matchAll(/(?:src|href)="([^"#:]+)"/g), function (m) { return m[1]; });
    await cache.addAll(Array.from(new Set(files.concat(EXTRAS))));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", function (evt) {
  evt.waitUntil((async function () {
    // No GitHub Pages o domínio é dividido com outros projetos: só apaga caches deste app.
    var names = await caches.keys();
    await Promise.all(names.filter(function (n) { return n.indexOf("english4life-") === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", function (evt) {
  var req = evt.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  var key = req.mode === "navigate" ? "./" : req;
  evt.respondWith((async function () {
    var cache = await caches.open(CACHE);
    try {
      // no-cache: confere cada arquivo com o servidor. Sem isso, o navegador poderia misturar arquivos
      // novos e antigos por alguns minutos, e a versão do rodapé não valeria para todos.
      var res = await fetch(req, { cache: "no-cache" });
      if (res.ok) evt.waitUntil(cache.put(key, res.clone()));
      return res;
    } catch (e) {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
