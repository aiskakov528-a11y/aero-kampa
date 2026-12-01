/* Автоматически создано scripts/make-sw.mjs */
const CACHE = 'aero-kampa-cef859e72b7d';
const FILES = [
 "./",
 "assets/bayraktar-JYhKC-kd.jpg",
 "assets/esm-BqLiCQHw.js",
 "assets/esm-Bt1PXs4S.js",
 "assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff",
 "assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2",
 "assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff",
 "assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2",
 "assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff",
 "assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2",
 "assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff",
 "assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2",
 "assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2",
 "assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff",
 "assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff",
 "assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2",
 "assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2",
 "assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff",
 "assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff",
 "assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2",
 "assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2",
 "assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff",
 "assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2",
 "assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff",
 "assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff",
 "assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2",
 "assets/index-C9xCkdyI.css",
 "assets/index-DQSeT27z.js",
 "assets/jszip.min-nEeAeB0x.js",
 "assets/web-BQoh9yln.js",
 "assets/web-CGtjkNev.js",
 "icon-192.png",
 "icon-512.png",
 "index.html",
 "manifest.webmanifest"
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))));
});
