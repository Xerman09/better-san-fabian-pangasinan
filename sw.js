'use strict';

const CACHE_VERSION = 'bettersanfabian-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './offline.html',
  './assets/css/styles.css',
  './assets/css/ui-enhancements.css',
  './assets/images/logo/logo-wordmark.svg',
  './assets/images/logo/favicon.svg',
  './data/sanfabian-pangasinan-barangays-map.json',
  './data/sanfabian-pangasinan-gis.json',
  './data/news-headlines.json',
  './data/advisories.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then(cached => cached || caches.match('./offline.html'))
      )
  );
});
