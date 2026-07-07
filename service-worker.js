/* ==========================================================================
   SPITI SHOPKEEPER - PROGRESSIVE WEB APP SERVICE WORKER
   ========================================================================== */

const CACHE_NAME = 'spiti-pos-cache-v4';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg'
];

// Install Event - Pre-cache all static dependencies
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Pre-caching local system assets...');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Clean up stale legacy caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Clearing stale cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Serve offline-first cache resources with network fallback
self.addEventListener('fetch', (event) => {
  // Only handle GET requests - let POST/other methods pass through untouched
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Serve immediately from offline cache!
          return cachedResponse;
        }

        // Network fallback
        return fetch(event.request).then((networkResponse) => {
          // If request is valid, clone and write to cache for future requests
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch((err) => {
          console.error('[Service Worker] Fetch failed offline:', err);
          // Could return a custom offline page here if wanted
        });
      })
  );
});
