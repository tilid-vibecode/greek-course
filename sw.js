/* Хранит всё приложение на устройстве. Версию и список файлов подставляет сборка (vite.config.ts). */
const CACHE = 'greek-course-90c9b2e5bede';
const FILES = ["./","./OFL.txt","./gentium-plus-greek-400-normal-sKuwdKZf.woff2","./gentium-plus-greek-ext-400-normal-DID1gzPK.woff2","./icon-180.png","./icon-192.png","./icon-512.png","./index-B1QK1AC3.css","./index-W5qzBKwc.js","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  // reload: новая версия не должна собраться из старых файлов в кеше браузера.
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('greek-course-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? './' : request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(key)).then((hit) => hit ?? fetch(request)));
});
