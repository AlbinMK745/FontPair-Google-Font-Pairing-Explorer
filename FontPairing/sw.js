const CACHE_NAME = 'fontpair-v1';
const ASSETS = [
  './',
  './index.html',
  './css/tokens.css',
  './css/reset.css',
  './css/header.css',
  './css/filters.css',
  './css/cards.css',
  './css/components.css',
  './css/modals.css',
  './css/features.css',
  './css/new-features.css',
  './css/animations.css',
  './css/responsive.css',
  './js/fonts-db.js',
  './js/pairing-engine.js',
  './js/state.js',
  './js/utils.js',
  './js/export.js',
  './js/type-scale.js',
  './js/similar.js',
  './js/recently-viewed.js',
  './js/font-detect.js',
  './js/persistence.js',
  './js/filters.js',
  './js/renderer.js',
  './js/events.js',
  './app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
