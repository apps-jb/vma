/* Service worker de Tickets 811: guarda los archivos de esta pagina para que abra sin senal.
   La version (V) la pone sola tools/version_sw.py segun el contenido de los archivos: no la cambies a mano. */
var V = 'v811-1da684f7';
var FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  // La pagina principal es obligatoria: si con mala senal no se pudo guardar, la instalacion falla y se queda la version anterior (que si abre sin internet).
  e.waitUntil(caches.open(V).then(function (c) {
    return c.add('./index.html').then(function () {
      return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.match('./index.html'); }).then(function (ok) {
    if (!ok) return;                                      // sin pagina guardada en la nueva, no se borra la anterior
    return caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;               // lo de Google no se toca

  if (r.mode === 'navigate') {                            // la pagina: primero internet (version nueva), si no hay, la guardada
    e.respondWith(new Promise(function (ok) {
      var done = false;
      var guardada = function () { return caches.match('./index.html').then(function (m) { return m || Response.error(); }); };
      var t = setTimeout(function () { if (!done) { done = true; guardada().then(ok); } }, 4000);   // senal muy lenta: usa la guardada
      fetch(r.url.split('?')[0], { cache: 'no-cache' }).then(function (res) {
        if (done) return;
        done = true; clearTimeout(t);
        if (res && res.ok) {
          res.clone().text().then(function (t) {
            if (t.indexOf('v811u') < 0) return guardada().then(ok);   // el operador devolvio otra cosa: se usa la guardada
            caches.open(V).then(function (c) { c.put('./index.html', new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })); });
            ok(res);
          }).catch(function () { guardada().then(ok); });
        }
        else guardada().then(ok);
      }).catch(function () { if (!done) { done = true; clearTimeout(t); guardada().then(ok); } });
    }));
    return;
  }

  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (m) {   // lo demas: guardado, y se renueva por detras
    var red = fetch(r).then(function (res) {
      if (res && res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
      return res;
    });
    if (m) { red.catch(function () {}); return m; }
    return red;
  }));
});
