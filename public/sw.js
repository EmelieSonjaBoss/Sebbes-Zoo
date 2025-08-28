// Service Worker for Sebbes Zoo PWA
const CACHE_NAME = 'sebbes-zoo-v1';
const BASE_PATH = '/fed24d-the-zoo-EmelieSonjaBoss';
const urlsToCache = [
  `${BASE_PATH}/`,
  `${BASE_PATH}/index.html`,
  `${BASE_PATH}/manifest.json`,
  `${BASE_PATH}/bucket.png`,
  `${BASE_PATH}/caretaker.png`,
  `${BASE_PATH}/fallback-img.png`,
  `${BASE_PATH}/ambulance.png`,
  `${BASE_PATH}/caretaker-sad.png`,
  `${BASE_PATH}/screenshot.jpg`
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
              .then((cache) => {
          return cache.addAll(urlsToCache);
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
      }
    )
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
