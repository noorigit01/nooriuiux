// Enhanced Service Worker with precache, versioned cache cleanup, offline fallback
const CACHE = 'app-static-v2';
const RUNTIME = 'runtime-v1';
// Core assets (extend as needed)
const ASSETS = [
  'welcome.html',
  'gallery.html',
  'output.html',
  'editor.html',
  'design-system.css',
  'js/app-core.js',
  'manifest.webmanifest',
  'offline.html'
];

self.addEventListener('install', evt => {
  evt.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try { await cache.addAll(ASSETS); } catch(_) { /* ignore partial failures */ }
      self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', evt => {
  evt.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== CACHE && k !== RUNTIME).map(k => caches.delete(k)));
      clients.claim();
    })()
  );
});

// Network falling back to cache for navigation requests, cache-first for assets
self.addEventListener('fetch', evt => {
  if (evt.request.method !== 'GET') return;
  const url = new URL(evt.request.url);

  // Handle navigations (HTML pages)
  if (evt.request.mode === 'navigate') {
    evt.respondWith(
      (async () => {
        try {
          const res = await fetch(evt.request);
          const cache = await caches.open(RUNTIME);
          cache.put(evt.request, res.clone());
          return res;
        } catch (e) {
          // offline fallback
            const cache = await caches.open(CACHE);
            return (await cache.match('offline.html')) || Response.error();
        }
      })()
    );
    return;
  }

  // Cache-first for core assets
  const pathname = url.pathname.replace(/^\//,'');
  if (ASSETS.includes(pathname)) {
    evt.respondWith(
      caches.open(CACHE).then(async c => {
        const cached = await c.match(evt.request);
        if (cached) return cached;
        try { const res = await fetch(evt.request); c.put(evt.request, res.clone()); return res; } catch(_) { return cached || Promise.reject(_); }
      })
    );
    return;
  }
  // For other GET requests -> network falling back to cache (runtime caching)
  evt.respondWith(
    (async () => {
      const cache = await caches.open(RUNTIME);
      try {
        const res = await fetch(evt.request);
        if(res.ok && res.type === 'basic') cache.put(evt.request, res.clone());
        return res;
      } catch(_) {
        const cached = await cache.match(evt.request) || await caches.match(evt.request);
        if (cached) return cached;
        // last resort if it's an image, return a transparent placeholder
        if (evt.request.destination === 'image') {
          return new Response('', { headers: { 'Content-Type':'image/png' }});
        }
        throw _;
      }
    })()
  );
});
