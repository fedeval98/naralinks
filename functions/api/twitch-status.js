import { fetchTwitchStreamStatus } from '../../lib/twitch.js'

/**
 * Cloudflare Pages Function: GET /api/twitch-status
 * Keeps TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET strictly on the server.
 */
export async function onRequestGet({ env }) {
  const clientId = env.TWITCH_CLIENT_ID || env.VITE_CLIENT_ID
  const clientSecret = env.TWITCH_CLIENT_SECRET || env.VITE_CLIENT_SECRET
  const broadcasterId = env.TWITCH_BROADCASTER_ID || '903650668'

  try {
    const data = await fetchTwitchStreamStatus({
      clientId,
      clientSecret,
      broadcasterId,
    })

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=45, stale-while-revalidate=60',
      },
    })
  } catch (error) {
    console.error('[functions/api/twitch-status] Error:', error.message)
    return new Response(
      JSON.stringify({
        status: 'unknown',
        isLive: false,
        stream: null,
        checkedAt: new Date().toISOString(),
      }),
      {
        status: 502,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      },
    )
  }
}
