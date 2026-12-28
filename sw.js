/* ============================================================================
   MK2B DESK — SERVICE WORKER (PWA GITHUB PAGES + SMART API BYPASS)
   ============================================================================ */
const CACHE_NAME = 'mk2b-desk-static-v3';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Domain API yang WAJIB network-only agar data Firebase & GAS selalu segar
const API_BYPASS_HOSTS = [
  'script.google.com',
  'script.googleusercontent.com',
  'googleapis.com',
  'firestore.googleapis.com',
  'firebaseio.com',
  'supabase.co'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Bypass cache untuk seluruh panggilan API live (Firebase, GAS, Google APIs)
  if (API_BYPASS_HOSTS.some(host => url.hostname.includes(host))) {
    event.respondWith(fetch(req));
    return;
  }

  // Network-first untuk HTML/JS/CSS agar update terbaru cepat masuk, fallback ke cache saat offline
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then(cached => cached || caches.match('./index.html')))
  );
});
