// written by build.py
const NAME = 'az27-c690cdef97', FILES = ["./", "gpx/azul.gpx", "gpx/boca.gpx", "gpx/cabloop.gpx", "gpx/cabrito.gpx", "gpx/devassa.gpx", "gpx/farinha.gpx", "gpx/ferr.gpx", "gpx/fogow.gpx", "gpx/furnas.gpx", "gpx/janela.gpx", "gpx/lake.gpx", "gpx/lomba.gpx", "gpx/luz.gpx", "gpx/mill.gpx", "gpx/prego.gpx", "gpx/relva.gpx", "gpx/rim.gpx", "gpx/rosal.gpx", "gpx/tea.gpx", "gpx/town.gpx", "gpx/vines.gpx", "img/boca.webp", "img/caloura.webp", "img/cave.webp", "img/dolphins.webp", "img/fogo.webp", "img/fogob.webp", "img/forest.webp", "img/foz.webp", "img/gates.webp", "img/icon-180.png", "img/icon-32.png", "img/icon.svg", "img/islet.webp", "img/lake.webp", "img/mills.webp", "img/moss.webp", "img/paz.webp", "img/pine.webp", "img/pits.webp", "img/sossego.webp", "img/stacks.webp", "img/tea.webp", "img/terra.webp", "map/island.pmtiles", "map/maplibre-gl.css", "map/maplibre-gl.js", "map/pmtiles.js", "map/relief.webp"];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('az27-') && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {  // the page itself from the net if it answers within 3 s, everything else from the phone first
  const q = e.request; if (q.method !== 'GET') return;
  const keep = r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(NAME).then(s => s.put(q, c)) } return r };
  e.respondWith(q.mode === 'navigate' ? Promise.race([fetch(q), new Promise((_, no) => setTimeout(no, 3000))]).catch(() => caches.match('./').then(r => r || fetch(q))) : caches.match(q).then(r => r || fetch(q).then(keep)));
});
