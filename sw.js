/* 스웻로그 · SweatLog — Service Worker
 * 버전을 올리면 옛 캐시는 activate 단계에서 자동으로 정리된다.
 *  - HTML(문서 이동): network-first → 실패(오프라인) 시 캐시된 ./index.html
 *  - 아이콘·매니페스트: cache-first
 *  - 그 밖의 같은 출처 GET: network-first + 캐시 fallback
 */
const VERSION = 'sweatlog-v1-3-4';
const CACHE_PREFIX = 'sweatlog-';
const CACHE_NAME = VERSION; // 'sweatlog-v1-3-4'
const OFFLINE_URL = './index.html';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // 하나씩 넣어서 파일 하나가 실패해도 설치는 계속되게 한다.
    await Promise.all(PRECACHE_URLS.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && res.ok) await cache.put(url, res.clone());
      } catch (_) { /* ignore */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

function isHtmlRequest(request, url) {
  return request.mode === 'navigate' ||
    request.destination === 'document' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html');
}

function isIconOrManifest(url) {
  return /\.(png|ico|svg|webmanifest)$/i.test(url.pathname);
}

async function networkFirstHtml(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetch(request);
    if (res && res.ok) await cache.put(OFFLINE_URL, res.clone());
    return res;
  } catch (_) {
    const cached = await cache.match(OFFLINE_URL);
    if (cached) return cached;
    return new Response('오프라인 상태입니다. 연결 후 다시 열어 주세요.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const res = await fetch(request);
  if (res && res.ok) await cache.put(request, res.clone());
  return res;
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetch(request);
    if (res && res.ok) await cache.put(request, res.clone());
    return res;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // 이 서비스 워커의 범위(/sweatlog/) 안에서만 동작한다.
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;
  // sw.js 자체는 브라우저가 직접 받아 업데이트를 확인하게 둔다.
  if (url.pathname.endsWith('/sw.js')) return;

  if (isHtmlRequest(request, url)) {
    event.respondWith(networkFirstHtml(request));
    return;
  }
  if (isIconOrManifest(url)) {
    event.respondWith(cacheFirst(request).catch(() => Response.error()));
    return;
  }
  event.respondWith(networkFirst(request).catch(() => Response.error()));
});
