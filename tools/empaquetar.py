#!/usr/bin/env python3
"""Convierte src/Pa1..Pa6.js en apps-script/Pa1..Pa6.html (el formato que usa Index.html).
Uso: python3 tools/empaquetar.py        escribe los Pa*.html
     python3 tools/empaquetar.py --check   no escribe nada; falla si src/ y apps-script/ no coinciden"""
import base64, sys, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
def escapar(t):
    o = []
    for c in t:
        k = ord(c)
        if k < 128: o.append(c)
        elif k < 65536: o.append('\\u%04x' % k)
        else: k -= 0x10000; o.append('\\u%04x\\u%04x' % (0xd800 + (k >> 10), 0xdc00 + (k & 0x3ff)))
    return ''.join(o)
def armar(n):
    t = (R / 'src' / (n + '.js')).read_text(encoding='utf8')
    b = base64.b64encode(escapar(t).encode('ascii')).decode()
    L = [b[i:i + 100] for i in range(0, len(b), 100)]
    return "<script>\nwindow.__b=window.__b||{};\nwindow.__b.%s=[\n" % n + ",\n".join('"%s"' % l for l in L) + "\n].join('');\n</script>\n"
if __name__ == '__main__':
    mal = []
    for i in range(1, 7):
        n = 'Pa%d' % i
        f = R / 'apps-script' / (n + '.html')
        h = armar(n)
        if '--check' in sys.argv:
            if f.read_text(encoding='utf8') != h: mal.append(n)
        else:
            crlf = f.exists() and b'\r\n' in f.read_bytes()   # respeta el formato de saltos de linea que ya tenia el archivo (asi git solo ve lo que de verdad cambio)
            f.write_text(h.replace('\n', '\r\n') if crlf else h, encoding='utf8', newline=''); print('listo', n)
    if mal:
        print('NO COINCIDEN src/ y apps-script/ en: ' + ', '.join(mal) + '. Corre: python3 tools/empaquetar.py'); sys.exit(1)
    if '--check' in sys.argv: print('src/ y apps-script/ coinciden')
