// Service Worker for Sebbes Zoo PWA
const CACHE_NAME = 'sebbes-zoo-v1';
const urlsToCache = [
  '/fed24d-the-zoo-EmelieSonjaBoss/',
  '/fed24d-the-zoo-EmelieSonjaBoss/index.html',
  '/fed24d-the-zoo-EmelieSonjaBoss/manifest.json',
  '/fed24d-the-zoo-EmelieSonjaBoss/bucket.png',
  '/fed24d-the-zoo-EmelieSonjaBoss/caretaker.png',
  '/fed24d-the-zoo-EmelieSonjaBoss/fallback-img.png',
  '/fed24d-the-zoo-EmelieSonjaBoss/ambulance.png',
  '/fed24d-the-zoo-EmelieSonjaBoss/caretaker-sad.png'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache).catch(error => {
          // If some resources fail to cache, continue with the ones that succeeded
          console.warn('Some resources failed to cache:', error);
        });
      })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
      .catch(() => {
        // If both cache and network fail, return a fallback response
        if (event.request.destination === 'image') {
          return caches.match('/fed24d-the-zoo-EmelieSonjaBoss/fallback-img.png');
        }
        return new Response('Network error occurred', { status: 503 });
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
