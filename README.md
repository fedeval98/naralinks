# NaraLinks — NaraPlayVT Official Link Hub

Página oficial de enlaces de **NaraPlayVT**, construida con **Vue 3**, **Vite** y **Tailwind CSS**, con estado en directo de Twitch vía proxy server-side (sin exponer credenciales en el navegador), soporte de accesibilidad, control de vídeo ambiental y diseño responsivo.

## Características

- **Seguridad en Twitch API**: Las credenciales (`TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET`) nunca se incluyen en el bundle cliente. Incluye:
  - Middleware local en `vite.config.js` (`GET /api/twitch-status`) para desarrollo y preview.
  - Función serverless lista para **Vercel** (`api/twitch-status.js`).
  - Función edge lista para **Cloudflare Pages** (`functions/api/twitch-status.js`).
  - Caché en memoria del token OAuth2 y polling inteligente que se pausa cuando la pestaña está en segundo plano.
- **Accesibilidad y rendimiento**:
  - Enlaces semánticos (`<a>` con `rel="noopener noreferrer"`), navegación completa por teclado, skip link y estados `:focus-visible`.
  - Respeta `prefers-reduced-motion`, pausa automáticamente el vídeo en segundo plano e incluye botón de pausa/reproducción.
  - Botón de compartir / copiar enlace con confirmación `aria-live="polite"`.
  - Sin dependencia de `axios` (usa `fetch` nativo).

## Configuración local

1. Copia `.env.example` a `.env` y rellena tus credenciales de Twitch (nunca uses el prefijo `VITE_` para el secreto):

```sh
cp .env.example .env
```

2. Instala dependencias y arranca el servidor de desarrollo:

```sh
bun install
bun run dev
```

*(También compatible con `npm install` y `npm run dev`.)*

## Scripts

```sh
npm run dev      # Servidor local con middleware /api/twitch-status
npm run build    # Compila para producción en dist/
npm run preview  # Previsualiza dist/ con el middleware /api/twitch-status
npm test         # Ejecuta la suite de tests (Node test runner)
```

## Personalizar enlaces

Edita [`src/data/profile.js`](src/data/profile.js) para añadir, reordenar o actualizar enlaces, textos o datos del perfil.

## Despliegue

- **Cloudflare Pages**: Conecta el repositorio (`npm run build`, carpeta `dist`) y configura `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET` como secretos de entorno. Cloudflare detectará automáticamente `functions/api/twitch-status.js`.
- **Vercel**: Conecta el repositorio y configura las mismas variables de entorno. Vercel desplegará automáticamente `api/twitch-status.js`.
- **Hosting estático puro (ej. GitHub Pages)**: Despliega `dist/`. Si no configuras `VITE_TWITCH_STATUS_URL`, la página oculta el indicador de estado de forma elegante sin mostrar errores.
