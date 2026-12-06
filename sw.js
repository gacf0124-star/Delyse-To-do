/* Delyse Day – service worker. Đổi VERSION mỗi lần cập nhật để app hiện nút "Cập nhật". */
const VERSION = 'delyse-day-1.3.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './a/180.png', './a/192.png', './a/512.png', './a/m512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { caches.open(VERSION).then(c => c.put('./index.html', res.clone())); return res; }).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); } return res; })));
});
