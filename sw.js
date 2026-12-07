// Service worker : l'appli marche hors connexion.
// __VERSION__ est remplacé à chaque déploiement, ce qui force la mise à jour du cache.
const CACHE = 'inde-__VERSION__';
const FILES = [
  './', 'index.html', 'style.css', 'app.js', 'data.js', 'version.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'icons/cam-a7s3.png', 'icons/cam-iphone.png',
  'fonts/im-fell-english-sc-latin-400-normal.woff2',
  'fonts/im-fell-english-latin-400-normal.woff2',
  'fonts/im-fell-english-latin-400-italic.woff2',
  'fonts/instrument-sans-latin-400-normal.woff2',
  'fonts/instrument-sans-latin-600-normal.woff2',
  'docs/carnet-voyage-trophee-2026.pdf',
  'docs/programme-trophee-2026-def.pdf',
  'docs/liste-materiel-tournage.pdf'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  // La page de dépôt des voyageurs (/depot/) ne fait pas partie de l'appli hors connexion.
  if (path.includes('/depot/')) return;
  const page = req.mode === 'navigate' && (path.endsWith('/') || path.endsWith('/index.html'));
  if (page) {
    e.respondWith(caches.match('index.html').then((r) => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
