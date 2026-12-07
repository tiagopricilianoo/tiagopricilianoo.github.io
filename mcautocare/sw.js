// MC AutoCare: só recebe notificações. Não guarda cache, pra atualização chegar sempre na hora.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'MC AutoCare', {
    body: d.body || '', icon: 'apple-touch-icon.png', badge: 'icon-512.png', tag: d.tag || undefined, data: { url: './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
    for (const c of lista) { if ('focus' in c) { c.postMessage('sync'); return c.focus(); } }
    return self.clients.openWindow('./');
  }));
});
