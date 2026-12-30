/* Iconlode Dimensions offline shell. Bump CACHE_VERSION when runtime files change. */
const CACHE_VERSION = 'iconlode-dimensions-v3';
const APP_SHELL = [
  './index.html',
  './styles.css',
  './app.js',
  './data/icons.json',
  './licenses/feather-mit.txt',
  './icons/feather/activity.svg',
  './icons/feather/airplay.svg',
  './icons/feather/alert-circle.svg',
  './icons/feather/briefcase.svg',
  './icons/feather/bar-chart.svg',
  './icons/feather/camera.svg',
  './icons/feather/credit-card.svg',
  './icons/feather/code.svg',
  './icons/feather/compass.svg',
  './icons/feather/database.svg',
  './icons/feather/download.svg',
  './icons/feather/film.svg',
  './icons/feather/git-branch.svg',
  './icons/feather/image.svg',
  './icons/feather/layers.svg',
  './icons/feather/monitor.svg',
  './icons/feather/moon.svg',
  './icons/feather/pen-tool.svg',
  './icons/feather/play.svg',
  './icons/feather/sun.svg',
  './icons/feather/target.svg',
  './icons/feather/terminal.svg',
  './icons/feather/cloud.svg',
  './icons/feather/cpu.svg',
  './icons/feather/star.svg',
  './icons/feather/heart.svg',
  './icons/feather/zap.svg',
  './icons/feather/globe.svg',
].map((path) => new URL(path, self.registration.scope).href);
const INDEX_URL = new URL('./index.html', self.registration.scope).href;
const MANIFEST_URL = new URL('./data/icons.json', self.registration.scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('iconlode-dimensions-') && key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Only same-origin GET requests are cached; external links stay untouched.
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      networkFirst(request, CACHE_VERSION).catch(async () => {
        const cache = await caches.open(CACHE_VERSION);
        return (await cache.match(INDEX_URL)) || new Response('Iconlode Dimensions is offline and the app shell is not cached yet.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }),
    );
    return;
  }

  if (request.url === MANIFEST_URL) {
    event.respondWith(networkFirst(request, CACHE_VERSION));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) {
        return caches.open(CACHE_VERSION).then((cache) => cache.put(request, response.clone())).then(() => response);
      }
      return response;
    })),
  );
});
