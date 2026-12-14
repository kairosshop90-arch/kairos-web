const CACHE = 'kairos-v2';
const ARCHIVOS = ['./', './index.html', './offline.html', './manifest.json', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => {
      return caches.match(e.request).then(res => res || caches.match('./offline.html'));
    })
  );
});
