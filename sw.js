const CACHE_NAME = 'toeic-sprint-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css?v=3',
  './icons/icon.svg',
  './js/data-vocab.js',
  './js/data-grammar.js',
  './js/scenes.js',
  './js/data-listening.js',
  './js/data-reading.js',
  './js/store.js',
  './js/speech.js?v=3',
  './js/app.js?v=3'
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
