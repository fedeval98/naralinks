# NaraLinks — NaraYokai_vt Official Link Hub

Página oficial de enlaces de **NaraYokai_vt**, construida con **Vue 3**, **Vite** y **Tailwind CSS**, con estado en directo de Twitch sin OAuth ni credenciales, soporte de accesibilidad, control de vídeo ambiental y diseño responsivo.

## Características

- **Estado de Twitch sin OAuth ni secretos**: Consulta el estado en directo del canal desde `/api/twitch-status` sin necesidad de login, tokens ni variables de entorno obligatorias. Incluye:
  - Middleware local en `vite.config.js` (`GET /api/twitch-status`) para desarrollo y preview.
  - Función serverless lista para **Vercel** (`api/twitch-status.js`).
  - Función edge lista para **Cloudflare Pages** (`functions/api/twitch-status.js`).
  - Polling inteligente cada 60 s que se pausa automáticamente cuando la pestaña está en segundo plano.
- **Accesibilidad y rendimiento**:
  - Enlaces semánticos (`<a>` con `rel="noopener noreferrer"`), navegación completa por teclado, skip link y estados `:focus-visible`.
  - Respeta `prefers-reduced-motion`, pausa automáticamente el vídeo en segundo plano e incluye botón de pausa/reproducción.
  - Botón de compartir / copiar enlace con confirmación `aria-live="polite"`.
  - Sin dependencia de `axios` (usa `fetch` nativo).

## Desarrollo local

No necesitas configurar ningún `.env` para empezar:

```sh
npm install
npm run dev
```

*(También compatible con `bun install` y `bun run dev`.)*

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

- **Vercel**: Conecta el repositorio y despliega directamente — no requiere variables de entorno. Vercel detecta automáticamente `api/twitch-status.js`.
- **Cloudflare Pages**: Conecta el repositorio (`npm run build`, carpeta `dist`) — no requiere variables de entorno. Cloudflare detecta automáticamente `functions/api/twitch-status.js`.
- **Variables opcionales**: ver [`.env.example`](.env.example).
