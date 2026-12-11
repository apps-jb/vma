#!/usr/bin/env bash
# Pruebas basicas: corre en cada Pull Request (.github/workflows/pruebas.yml) y a mano con: bash tools/probar.sh
set -u
cd "$(dirname "$0")/.."
mal=0
fallo() { echo "FALLO: $1"; mal=1; }

echo "1) src/ (codigo legible) y apps-script/Pa*.html (lo que se publica) deben coincidir"
python3 tools/empaquetar.py --check || fallo "src y apps-script no coinciden"

echo "2) El codigo de cada pestana y del servidor no tiene errores de escritura"
for f in src/Pa*.js; do node --check "$f" 2>/dev/null || { node --check "$f"; fallo "$f"; }; done
cp apps-script/Code.gs /tmp/Code.check.js && node --check /tmp/Code.check.js || fallo "apps-script/Code.gs"
python3 -c "import json;json.load(open('apps-script/appsscript.json'))" || fallo "apps-script/appsscript.json no es JSON valido"
python3 -c "import json;json.load(open('manifest.json'))" || fallo "manifest.json no es JSON valido"

echo "3) Index.html carga todas las pestanas y existen sus archivos"
for n in $(grep -o "var n=\[[^]]*\]" apps-script/Index.html | grep -o "Pa[0-9]*"); do
  [ -f "apps-script/$n.html" ] || fallo "Index.html pide $n pero falta apps-script/$n.html"
  grep -q "<?!= *include('$n')" apps-script/Index.html || fallo "Index.html no incluye $n"
done

echo "4) Cada funcion que la app llama al servidor existe en Code.gs"
python3 - <<'PY' || mal=1
import re,sys,glob
code=open('apps-script/Code.gs',encoding='utf8').read()
bad=[];vistas=set()
for f in glob.glob('src/Pa*.js'):
    for a in set(re.findall(r"""\brpc\(\s*['"]([a-z_0-9]+)['"]""",open(f,encoding='utf8').read())):
        vistas.add(a)
        if "'%s'"%a not in code and '"%s"'%a not in code: bad.append((f,a))
if len(vistas)<10: print('FALLO: la prueba solo encontro %d llamadas al servidor; revisar la prueba'%len(vistas)); sys.exit(1)
print('   %d acciones revisadas'%len(vistas))
for f,a in bad: print('FALLO: %s llama a la accion "%s" que Code.gs no conoce'%(f,a))
sys.exit(1 if bad else 0)
PY

echo "5) sw.js tiene la version al dia (si cambia index.html, manifest o iconos, la version debe cambiar)"
python3 tools/version_sw.py --check || fallo "version de sw.js"

echo "6) El candado de guardados: las fotos no lo usan y los avisos salen despues de soltarlo"
node tools/probar_candado.js || fallo "candado de guardados"

echo "7) Actualizacion automatica: una lista vieja no pisa lo que el usuario acaba de guardar (3 Hour)"
node tools/probar_pull.js || fallo "actualizacion automatica pisa lo guardado"

[ $mal = 0 ] && echo "TODO BIEN" || { echo "HAY FALLOS"; exit 1; }
