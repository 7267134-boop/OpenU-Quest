/**
 * OpenU Quest — Folder 02: Zero-Cost Offline-First Service Worker
 * קובץ: service-worker.js
 *
 * תפקיד:
 * 1. שומר במטמון המכשיר (Cache Storage) את כל חבילות הקורסים הסטטיות (JSON, SVG, KaTeX)
 *    שיושבות ב-Cloudflare Pages, כך שהאפליקציה עובדת ב-100% אופליין וללא קריאות ענן.
 * 2. מיישם אסטרטגיית Cache-First לחבילות תוכן הקורסים (public/courses/**)
 *    ואסטרטגיית Stale-While-Revalidate למעטפת האפליקציה (App Shell).
 */

const SHELL_CACHE_NAME = 'openu-quest-shell-v1';
const COURSE_PACKS_CACHE_NAME = 'openu-quest-courses-v1';

const APP_SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/public/courses/catalog.courses.json',
  '/public/courses/20594_os/course.manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== SHELL_CACHE_NAME && key !== COURSE_PACKS_CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // שכבה 1: קובצי תוכן הקורסים (.quest.json, .deck.json, .bank.json, .svg) -> Cache-First!
  if (
    url.pathname.includes('/courses/') ||
    url.pathname.endsWith('.quest.json') ||
    url.pathname.endsWith('.deck.json') ||
    url.pathname.endsWith('.bank.json')
  ) {
    event.respondWith(
      caches.open(COURSE_PACKS_CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          // רענון שקט ברקע אם יש אינטרנט (Stale-While-Revalidate)
          fetch(request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                cache.put(request, networkResponse.clone());
              }
            })
            .catch(() => {});
          return cachedResponse;
        }
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.status === 200) {
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })
    );
    return;
  }

  // מעטפת האפליקציה (App Shell) -> Network with Cache Fallback
  event.respondWith(
    caches.match(request).then((cached) => {
      return (
        cached ||
        fetch(request).catch(() => {
          if (request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          return new Response('Offline', { status: 503 });
        })
      );
    })
  );
});
