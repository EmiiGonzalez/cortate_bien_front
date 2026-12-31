/// <reference lib="webworker" />
import { CacheFirst } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';

declare const self: ServiceWorkerGlobalScope & { __WB_MANIFEST: { url: string; revision: string | null }[] };

void self.skipWaiting();
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
if (import.meta.env.PROD) registerRoute(new NavigationRoute(createHandlerBoundToURL('/index.html')));
// Las fotos subidas nunca cambian de contenido.
registerRoute(
  ({ url }) => url.pathname.startsWith('/uploads/'),
  new CacheFirst({ cacheName: 'fotos', plugins: [new ExpirationPlugin({ maxEntries: 120, maxAgeSeconds: 30 * 86_400 })] }),
);

interface AvisoPush {
  notification?: { title?: string; body?: string };
  data?: { ruta?: string };
}

self.addEventListener('push', (e) => {
  const { notification: n, data } = (e.data?.json() ?? {}) as AvisoPush;
  if (!n?.title) return;
  e.waitUntil(
    self.registration.showNotification(n.title, {
      body: n.body,
      icon: '/192x192.png',
      badge: '/192x192.png',
      data: data?.ruta ?? '/',
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data as string, self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(async (ventanas) => {
      const abierta = ventanas[0];
      if (!abierta) return self.clients.openWindow(url);
      await abierta.focus();
      return abierta.navigate(url);
    }),
  );
});
