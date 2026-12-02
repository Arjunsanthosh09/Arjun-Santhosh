const CACHE = 'arjun-portfolio-v2';
const CORE = ['/', '/styles.css', '/script.js?v=2', '/pwa.css?v=2', '/pwa.js?v=2', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('arjun-portfolio-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin || req.headers.has('range')) return;
  if (req.mode !== 'navigate' && !['style','script','image','font'].includes(req.destination)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(req);
      if (response.ok) await cache.put(req, response.clone());
      return response;
    } catch (error) {
      return (await cache.match(req)) || (req.mode === 'navigate' ? await cache.match('/') : null) || Response.error();
    }
  })());
});
