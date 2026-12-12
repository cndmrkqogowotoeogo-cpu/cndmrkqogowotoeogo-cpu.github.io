const CACHE_NAME = 'hamza-media-shell-v2';
const CORE = ['/', '/index.html', '/video.html', '/ai.html', '/offline.html', '/manifest.webmanifest', '/icon.svg'];
const MAX_PAGES = 30;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE.map(async url => {
      try { await cache.add(new Request(url, {cache: 'reload'})); } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('hamza-media-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function trimPages(cache) {
  const keys = await cache.keys();
  const pages = keys.filter(request => request.mode === 'navigate' || new URL(request.url).pathname.endsWith('.html'));
  if (pages.length > MAX_PAGES) {
    await Promise.all(pages.slice(0, pages.length - MAX_PAGES).map(request => cache.delete(request)));
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.mp4') || url.pathname.endsWith('.webm') || url.pathname.endsWith('.m3u8')) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          await cache.put(request, response.clone());
          await trimPages(cache);
        }
        return response;
      } catch (_) {
        return (await cache.match(request)) || (await cache.match('/offline.html')) || (await cache.match('/'));
      }
    })());
    return;
  }

  if (url.pathname.startsWith('/assets/') || /\.(css|js|svg|png|jpg|jpeg|webp|woff2?)$/i.test(url.pathname) || url.pathname === '/manifest.webmanifest') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) await cache.put(request, response.clone());
        return response;
      } catch (_) {
        return new Response('', {status: 504, statusText: 'Offline'});
      }
    })());
  }
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
