# Cancha de Tinta · Bajo los reflectores — R15.1.1

Jugar en línea (GitHub Pages): https://chrizzzdocier.github.io/director-de-club/reflectores-v15-1/

## Qué contiene esta carpeta

Esta carpeta publica la **versión modular** de R15.1.1 (las fuentes de `r151.1/`), porque el HTML compilado
autónomo `compilado_r151_1.html` (4,990,386 bytes) fue rechazado al subirlo por el límite de tamaño de la
herramienta de subida (HTTP 413 Payload Too Large). El contenido del juego es el mismo que el del compilado:
`index.html` carga los mismos módulos JS/CSS mediante rutas relativas, igual que `reflectores-v14-1/`.

- `index.html`: portada «Bajo los reflectores» con el arranque seguro R15.1.1 (respaldo de `localStorage`,
  diagnóstico visible y soporte táctil de «Entrar a la sede»).
- `ABRIR.html`: copia idéntica de `index.html` (incluida en el ZIP de fuentes).
- `datos/catalogo05.js`, `integracion/motor-demo.js` y el resto de `.js`/`.css`: motor, datos y estilos.
- `integracion/motor05.js`: archivo de fuente **incompleto y no usado** por `index.html` (no se carga en el juego);
  se conserva solo porque forma parte de las fuentes de R15.1.1.
- `banda.css`, `banda.js`, `director.js`, `dt.css`: fuentes presentes en R15.1.1 que `index.html` no referencia.
- `pruebas/`: pruebas Node (`.cjs`) de la versión.

Las claves de guardado `localStorage` `v14.7` se conservan. `reflectores-v14-7/` no se modificó.
