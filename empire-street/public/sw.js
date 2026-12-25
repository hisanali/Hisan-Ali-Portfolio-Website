// Offline support: the app shell is fetched network-first (so updates arrive immediately)
// and hashed build assets are served cache-first.
const CACHE = 'empire-street-v1';
const SHELL = ['./', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './title/logo.svg', './title/evening.webp', './title/evening-tall.webp',
  './ride/street.webp', './ride/hills.webp', './ride/bus.webp', './ride/hedge.webp'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('empire-street-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  const store = (res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  };
  if (url.pathname.includes('/assets/')) {
    event.respondWith(caches.match(req).then((hit) => hit ?? fetch(req).then(store)));
  } else {
    event.respondWith(fetch(req).then(store).catch(() => caches.match(req).then((hit) => hit ?? caches.match('./'))));
  }
});
