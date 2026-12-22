# Portada de la app

Este repositorio es publico y solo tiene la portada que abre la app (GitHub Pages).
El codigo de la app **no va aqui**: esta en el repositorio privado `vma-codigo`, y desde alli se publica en Apps Script.

- Aqui solo van `index.html`, `manifest.json`, `sw.js`, los iconos y `tools/version_sw.py`.
- Nunca copiar codigo de la app a este repositorio.
- Si se cambia `index.html`, `manifest.json` o un icono, correr `python3 tools/version_sw.py` para subir la version de `sw.js` (no editarla a mano).
- Todo cambio va en una rama `claude/...` con Pull Request. El merge se hace solo con la aprobacion del dueño, escrita en el chat con Claude.
