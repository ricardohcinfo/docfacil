// Service worker do DocFácil: guarda as páginas no aparelho para abrir sem internet.
// Com internet, busca sempre a versão nova (e atualiza a cópia guardada).
// Sem internet, mostra a última cópia guardada.
// A cada publicação que mude arquivos, aumente VERSAO junto com o ?v=N das páginas.
const VERSAO = "docfacil-v18";
const ARQUIVOS = [
  "./", "index.html", "sobre.html", "termos.html", "cartaz.html",
  "historias.html", "cartao.html", "prazos.html", "telefones.html", "cras.html", "farmacias.html",
  "estilo.css?v=18", "app.js?v=18", "documentos.js?v=18", "roteiro.js?v=18", "extras.js?v=18",
  "favicon.svg?v=18", "favicon-32.png?v=18", "apple-touch-icon.png?v=18", "icone-192.png", "icone-512.png",
  "qrcode.svg?v=18", "site.webmanifest?v=18"
];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith("docfacil-") && n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return; // Drive, gov.br etc.: direto
  ev.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(req, copia)); }
        return resp;
      })
      .catch(() =>
        caches.match(req).then((r) => r || caches.match(req, { ignoreSearch: true })).then((r) => {
          if (r) return r;
          if (req.mode === "navigate") return caches.match("index.html");
          return Response.error();
        })
      )
  );
});
