import { fetchTwitchStreamStatus } from '../lib/twitch.js'

/**
 * Vercel Serverless Function: GET /api/twitch-status
 * Zero OAuth / zero secrets required.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const channel = process.env.TWITCH_CHANNEL || 'narayokai_vt'

  try {
    const data = await fetchTwitchStreamStatus({ channel })

    res.setHeader('Cache-Control', 'public, s-maxage=45, stale-while-revalidate=60')
    return res.status(200).json(data)
  } catch (error) {
    console.error('[api/twitch-status] Error:', error.message)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json({
      status: 'unknown',
      isLive: false,
      stream: null,
      checkedAt: new Date().toISOString(),
    })
  }
}
