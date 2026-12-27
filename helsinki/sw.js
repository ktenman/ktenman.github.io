// The guide opens without a network too: the network is asked first, and after 3 seconds, or at once if it is gone, the last copy that opened is shown. Forecasts are never kept.
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('open-meteo')) return;
  e.respondWith((async () => {
    const c = await caches.open('hel27'), old = await c.match(e.request, { ignoreVary: true });
    const fresh = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r });
    return old ? Promise.race([fresh.catch(() => old), new Promise(ok => setTimeout(ok, 3000, old))]) : fresh;
  })());
});
