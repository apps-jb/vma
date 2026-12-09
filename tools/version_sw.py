#!/usr/bin/env python3
"""Pone en sw.js un numero de version que depende del contenido de los archivos que el celular guarda
(index.html, manifest.json e iconos). Si alguno cambia, la version cambia sola y los celulares se actualizan.
Uso: python3 tools/version_sw.py          actualiza sw.js
     python3 tools/version_sw.py --check  no escribe; falla si sw.js quedo con una version vieja"""
import hashlib, re, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
ARCHIVOS = ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
h = hashlib.sha1()
for a in ARCHIVOS:
    h.update(a.encode()); h.update((R / a).read_bytes())
nueva = 'v811-' + h.hexdigest()[:8]
sw = (R / 'sw.js').read_text(encoding='utf8')
m = re.search(r"var V = '([^']*)';", sw)
if not m: print('FALLO: no encontre la linea "var V" en sw.js'); sys.exit(1)
if m.group(1) == nueva:
    print('sw.js ya tiene la version correcta (%s)' % nueva); sys.exit(0)
if '--check' in sys.argv:
    print('FALLO: sw.js tiene %s pero deberia tener %s. Corre: python3 tools/version_sw.py' % (m.group(1), nueva)); sys.exit(1)
(R / 'sw.js').write_text(sw.replace(m.group(0), "var V = '%s';" % nueva), encoding='utf8', newline='')
print('sw.js actualizado: %s -> %s' % (m.group(1), nueva))
