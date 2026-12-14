/* 📲 SmallBall.club Alerts: the phone-alert helper for the alerts app (docs/alerts/).
   It only shows alerts and opens the right page when one is tapped. It keeps no copy of the site (no offline cache),
   so the app always loads the newest page. The bot sends each alert as { t: title, b: body, u: link, tag, n: badge }. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { m = { t: 'SmallBall.club', b: e.data ? e.data.text() : '' }; }
  const jobs = [self.registration.showNotification(m.t || 'SmallBall.club', {
    body: m.b || '', icon: 'img/app-192.png', tag: m.tag || undefined, renotify: !!m.tag, data: { u: m.u || './?app=1' } })];
  if (typeof m.n === 'number' && self.navigator.setAppBadge) jobs.push((m.n ? self.navigator.setAppBadge(m.n) : self.navigator.clearAppBadge()).catch(() => {}));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const u = new URL((e.notification.data && e.notification.data.u) || './?app=1', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if (c.url === u && 'focus' in c) return c.focus();
    return self.clients.openWindow(u);
  }));
});
