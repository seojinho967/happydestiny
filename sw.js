/* 오프라인 실행용 캐시. 파일을 고치면 버전 이름을 바꾼다. */
const V = 'saju-2.6.0-1', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'js/engine.js', 'js/text.js', 'js/more.js', 'js/nature.js', 'js/sipsung.js', 'js/report.js', 'js/ziwei.js', 'js/yuk.js', 'js/export.js', 'js/app.js', 'lib/manseryeok.js', 'lib/iztro.min.js', 'lib/fonts.js', 'lib/docx.iife.js', 'lib/pdfmake.min.js'];
addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => skipWaiting())); });
addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())); });
addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
