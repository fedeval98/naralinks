import { fetchTwitchStreamStatus } from '../../lib/twitch.js'

/**
 * Cloudflare Pages Function: GET /api/twitch-status
 * Zero OAuth / zero secrets required.
 */
export async function onRequestGet({ env }) {
  const channel = env?.TWITCH_CHANNEL || 'narayokai_vt'

  try {
    const data = await fetchTwitchStreamStatus({ channel })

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
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      },
    )
  }
}
