// La demo si è spostata in /magazzino-esterno-demo/: toglie la copia salvata e porta le pagine aperte al nuovo indirizzo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('dolciaria-demo:')) await caches.delete(n);
  await self.clients.claim();
  const pagine = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  for (const w of pagine) w.navigate('/magazzino-esterno-demo/').catch(() => {});
})()));
