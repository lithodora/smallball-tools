/* 🏋️ SB Pocket Trainer (docs/pocket/): a bare service worker so phones can install the page as an app.
   It keeps no copy of the site (no offline cache), so the app always loads the newest page. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
