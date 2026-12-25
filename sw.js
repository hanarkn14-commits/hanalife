// Ambil dari internet dulu; kalau offline, pakai salinan tersimpan.
const CACHE = 'hanalife-v1';
const HOST = [location.hostname, 'www.gstatic.com', 'fonts.gstatic.com', 'fonts.googleapis.com'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])));
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !HOST.includes(new URL(r.url).hostname)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') {
      const salinan = res.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(r, salinan)));
    }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' })));
});
