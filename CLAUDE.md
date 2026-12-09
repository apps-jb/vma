# Reglas de trabajo

## Cambios y Pull Requests
- Todo cambio a la app se hace en una rama `claude/...`. Nunca se sube directo a `main`.
- Al terminar un cambio, Claude crea un Pull Request hacia `main` con un resumen claro de qué cambió y cómo se probó.
- Claude no aprueba ni hace merge de ningún PR. Solo el dueño del repo lo revisa y lo aprueba.
- Al hacer merge a `main`, si hubo cambios en `apps-script/**`, GitHub Actions los publica en Apps Script automáticamente (ver `.github/workflows/apps-script.yml`).
- Antes de tocar `apps-script/`, recordar que si alguien editó en el editor de Apps Script hay que correr primero la acción "traer".
