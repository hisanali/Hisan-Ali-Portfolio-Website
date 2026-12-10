// This worker's scope is limited to /admin/. It never intercepts page or data requests.
export const visitWorker = `
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data?.json() || {}; } catch {}
  const test = data.kind === 'test';
  event.waitUntil(self.registration.showNotification(test ? 'Visit alerts are working' : 'New website visit', {
    body: test ? 'This device can receive live activity alerts.' : 'Someone opened hisanali.com. Tap to see live activity.',
    icon: '/insights/admin-192.png',
    tag: test ? 'visit-alert-test' : 'visit-' + (data.id || Date.now())
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const live = new URL('/admin/?view=report&report=live', self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const page of windows) {
      if (!page.url.startsWith(self.location.origin + '/admin/')) continue;
      try {
        const target = page.url === live ? page : await page.navigate(live);
        if (target) { await target.focus(); return; }
      } catch {}
    }
    await self.clients.openWindow(live);
  })());
});
`;
