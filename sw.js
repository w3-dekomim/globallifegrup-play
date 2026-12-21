// Global Life Play v5.0.0 — Hafif Çevrimdışı PWA Service Worker
// Yalnızca kendi kökenimizdeki (same-origin) çekirdek kabuğu ve 25 yerleşik/MIT oyunu önbelleğe alır.
const CACHE = "glg-play-v5.0.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=5.0.0",
  "./config.js?v=5.0.0",
  "./icons.js?v=5.0.0",
  "./catalog.js?v=5.0.0",
  "./games.js?v=5.0.0",
  "./games-arcade.js?v=5.0.0",
  "./games-puzzle.js?v=5.0.0",
  "./games-multi.js?v=5.0.0",
  "./games-creative.js?v=5.0.0",
  "./games-mit.js?v=5.0.0",
  "./games-v5.js?v=5.0.0",
  "./app.js?v=5.0.0",
  "./v5-features.js?v=5.0.0",
  "./favicon.svg?v=5.0.0",
  "./banner-bg.webp?v=5.0.0",
  "./mascot-duo.webp?v=5.0.0",
  "./manifest.json",
  "./mit-underrun.html",
  "./mit-radius-raid.html",
  "./mit-2048.html",
  "./mit-tetris.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match("./index.html")))
    );
    return;
  }

  if (url.pathname.endsWith("gm-catalog.json")) {
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const network = fetch(req).then((res) => {
            if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
            return res;
          }).catch(() => cached);
          return cached || network;
        })
      )
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
