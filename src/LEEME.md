# Codigo legible de la app

Aqui esta el codigo de las pestanas (`Pa1.js` ... `Pa6.js`) en texto normal, con acentos, para poder leerlo y revisarlo.
Lo que se publica en Apps Script son los `apps-script/Pa*.html` (el mismo codigo, en base64). Se generan asi:

- Cambiar la app: editar `src/PaN.js`, luego `python3 tools/empaquetar.py` (actualiza `apps-script/Pa*.html`).
- Si alguien edito directo en Apps Script o en `apps-script/Pa*.html`: `python3 tools/desempaquetar.py` (actualiza `src/`).
- Probar: `bash tools/probar.sh` (tambien corre solo en cada Pull Request y avisa si `src/` y `apps-script/` no coinciden).

La carpeta `fuentes/` es la forma vieja de trabajar; ya no es la fuente de verdad.
