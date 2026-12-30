// gioca anche senza rete; la pagina si aggiorna da sola quando c'e' una versione nuova. I salvataggi non passano di qui.
// pagina e gioco in copia sono sempre della stessa versione: si cambiano insieme, solo quando la nuova e' arrivata tutta
const V='aso-0f6ff5442b-a61fc1',F=['./','gioco-0f6ff5442b.js','sigla.mp3','apertura.mp3','manifest.webmanifest','icona-192.png','icona-180.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('aso-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')e.respondWith(fetch(r).catch(()=>caches.open(V).then(c=>c.match('./'))));
 else e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
