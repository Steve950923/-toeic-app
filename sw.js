const CACHE_NAME = 'toeic-sprint-v21';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css?v=21',
  './icons/icon-512.png',
  './icons/icon-512.png?v=8',
  './icons/icon-192.png',
  './icons/icon-192.png?v=8',
  './icons/icon-192.png?v=9',
  './icons/apple-touch-icon.png',
  './icons/apple-touch-icon.png?v=9',
  './icons/favicon-64.png',
  './icons/favicon-64.png?v=9',
  './js/data-vocab.js',
  './js/data-vocab-extra.js?v=18',
  './js/data-grammar.js',
  './js/data-grammar-extra.js?v=18',
  './js/scenes.js',
  './js/data-listening.js',
  './js/data-listening-extra.js?v=18',
  './js/data-reading.js',
  './js/data-reading-extra.js?v=18',
  './js/store.js?v=21',
  './js/cloud.js?v=10',
  './js/speech.js?v=10',
  './js/app.js?v=21'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first so updates take effect immediately, with offline cache fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
  );
});
