// Ancienne adresse : ce service worker efface ses caches, se désinstalle et recharge les pages ouvertes,
// qui affichent alors la redirection vers clemaths.fr.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
