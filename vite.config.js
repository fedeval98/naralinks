import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { fetchTwitchStreamStatus } from './lib/twitch.js'

function twitchStatusMiddlewarePlugin(env) {
  const handleStatusRequest = async (req, res, next) => {
    const pathname = (req.url || '').split('?')[0]
    if (pathname !== '/api/twitch-status') {
      return next()
    }

    if (req.method !== 'GET') {
      res.statusCode = 405
      res.setHeader('Allow', 'GET')
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ error: 'Method not allowed' }))
      return
    }

    const channel = env.TWITCH_CHANNEL || 'narayokai_vt'

    try {
      const payload = await fetchTwitchStreamStatus({ channel })

      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'public, max-age=30')
      res.end(JSON.stringify(payload))
    } catch (error) {
      console.error('[vite twitch-status middleware]', error.message)
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      res.end(
        JSON.stringify({
          status: 'unknown',
          isLive: false,
          stream: null,
          checkedAt: new Date().toISOString(),
        }),
      )
    }
  }

  return {
    name: 'naralinks-twitch-status-api',
    configureServer(server) {
      server.middlewares.use(handleStatusRequest)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleStatusRequest)
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      ...(command === 'serve' ? [vueDevTools()] : []),
      twitchStatusMiddlewarePlugin(env),
    ],
    server: {
      host: '0.0.0.0',
      port: 3000,
      strictPort: false,
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
