// मेरी खेती और मछली - सर्विस वर्कर (ऑफ़लाइन चलाने के लिए)
// ऐप अपडेट करने पर नीचे का वर्ज़न नंबर बढ़ा दें (v1 -> v2)
const VER = 'kheti-v1';
const FIREBASE = [
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-database-compat.js'
];
const CORE = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    await c.addAll(CORE);
    await Promise.all(FIREBASE.map(u => c.add(new Request(u, {mode: 'no-cors'})).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VER).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Firebase स्क्रिप्ट: पहले कैश
  if (FIREBASE.includes(r.url)) {
    e.respondWith(caches.match(r, {ignoreVary: true}).then(h => h || fetch(r)));
    return;
  }
  // अपनी साइट की फ़ाइलें: पहले नेटवर्क (नया वर्ज़न मिले), ऑफ़लाइन हो तो कैश
  if (u.origin === location.origin) {
    e.respondWith((async () => {
      try {
        const res = await fetch(r);
        const c = await caches.open(VER);
        c.put(r, res.clone());
        return res;
      } catch (err) {
        return (await caches.match(r, {ignoreSearch: true})) || (await caches.match('./index.html'));
      }
    })());
  }
  // Firebase डेटाबेस और Gemini AI के अनुरोध जैसे हैं वैसे जाएँगे (कैश नहीं होंगे)
});
