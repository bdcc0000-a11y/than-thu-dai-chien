/* Thần Thú Đại Chiến — PWA service worker (pwa-0101)
   - index / file game chính: network-first (luôn lấy bản mới khi có mạng,
     mất mạng mới dùng bản đã lưu) -> cập nhật game không bị kẹt bản cũ.
   - asset tĩnh (ảnh, âm thanh, font): dùng bản đã lưu cho nhanh,
     đồng thời tải bản mới ở nền để lần sau cập nhật.
   - Không đụng localStorage nên save của người chơi giữ nguyên. */
const CACHE = 'than-thu-pwa-v1-0101';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './icon-180.png',
  './assets/menu-bg-portrait.webp',
  './assets/menu-bg.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('than-thu-pwa-') && k !== CACHE)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isMainFile(url, request) {
  return request.mode === 'navigate'
    || url.pathname.endsWith('/')
    || /\.(?:html?|webmanifest|json)$/i.test(url.pathname);
}

function isStaticAsset(url) {
  return /\.(?:webp|png|jpe?g|gif|svg|ico|mp3|wav|ogg|m4a|woff2?|ttf)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.headers.has('range')) return;

  if (isStaticAsset(url)) {
    // Cache-first + làm mới ở nền (stale-while-revalidate).
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const cached = await cache.match(request, { ignoreSearch: true });
        const network = fetch(request).then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            cache.put(request, res.clone());
          }
          return res;
        }).catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  if (isMainFile(url, request)) {
    // Network-first: bản mới nhất trước, mất mạng dùng bản đã lưu.
    event.respondWith(
      fetch(request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return res;
      }).catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (request.mode === 'navigate') {
          const index = await caches.match('./index.html', { ignoreSearch: true });
          if (index) return index;
        }
        throw new Error('offline');
      })
    );
    return;
  }

  // Còn lại: network-first, dự phòng cache.
  event.respondWith(
    fetch(request).catch(() => caches.match(request, { ignoreSearch: true }))
  );
});
