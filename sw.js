/* Guarda la app en el aparato para que funcione sin conexión. */
const V = 'calma-888b322d47', F = ["index.html", "app.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png", "fuentes/dm-sans-latin-400-normal.woff2", "fuentes/dm-sans-latin-500-normal.woff2", "fuentes/dm-sans-latin-600-normal.woff2", "fuentes/cormorant-garamond-latin-500-normal.woff2", "fuentes/cormorant-garamond-latin-600-normal.woff2", "fuentes/cormorant-garamond-latin-500-italic.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(x => new Request(x, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('calma-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request.url, {cache: 'no-store'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put('index.html', c)); } return r; }).catch(() => caches.match('index.html')));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
