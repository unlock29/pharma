const CACHE_NAME = "pharmacards-v9";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-512.png",
  "./data/registry.js",
  "./data/infectious.js",
  "./data/endocrine.js",
  "./data/rheumatology.js",
  "./data/heme_onc.js",
  "./data/gi.js",
  "./data/pulmonary.js",
  "./data/autacoids.js",
  "./data/anesthetics.js",
  "./data/cardio.js",
  "./data/ans.js",
  "./data/cns.js",
  "./data/toxicology.js",
  "./data/compendium.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
