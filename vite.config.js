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

    // Reads credentials strictly server-side in Node; never exposed to the client bundle.
    const clientId = env.TWITCH_CLIENT_ID || env.VITE_CLIENT_ID
    const clientSecret = env.TWITCH_CLIENT_SECRET || env.VITE_CLIENT_SECRET
    const broadcasterId = env.TWITCH_BROADCASTER_ID || '903650668'

    try {
      const payload = await fetchTwitchStreamStatus({
        clientId,
        clientSecret,
        broadcasterId,
      })

      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'public, max-age=30')
      res.end(JSON.stringify(payload))
    } catch (error) {
      console.error('[vite twitch-status middleware]', error.message)
      res.statusCode = 502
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
