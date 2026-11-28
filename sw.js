// Offline support: network first, cache as fallback
const CACHE = "studyflow-v1";
const FILES = [
  "./",
  "index.html",
  "css/style.css",
  "css/theme.css",
  "css/pro.css",
  "css/extra.css",
  "js/script.js",
  "js/dashboard.js",
  "js/extra.js",
  "manifest.json",
  "assets/icon.svg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
