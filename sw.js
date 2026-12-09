/* Caçador de Dragão — Service Worker
 * A cada deploy, mude VERSAO_SW (use a mesma VERSAO do index.html).
 * O navegador só procura atualização quando os bytes deste arquivo mudam.
 * Este arquivo NÃO acessa nem apaga localStorage: os saves ficam intactos. */
const VERSAO_SW = "1.50.0";
const PREFIXO = "cacador-";
const CACHE = PREFIXO + VERSAO_SW;
const BASE = new URL("./", self.registration.scope).href;      // funciona em /cacador-de-dragao-publico/
const PAGINA = BASE + "index.html";
const PRECACHE = ["", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "icons/apple-touch-icon.png"]
  .map(p => new URL(p, BASE).href);

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(PRECACHE.map((u, k) => c.add(new Request(u, { cache: "reload" })).catch(err => { if (k < 2) throw err; }))))   // só a página (os 2 primeiros) é obrigatória: se um ícone ou o manifest faltar no servidor, a instalação não falha mais e a versão nova assume
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.href.startsWith(BASE)) return;   // só este jogo

  if (req.mode === "navigate") {                       // HTML: rede primeiro, cache se offline
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(PAGINA, c)); } return r; })
        .catch(() => caches.match(PAGINA).then(r => r || caches.match(BASE)))
    );
    return;
  }

  e.respondWith(                                       // demais arquivos: cache + atualiza em segundo plano
    caches.match(req).then(hit => {
      const rede = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); } return r; });
      return hit || rede;
    })
  );
});
