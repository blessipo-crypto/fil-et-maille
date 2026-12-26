/* Fil & Maille — service worker
   Objectif : après une première visite en https (ou localhost),
   l'application s'ouvre et fonctionne hors-ligne.
   Les appels API (YouTube, Gemini, Ravelry) ne sont jamais mis en cache :
   ils contiennent les clés personnelles de l'utilisatrice ou de l'utilisateur. */

const CACHE_VERSION = 'fil-et-maille-v1.1.0';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg'
];

/* Hôtes de ressources statiques (polices, icônes, Tailwind CDN) :
   mis en cache au fil de l'eau pour le mode hors-ligne. */
const STATIC_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  /* Navigation : réseau d'abord (version fraîche), cache en secours hors-ligne. */
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }

  /* Ressources statiques du même domaine ou des CDN connus :
     cache d'abord, réseau en arrière-plan pour rafraîchir. */
  if (isSameOrigin || STATIC_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.match(request, { ignoreSearch: false }).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
  /* Tout le reste (API avec clés personnelles, vidéos, recherches externes)
     passe directement par le réseau, sans cache. */
});
