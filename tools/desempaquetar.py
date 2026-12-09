#!/usr/bin/env python3
"""Convierte apps-script/Pa1..Pa6.html (codigo en base64) en archivos legibles src/Pa1..Pa6.js.
Uso: python3 tools/desempaquetar.py   (solo hace falta cuando alguien edito Pa*.html a mano o en Apps Script)"""
import base64, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
def leer(n):
    h = (R / 'apps-script' / (n + '.html')).read_text(encoding='utf8')
    b = ''.join(re.findall(r'"([A-Za-z0-9+/=]+)"', h))
    t = base64.b64decode(b).decode('ascii')   # el empaquetado deja todo en ASCII (acentos como \uXXXX)
    # \uXXXX -> letra real, solo para que se pueda leer; empaquetar.py lo vuelve a escapar igual
    def letra(m):
        pre, a = m.group(1), int(m.group(2), 16)
        if m.group(3):                       # pareja de sustitucion (emoji): una sola letra
            b = int(m.group(3), 16)
            return pre + chr(0x10000 + ((a - 0xd800) << 10) + (b - 0xdc00))
        return pre + (m.group(0)[len(pre):] if (0xd800 <= a < 0xe000 or a < 128) else chr(a))
    t = re.sub(r'(?<!\\)((?:\\\\)*)\\u([0-9a-f]{4})(?:\\u(d[c-f][0-9a-f]{2}))?', letra, t)
    return t
if __name__ == '__main__':
    (R / 'src').mkdir(exist_ok=True)
    for i in range(1, 7):
        n = 'Pa%d' % i
        (R / 'src' / (n + '.js')).write_text(leer(n), encoding='utf8', newline='')
        print('listo', n)
