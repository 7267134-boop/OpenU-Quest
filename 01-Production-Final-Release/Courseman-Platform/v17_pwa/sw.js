/* OpenU Quest OS 20594 v17.0 FINAL VERIFIED — Service Worker */
const CACHE_NAME = 'openu-quest-os20594-v17-final-1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './app/styles_v17.css',
  './app/script_00.js',
  './app/all_modules_v17.js',
  './app/boot_v17.js',
  './manifest.webmanifest',
  './bundles/bundle_manifest_v17.json'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((cached) => {
    const net = fetch(e.request).then((resp) => {
      if (resp && resp.ok && resp.type === 'basic') {
        caches.open(CACHE_NAME).then((c) => c.put(e.request, resp.clone())).catch(() => {});
      }
      return resp;
    }).catch(() => cached);
    return cached || net;
  }));
});
