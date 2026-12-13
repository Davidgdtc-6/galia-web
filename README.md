# GALIA · Web

Landing page oficial de **GALIA Cafetería**, construida con React 19 + Vite + Tailwind CSS.

## Enlace público

https://davidgdtc-6.github.io/galia-web/

Cada cambio se compila y se publica automáticamente: el código vive en `main` y la
versión compilada se sube a la rama `gh-pages`, que GitHub Pages sirve como sitio.

## Desarrollo local

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # compila en dist/
npm run preview    # sirve la versión compilada
```

## Actualización automática a GitHub

El proyecto incluye `scripts/autogit.mjs`, un vigilante que detecta los cambios guardados
en la carpeta y, tras 8 segundos sin actividad, ejecuta `git add`, `git commit`, `git push`
a `main` y compila/publica el sitio en la rama `gh-pages`.

Se ejecuta al iniciar sesión mediante el agente de macOS
`~/Library/LaunchAgents/com.davidgalia.autogit.plist`.

Comandos útiles:

```bash
# Ver el estado del vigilante
launchctl print gui/$(id -u)/com.davidgalia.autogit

# Ver el registro de actividad
tail -f ~/Library/Logs/galia-autogit.log

# Reiniciarlo
launchctl kickstart -k gui/$(id -u)/com.davidgalia.autogit
```

## Stack

- React 19 + Vite 6
- Tailwind CSS 3
- GSAP para animaciones

## Estructura

- `src/` — componentes, datos del sitio y estilos.
- `public/` — imágenes, fuentes y archivos estáticos.
- `scripts/` — utilidades de desarrollo, auto-commit (`autogit.mjs`) y publicación (`deploy.mjs`).
- `.gitignore` — excluye `node_modules/` y `dist/`; la rama `gh-pages` guarda solo lo compilado.
