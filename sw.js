// Guarda o jogo no celular para funcionar sem internet.
const CACHE = 'tuki-38';
const ARQUIVOS = ['./', 'index.html', 'jogo.js', 'cartas.js', 'temas.js', 'titulo.woff2', 'texto.woff2', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-mascara-512.png', 'tuki.webp', 'tuki-batu.webp', 'tuki-denovo.webp', 'tuki-testa.webp', 'tuki-mimica.webp', 'tuki-stop.webp', 'tuki-impostor.webp', 'tuki-sonho.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^(nao-fala|fala-mansa|tuke|tuki)-/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const rede = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (guardado) { e.waitUntil(rede.catch(() => {})); return guardado; }
    return rede;
  }));
});
