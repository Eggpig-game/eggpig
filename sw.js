const CACHE_NAME = 'eggpig-kitchen-v3';
const ASSETS = [
  './',
  './index.html',
  './game.html',
  './manifest.json',
  './eggpig.jpg',
  './fail_boom.gif',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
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

// Documents (navigation / .html) and games/ files go to the network first so new
// games and updates show up right away. Other static assets stay cache-first.
function isNetworkFirst(request) {
  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return false;
  }
  if (url.origin !== self.location.origin) return false;
  const path = url.pathname;
  if (request.mode === 'navigate') return true;
  if (path.endsWith('/') || path.endsWith('.html')) return true;
  if (path.endsWith('/sw.js')) return true;
  return path.indexOf('/games/') !== -1;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const request = event.request;

  if (isNetworkFirst(request)) {
    event.respondWith(
      fetch(request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return res;
      }).catch(() =>
        caches.match(request).then((cached) => cached || caches.match('./index.html'))
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
