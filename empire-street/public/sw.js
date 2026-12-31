// Offline support: the app shell is fetched network-first (so updates arrive immediately)
// and hashed build assets are served cache-first.
const CACHE = 'empire-street-v1';
const SHELL = ['./', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './title/logo.svg', './title/friends.webp', './title/friends-tall.webp', './title/friends-glow.webp', './title/friends-mid.webp', './title/friends-mid-glow.webp',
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

// A game file that fails on the way is asked for again before the page hears of it.
const again = (req, waits = [300, 1200]) => fetch(req).catch((err) => {
  if (!waits.length) throw err;
  return new Promise((done) => setTimeout(done, waits[0])).then(() => again(req, waits.slice(1)));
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
    event.respondWith(caches.match(req).then((hit) => hit ?? again(req).then(store)));
  } else {
    event.respondWith(fetch(req).then(store).catch(() => caches.match(req).then((hit) => hit ?? caches.match('./'))));
  }
});
