/**
 * OpenU Quest — Offline-First Service Worker (05_05_service-worker.js)
 * ---------------------------------------------------------------------------
 * מאפשר עבודה ב-100% אופליין (במילואים, ברכבת ובאוטובוס) בעלות שרת של $0.
 * אסטרטגיות מטמון:
 * 1. Precache (Install): שומר מראש את מעטפת ה-SPA, גופני Heebo/KaTeX ואינדקס הקורסים.
 * 2. Stale-While-Revalidate: לקובצי הקורסים ב-JSON (*.quest.json, *.deck.json, *.bank.json)
 *    ולמנועי המשחק (G01-G10) — טעינה ב-0ms מהמטמון המקומי ועדכון שקט ברקע כשיש רשת.
 * 3. Network-First with Offline Outbox Fallback: לבקשות API מול Supabase (שכבה 3).
 */

const CACHE_VERSION = 'openu-quest-v1.0.0';
const STATIC_SHELL_CACHE = `${CACHE_VERSION}-shell`;
const COURSE_PACKS_CACHE = `${CACHE_VERSION}-courses`;
const CDN_ASSETS_CACHE = `${CACHE_VERSION}-cdn`;

// נכסי ליבה שנשמרים מיד עם התקנת ה-PWA / פתיחת האפליקציה הראשונה
const CORE_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/src/main.js',
  '/src/core/db.local.js',
  '/src/core/db.cloud.js',
  '/src/core/fsrs.scheduler.js',
  '/src/core/gamification.engine.js',
  '/src/core/audio.haptics.js',
  '/src/games/registry.games.js',
  '/public/courses/catalog.courses.json',
  '/public/courses/20594_os/course.manifest.json'
];

// כל 9 העולמות ומאגרי השאלות של קורס מערכות הפעלה (20594) לשמירה אוטומטית באופליין
const COURSE_20594_PACK_URLS = [
  '/public/courses/20594_os/quests/ch01_intro.quest.json',
  '/public/courses/20594_os/quests/ch02_processes.quest.json',
  '/public/courses/20594_os/quests/ch03_memory.quest.json',
  '/public/courses/20594_os/quests/ch04_filesystems.quest.json',
  '/public/courses/20594_os/quests/ch05_io.quest.json',
  '/public/courses/20594_os/quests/ch06_deadlock.quest.json',
  '/public/courses/20594_os/quests/ch07_virtualization.quest.json',
  '/public/courses/20594_os/quests/ch08_multiprocessors.quest.json',
  '/public/courses/20594_os/quests/ch09_10_security_linux.quest.json',
  '/public/courses/20594_os/banks/flashcards.deck.json',
  '/public/courses/20594_os/banks/exams_mcq.bank.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shellCache = await caches.open(STATIC_SHELL_CACHE);
      await shellCache.addAll(CORE_SHELL_URLS).catch(() => {});

      const courseCache = await caches.open(COURSE_PACKS_CACHE);
      await courseCache.addAll(COURSE_20594_PACK_URLS).catch(() => {});

      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !key.startsWith(CACHE_VERSION))
          .map((oldKey) => caches.delete(oldKey))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 1. בקשות ל-Supabase (לידרבורד, חברים, דו-קרב): אל תשמור במטמון סטטי (מטופל ע"י Dexie Outbox)
  if (url.hostname.endsWith('supabase.co')) {
    return;
  }

  // 2. חבילות קורסים ב-JSON (.quest.json, .deck.json, .bank.json, .manifest.json): Stale-While-Revalidate
  if (
    url.pathname.includes('/courses/') ||
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.svg')
  ) {
    event.respondWith(staleWhileRevalidate(request, COURSE_PACKS_CACHE));
    return;
  }

  // 3. ספריות CDN (KaTeX, Tailwind, Lucide, Google Fonts Heebo): Cache-First מהיר
  if (
    url.hostname.includes('jsdelivr.net') ||
    url.hostname.includes('unpkg.com') ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('tailwindcss.com')
  ) {
    event.respondWith(cacheFirst(request, CDN_ASSETS_CACHE));
    return;
  }

  // 4. ניווט ומעטפת האפליקציה: Cache-First עם Fallback ל-index.html (SPA Routing)
  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const netRes = await fetch(request);
        if (netRes && netRes.status === 200) {
          const shellCache = await caches.open(STATIC_SHELL_CACHE);
          shellCache.put(request, netRes.clone());
        }
        return netRes;
      } catch (err) {
        if (request.mode === 'navigate') {
          return caches.match('/index.html');
        }
        throw err;
      }
    })()
  );
});

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  const networkPromise = fetch(request)
    .then((networkResponse) => {
      if (networkResponse && networkResponse.status === 200) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => cachedResponse);

  return cachedResponse || networkPromise;
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.status === 200) {
    cache.put(request, response.clone());
  }
  return response;
}

// טיפול בלחיצה על התראת Streak או חזרת FSRS יומית באנדרואיד
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/?course=20594_os&view=daily-review';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
