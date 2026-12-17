#!/usr/bin/env python3
"""Pone en src/Pa6.js la version de la app (VMA_BUILD): un codigo corto que depende del contenido de src/Pa*.js
y la fecha/hora en que cambio. El admin la ve en el menu lateral para saber si ya se aplicaron los cambios.
Correr DESPUES de editar src/ y ANTES de empaquetar.py.
El menu muestra el numero del Pull Request: crear el PR, y luego correr con --pr NUMERO.
Uso: python3 tools/version_app.py --pr 74  pone el numero de PR (y la fecha/hora) en src/Pa6.js
     python3 tools/version_app.py          actualiza la huella del codigo (conserva el PR anterior)
     python3 tools/version_app.py --check  no escribe; falla si la version quedo vieja"""
import hashlib, re, sys, pathlib, datetime
R = pathlib.Path(__file__).resolve().parent.parent
MARCA = '/*VMA_BUILD*/'
F6 = R / 'src' / 'Pa6.js'
def contenido():
    h = hashlib.sha1()
    for i in range(1, 7):
        t = (R / 'src' / ('Pa%d.js' % i)).read_text(encoding='utf8')
        h.update(''.join(l for l in t.splitlines(True) if MARCA not in l).encode('utf8'))
    return h.hexdigest()[:7]
nueva = contenido()
t = F6.read_text(encoding='utf8')
m = re.search(r"const VMA_BUILD=\{n:'([^']*)',h:'([^']*)',t:'([^']*)'\};" + re.escape(MARCA), t)
if not m: print('FALLO: no encontre la linea VMA_BUILD en src/Pa6.js'); sys.exit(1)
pr = m.group(1)
if '--pr' in sys.argv: pr = sys.argv[sys.argv.index('--pr') + 1].lstrip('#')
if '--check' in sys.argv:
    if m.group(2) != nueva:
        print('FALLO: VMA_BUILD tiene la huella %s pero deberia tener %s. Corre: python3 tools/version_app.py --pr NUMERO' % (m.group(2), nueva)); sys.exit(1)
    print('VMA_BUILD al dia (PR %s)' % pr); sys.exit(0)
if m.group(2) == nueva and pr == m.group(1):
    print('VMA_BUILD ya esta al dia (PR %s)' % pr); sys.exit(0)
ahora = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
F6.write_text(t.replace(m.group(0), "const VMA_BUILD={n:'%s',h:'%s',t:'%s'};%s" % (pr, nueva, ahora, MARCA)), encoding='utf8', newline='')
print('VMA_BUILD actualizado: PR %s, huella %s (%s)' % (pr, nueva, ahora))
