// Gioco offline. Cambia VERSIONE a ogni aggiornamento dei file.
const VERSIONE = 'sbam-volley-c9857b40b';
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // cancella solo le vecchie copie di questo gioco, non quelle di altri siti sullo stesso indirizzo
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sbam-volley-') && n !== VERSIONE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(VERSIONE).then(c => c.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => c.match('index.html')))));
});
