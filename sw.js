// 내가 그린 기린 그림 — 인터넷 없이 실행하기 위한 서비스워커
// my-giraffe-drawing.html 을 고치면 VERSION 값을 올려 주세요. (예: giraffe-v1.0 → giraffe-v1.1)
const VERSION = 'giraffe-v1.0';
const FILES = ['./', './index.html', './my-giraffe-drawing.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 인터넷이 되면 최신 파일을 받고, 안 되면 저장해 둔 파일로 실행
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })
      .then(r => r || caches.match('./my-giraffe-drawing.html')))
  );
});
