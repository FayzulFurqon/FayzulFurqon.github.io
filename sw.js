// Fayzul-Furqon service worker
// MATN YANGILANGANDA: faqat VERSION qiymatini o'zgartiring
const VERSION = '2026.12.21-9';
const CACHE = 'ff-' + VERSION;
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "data/index.json", "data/meta.json", "data/xatm.json", "data/muqaddima.json", "img/ustoz.jpg", "data/1.json", "data/2.json", "data/3.json", "data/4.json", "data/5.json", "data/6.json", "data/7.json", "data/8.json", "data/9.json", "data/10.json", "data/11.json", "data/12.json", "data/13.json", "data/14.json", "data/15.json", "data/16.json", "data/17.json", "data/18.json", "data/19.json", "data/20.json", "data/21.json", "data/22.json", "data/23.json", "data/24.json", "data/25.json", "data/26.json", "data/27.json", "data/28.json", "data/29.json", "data/30.json", "data/31.json", "data/32.json", "data/33.json", "data/34.json", "data/35.json", "data/36.json", "data/37.json", "data/38.json", "data/39.json", "data/40.json", "data/41.json", "data/42.json", "data/43.json", "data/44.json", "data/45.json", "data/46.json", "data/47.json", "data/48.json", "data/49.json", "data/50.json", "data/51.json", "data/52.json", "data/53.json", "data/54.json", "data/55.json", "data/56.json", "data/57.json", "data/58.json", "data/59.json", "data/60.json", "data/61.json", "data/62.json", "data/63.json", "data/64.json", "data/65.json", "data/66.json", "data/67.json", "data/68.json", "data/69.json", "data/70.json", "data/71.json", "data/72.json", "data/73.json", "data/74.json", "data/75.json", "data/76.json", "data/77.json", "data/78.json", "data/79.json", "data/80.json", "data/81.json", "data/82.json", "data/83.json", "data/84.json", "data/85.json", "data/86.json", "data/87.json", "data/88.json", "data/89.json", "data/90.json", "data/91.json", "data/92.json", "data/93.json", "data/94.json", "data/95.json", "data/96.json", "data/97.json", "data/98.json", "data/99.json", "data/100.json", "data/101.json", "data/102.json", "data/103.json", "data/104.json", "data/105.json", "data/106.json", "data/107.json", "data/108.json", "data/109.json", "data/110.json", "data/111.json", "data/112.json", "data/113.json", "data/114.json"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ff-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'ver' && e.source) e.source.postMessage({ver: VERSION}); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => c.match('index.html')))));
});
