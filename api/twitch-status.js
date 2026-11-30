import { fetchTwitchStreamStatus } from '../lib/twitch.js'

/**
 * Vercel Serverless Function: GET /api/twitch-status
 * Keeps TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET strictly on the server.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const clientId = process.env.TWITCH_CLIENT_ID || process.env.VITE_CLIENT_ID
  const clientSecret = process.env.TWITCH_CLIENT_SECRET || process.env.VITE_CLIENT_SECRET
  const broadcasterId = process.env.TWITCH_BROADCASTER_ID || '903650668'

  try {
    const data = await fetchTwitchStreamStatus({
      clientId,
      clientSecret,
      broadcasterId,
    })

    res.setHeader('Cache-Control', 'public, s-maxage=45, stale-while-revalidate=60')
    return res.status(200).json(data)
  } catch (error) {
    console.error('[api/twitch-status] Error:', error.message)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({
      status: 'unknown',
      isLive: false,
      stream: null,
      checkedAt: new Date().toISOString(),
    })
  }
}
