// This worker's scope is limited to /admin/. It never intercepts page or data requests.
export const visitWorker = `
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
const enquiryId = value => typeof value === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
const notices = {
  visit: ['New website visit','Someone opened hisanali.com. Tap to see live activity.'],
  enquiry: ['New website enquiry','Tap to open the enquiry in Admin.'],
  followup: ['Follow-up due','Tap to open the enquiry and its next action.'],
  test: ['Admin alerts are working','This device can receive Admin notifications.']
};
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data?.json() || {}; } catch {}
  const kind = Object.hasOwn(notices,data.kind) ? data.kind : 'visit';
  const [title,body] = notices[kind];
  event.waitUntil(self.registration.showNotification(title, {
    body, icon:'/insights/admin-192.png',
    tag:kind + '-' + (data.id || Date.now()) + (kind === 'followup' ? '-' + (data.due || '') : ''),
    data:{kind, id:enquiryId(data.id) ? data.id : null}
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const {kind,id} = event.notification.data || {};
  let path = '/admin/?view=report&report=live';
  if (kind === 'enquiry' || kind === 'followup') path = '/admin/?view=enquiries' + (enquiryId(id) ? '&receipt=' + id : '');
  if (kind === 'test') path = '/admin/?view=settings#visit-alerts';
  const destination = new URL(path, self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const page of windows) {
      const url = new URL(page.url);
      if (url.origin !== self.location.origin || (url.pathname !== '/admin' && !url.pathname.startsWith('/admin/'))) continue;
      try {
        const target = page.url === destination ? page : await page.navigate(destination);
        if (target) { await target.focus(); return; }
      } catch {}
    }
    await self.clients.openWindow(destination);
  })());
});
`;
