// Service worker بسيط: يخزّن ملفات الواجهة فقط، ولا يلمس البث الصوتي
const CACHE = "quran-radio-v1";
const FILES = ["./", "./index.html", "./stations.js", "./manifest.json", "./icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // روابط البث تمر مباشرة
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
