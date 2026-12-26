/* New World Rulez – offline spielbar. Bei jedem Update VERSION erhöhen.
   Große Dateien tragen eine Prüfsumme im Namen: Ändert sie sich nicht, wird nichts neu geladen. */
const VERSION = '0.10.0';
const CACHE = 'etage14';
const FEST = ["figuren.js?v=8fab4b4c", "ton.js?v=68c612ce", "schrift.css?v=58886cd0"];
const FRISCH = ['./', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const voll = u => new URL(u, self.registration.scope).href;

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  for (const u of FEST) if (!(await c.match(voll(u)))) await c.add(voll(u));
  await Promise.all(FRISCH.map(u => c.add(new Request(voll(u), { cache: 'reload' }))));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), gut = new Set([...FEST, ...FRISCH].map(voll));
  for (const r of await c.keys()) if (!gut.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    /* Seite: zuerst frisch aus dem Netz, ohne Netz die gespeicherte */
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const a = await fetch(r);
        if (!a.ok) throw 0;
        c.put(voll('./'), a.clone());
        return a;
      } catch (_) { return (await c.match(voll('./'))) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => (await (await caches.open(CACHE)).match(r)) || fetch(r))());
});
