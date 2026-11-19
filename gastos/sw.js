// Meus Gastos: guarda o app no aparelho pra abrir sem internet.
// Quando trocar algum arquivo, mude a versão abaixo (ex.: v1.0.1) pra o iPhone baixar a nova.
const VERSION = 'meus-gastos-v1.0.0';
const FILES = ["./", "index.html", "manifest.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/favicon-32.png", "fonts/inter.woff2", "fonts/space-grotesk.woff2"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Responde na hora com o que está guardado e atualiza por trás quando tem internet.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const network = fetch(req).then(res => {
    if (res && res.ok && res.type === 'basic') {
      const copy = res.clone();
      return caches.open(VERSION).then(c => c.put(req, copy)).then(() => res, () => res);
    }
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith(
    caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : undefined))
      .then(hit => hit || network)
  );
});
