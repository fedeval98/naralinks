const DEFAULT_CHANNEL = 'narayokai_vt'
const DECAPI_BASE = 'https://decapi.me/twitch'
const REQUEST_TIMEOUT_MS = 6_000

function isValidUptime(text) {
  return /\d+\s+(second|minute|hour|day)/i.test(text)
}

async function fetchText(url, fetchImpl, headers = {}) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetchImpl(url, {
      headers,
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    }

    return (await response.text()).trim()
  } finally {
    clearTimeout(timeoutId)
  }
}

async function fetchLiveMetadata(channel, fetchImpl) {
  const encoded = encodeURIComponent(channel)
  const [gameRes, titleRes, viewersRes] = await Promise.allSettled([
    fetchText(`${DECAPI_BASE}/game/${encoded}`, fetchImpl),
    fetchText(`${DECAPI_BASE}/title/${encoded}`, fetchImpl),
    fetchText(`${DECAPI_BASE}/viewercount/${encoded}`, fetchImpl),
  ])

  const cleanText = (result) => {
    if (result.status !== 'fulfilled') return ''
    const val = result.value
    if (!val || /offline|error|not found/i.test(val)) return ''
    return val
  }

  const rawViewers = viewersRes.status === 'fulfilled' ? viewersRes.value : ''
  const parsedViewers = /^\d+$/.test(rawViewers) ? Number.parseInt(rawViewers, 10) : null

  return {
    title: cleanText(titleRes),
    gameName: cleanText(gameRes),
    viewerCount: parsedViewers,
  }
}

async function fallbackTwitchHtmlCheck(channel, fetchImpl) {
  const html = await fetchText(
    `https://www.twitch.tv/${encodeURIComponent(channel)}`,
    fetchImpl,
    { 'User-Agent': 'Mozilla/5.0 (compatible; NaraLinks/1.0)' },
  )

  const isLive = /"isLiveBroadcast"\s*:\s*true/i.test(html)
  if (!isLive) {
    return {
      status: 'offline',
      isLive: false,
      stream: null,
      checkedAt: new Date().toISOString(),
    }
  }

  const titleMatch = html.match(/"description"\s*:\s*"([^"]+)"/i)
  return {
    status: 'live',
    isLive: true,
    stream: {
      title: titleMatch ? titleMatch[1] : '',
      gameName: '',
      viewerCount: null,
      uptime: '',
      userName: channel,
    },
    checkedAt: new Date().toISOString(),
  }
}

/**
 * Checks whether a Twitch channel is live without OAuth, login, or API secrets.
 * Primary source: DecAPI public Twitch endpoints; fallback: Twitch public channel JSON-LD.
 */
export async function fetchTwitchStreamStatus({
  channel = DEFAULT_CHANNEL,
  fetchImpl = fetch,
} = {}) {
  const safeChannel = String(channel || DEFAULT_CHANNEL).trim()
  const encoded = encodeURIComponent(safeChannel)

  try {
    const uptime = await fetchText(`${DECAPI_BASE}/uptime/${encoded}`, fetchImpl)

    if (/is offline/i.test(uptime)) {
      return {
        status: 'offline',
        isLive: false,
        stream: null,
        checkedAt: new Date().toISOString(),
      }
    }

    if (isValidUptime(uptime)) {
      const meta = await fetchLiveMetadata(safeChannel, fetchImpl)
      return {
        status: 'live',
        isLive: true,
        stream: {
          ...meta,
          uptime,
          userName: safeChannel,
        },
        checkedAt: new Date().toISOString(),
      }
    }
  } catch {
    // Fall through to public Twitch channel HTML check
  }

  return fallbackTwitchHtmlCheck(safeChannel, fetchImpl)
}
