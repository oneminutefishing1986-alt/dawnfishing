/* ═══════════════════════════════════════════════════════════════
   새벽출조 v3 · Service Worker (오프라인 앱 셸 캐시)
   - 같은 주소(동일 출처) HTML/CSS/JS/manifest 는 네트워크 우선(실패·오프라인 시 캐시 폴백)
   - 이미지·아이콘은 캐시 우선(없으면 네트워크 → 캐시 저장)
   - 외부 API(Open-Meteo) · 지도 타일 · Leaflet CDN 은 건드리지 않아요
   ═══════════════════════════════════════════════════════════════ */
var CACHE_NAME = 'dawnfishing-v3.0.1';
var ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/config.js',
  './js/util.js',
  './js/data/species.js',
  './js/data/guides.js',
  './js/data/points.js',
  './js/data/videos.js',
  './js/modules/weather_tide.js',
  './js/modules/map.js',
  './js/modules/log_badges.js',
  './js/modules/tools.js',
  './js/modules/game.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
var CACHE_FIRST_RE = /\.(png|jpe?g|webp|gif|svg|ico|woff2?)$/i;

function isCacheFirst(req, url){
  if (req.destination === 'image') return true;
  return CACHE_FIRST_RE.test(url.pathname);
}
function putCopy(req, res){
  if (!res || !res.ok || res.type !== 'basic') return Promise.resolve();
  var copy = res.clone();
  var indexCopy = (req.mode === 'navigate') ? res.clone() : null;
  return caches.open(CACHE_NAME).then(function(cache){
    var jobs = [cache.put(req, copy)];
    if (indexCopy) jobs.push(cache.put('./index.html', indexCopy));
    return Promise.all(jobs);
  });
}

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(ASSETS);
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE_NAME; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event){
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; /* 외부 API·타일·CDN은 네트워크 직접 */

  /* 이미지·아이콘: 캐시 우선 */
  if (isCacheFirst(req, url)){
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function(hit){
        if (hit) return hit;
        return fetch(req).then(function(res){
          event.waitUntil(putCopy(req, res));
          return res;
        }).catch(function(){
          return new Response('', { status: 504, statusText: 'offline' });
        });
      })
    );
    return;
  }

  /* HTML/CSS/JS/manifest 등 앱 셸: 네트워크 우선, 실패(오프라인) 시 캐시 폴백 */
  event.respondWith(
    fetch(req).then(function(res){
      event.waitUntil(putCopy(req, res));
      return res;
    }).catch(function(){
      return caches.match(req, { ignoreSearch: true }).then(function(hit){
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html').then(function(fb){ return fb || new Response('', { status: 504, statusText: 'offline' }); });
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
