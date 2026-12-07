/* OpenU Quest OS 20594 v14.1 FINAL VERIFIED — Service Worker */
const CACHE_NAME = 'openu-quest-os20594-v14-1-final';
const SHELL_ASSETS = [
  './',
  './index.html',
  './app/styles_v14.css',
  './app/script_00.js',
  './app/all_modules_v14.js',
  './app/boot_v14.js',
  './manifest.webmanifest',
  './bundles/bundle_manifest_v14.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((resp) => {
        if (resp && resp.ok && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return resp;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
