const CACHE_NAME = 'tazocin-app-v1';
const urlsToCache = [
    './',
    './index.html',
    './tazocin.html',
    './vancomicina.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

// Installa il service worker e salva i file in cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Usa i file in cache quando sei offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Ritorna la cache se esiste, altrimenti fai la richiesta di rete
                return response || fetch(event.request);
            })
    );
});