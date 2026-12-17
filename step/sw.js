/* STEP coach service worker: offline shell + daily reminder push */
const V = 'step-v1';
const FILES = ['./', 'index.html', 'app.css', 'fonts.css', 'manifest.json', '../config.js',
  'data/core.js', 'data/phase1.js', 'data/phase2.js', 'data/phase3.js', 'data/bank.js', 'data/extra.js',
  'js/core.js', 'js/player.js', 'js/mock.js', 'js/screens.js',
  'icon-180.png', 'icon-192.png', 'icon-512.png', 'reminder.ics',
  'fonts/plex-arabic-400.woff2', 'fonts/plex-arabic-500.woff2', 'fonts/plex-arabic-600.woff2', 'fonts/plex-arabic-700.woff2',
  'fonts/plex-latin-400.woff2', 'fonts/plex-latin-500.woff2', 'fonts/plex-latin-600.woff2', 'fonts/plex-latin-700.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('step-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* network first for the app files so updates land, cache when offline */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {body: e.data && e.data.text()}; }
  e.waitUntil(self.registration.showNotification(d.title || 'مدرّب STEP', {
    body: d.body || 'حان وقت درس STEP اليوم. خصص 30 دقيقة لمستقبلك، وواصل طريقك نحو 90+.',
    icon: 'icon-192.png', badge: 'icon-192.png', tag: 'daily', data: {url: './'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => {
    for (const c of cs) if (c.url.includes('/step/')) return c.focus();
    return self.clients.openWindow('./');
  }));
});
