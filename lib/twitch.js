const TWITCH_TOKEN_URL = 'https://id.twitch.tv/oauth2/token'
const TWITCH_STREAMS_URL = 'https://api.twitch.tv/helix/streams'

const DEFAULT_BROADCASTER_ID = '903650668'
const TOKEN_REFRESH_BUFFER_MS = 60_000

/** @type {{ token: string, expiresAt: number } | null} */
let cachedToken = null

export function resetTwitchTokenCache() {
  cachedToken = null
}

/**
 * Fetches (or reuses cached) App Access Token from Twitch OAuth2.
 * Intended for server-side execution only — never expose clientSecret to the browser.
 */
export async function getTwitchAppToken({ clientId, clientSecret, fetchImpl = fetch }) {
  if (!clientId || !clientSecret) {
    throw new Error('Missing Twitch API credentials (TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET).')
  }

  const now = Date.now()
  if (cachedToken && cachedToken.expiresAt - TOKEN_REFRESH_BUFFER_MS > now) {
    return cachedToken.token
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
  })

  const response = await fetchImpl(TWITCH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })

  if (!response.ok) {
    throw new Error(`Twitch OAuth request failed with status ${response.status}.`)
  }

  const payload = await response.json()
  if (!payload?.access_token) {
    throw new Error('Twitch OAuth response did not include an access_token.')
  }

  const expiresInMs = Number(payload.expires_in || 3600) * 1000
  cachedToken = {
    token: payload.access_token,
    expiresAt: now + expiresInMs,
  }

  return cachedToken.token
}

/**
 * Queries Twitch Helix for live stream status and sanitized metadata.
 */
export async function fetchTwitchStreamStatus({
  clientId,
  clientSecret,
  broadcasterId = DEFAULT_BROADCASTER_ID,
  fetchImpl = fetch,
}) {
  if (!clientId || !clientSecret) {
    return {
      status: 'unconfigured',
      isLive: false,
      stream: null,
      checkedAt: new Date().toISOString(),
    }
  }

  const accessToken = await getTwitchAppToken({ clientId, clientSecret, fetchImpl })
  const url = `${TWITCH_STREAMS_URL}?user_id=${encodeURIComponent(broadcasterId)}`

  const response = await fetchImpl(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Client-Id': clientId,
    },
  })

  if (response.status === 401) {
    resetTwitchTokenCache()
    throw new Error('Twitch access token expired or was rejected.')
  }

  if (!response.ok) {
    throw new Error(`Twitch Helix request failed with status ${response.status}.`)
  }

  const payload = await response.json()
  const stream = Array.isArray(payload?.data) ? payload.data[0] : null

  if (!stream) {
    return {
      status: 'offline',
      isLive: false,
      stream: null,
      checkedAt: new Date().toISOString(),
    }
  }

  return {
    status: 'live',
    isLive: true,
    stream: {
      title: stream.title || '',
      gameName: stream.game_name || '',
      viewerCount: typeof stream.viewer_count === 'number' ? stream.viewer_count : null,
      startedAt: stream.started_at || null,
      userName: stream.user_name || '',
    },
    checkedAt: new Date().toISOString(),
  }
}
