// Keeps the app itself on the device, so Wau opens at once and without a signal. Nothing of the person's is ever kept here: /api is always left alone.
const NAME = 'wau-{{BUILD}}', FILES = {{FILES}};
addEventListener('install', (e) => { e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())); });
addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('wau-') && k !== NAME).map((k) => caches.delete(k)))).then(() => clients.claim())); });
addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(caches.open(NAME).then((c) => c.match(e.request.mode === 'navigate' ? '/' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
