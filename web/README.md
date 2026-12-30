# La web

El mismo menú del plugin, desde el celu. `app.ts` hace de Claude Code en el navegador y corre `clawd-pet/hooks/register.tsx` tal cual; `dibujar.ts` convierte lo que devuelve en una página. Un cambio en el plugin llega a la web al volver a armarla.

```bash
node wiki/armar.mjs && node web/armar.mjs
```

Queda en `web/dist`, lista para subir. `/api` va al servidor del juego (`_redirects`).
