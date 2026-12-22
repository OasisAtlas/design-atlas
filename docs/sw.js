// This cache is scoped to this Pages project, even on shared github.io hosts.
const prefix = "design-atlas:" + self.registration.scope + ":";
const cacheName = prefix + "5ccf63b3fe569530";
const files = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./guides.js",
  "./guides.css",
  "./specs.js",
  "./atlas-data.js",
  "./markdown.js",
  "./LICENSE-VoltAgent.txt",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(files))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || !url.href.startsWith(self.registration.scope)) return;
  // Navigations can include the active preview route, e.g. #preview/arc.
  url.hash = "";
  url.search = "";
  const path = url.href.slice(self.registration.scope.length);
  const key = "./" + path;
  if (!files.includes(key)) return;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const cached = await cache.match(key);
      return cached || fetch(event.request);
    }),
  );
});
