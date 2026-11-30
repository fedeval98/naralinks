import test from 'node:test'
import assert from 'node:assert/strict'
import { fetchTwitchStreamStatus } from '../lib/twitch.js'

test('returns offline when DecAPI reports channel is offline', async () => {
  const mockFetch = async (url) => {
    assert.match(String(url), /decapi\.me\/twitch\/uptime\/narayokai_vt/)
    return {
      ok: true,
      status: 200,
      text: async () => 'narayokai_vt is offline',
    }
  }

  const result = await fetchTwitchStreamStatus({
    channel: 'narayokai_vt',
    fetchImpl: mockFetch,
  })

  assert.equal(result.status, 'offline')
  assert.equal(result.isLive, false)
  assert.equal(result.stream, null)
  assert.ok(result.checkedAt)
})

test('returns live with game, title, and viewer count when channel is streaming', async () => {
  const mockFetch = async (url) => {
    const target = String(url)
    if (target.includes('/uptime/')) {
      return { ok: true, status: 200, text: async () => '1 hour, 24 minutes, 10 seconds' }
    }
    if (target.includes('/game/')) {
      return { ok: true, status: 200, text: async () => 'Valorant' }
    }
    if (target.includes('/title/')) {
      return { ok: true, status: 200, text: async () => 'Ranked nocturno con el chat' }
    }
    if (target.includes('/viewercount/')) {
      return { ok: true, status: 200, text: async () => '248' }
    }
    throw new Error(`Unexpected URL: ${target}`)
  }

  const result = await fetchTwitchStreamStatus({
    channel: 'narayokai_vt',
    fetchImpl: mockFetch,
  })

  assert.equal(result.status, 'live')
  assert.equal(result.isLive, true)
  assert.equal(result.stream.gameName, 'Valorant')
  assert.equal(result.stream.title, 'Ranked nocturno con el chat')
  assert.equal(result.stream.viewerCount, 248)
  assert.equal(result.stream.uptime, '1 hour, 24 minutes, 10 seconds')
})

test('falls back to Twitch channel page JSON-LD when DecAPI fails', async () => {
  const mockFetch = async (url) => {
    const target = String(url)
    if (target.includes('decapi.me')) {
      return { ok: false, status: 503, text: async () => 'Service Unavailable' }
    }
    return {
      ok: true,
      status: 200,
      text: async () =>
        '<script type="application/ld+json">{"isLiveBroadcast":true,"description":"Directo especial"}</script>',
    }
  }

  const result = await fetchTwitchStreamStatus({
    channel: 'narayokai_vt',
    fetchImpl: mockFetch,
  })

  assert.equal(result.status, 'live')
  assert.equal(result.isLive, true)
  assert.equal(result.stream.title, 'Directo especial')
})

test('falls back to offline when DecAPI fails and Twitch HTML is not live', async () => {
  const mockFetch = async (url) => {
    if (String(url).includes('decapi.me')) {
      throw new Error('Network error')
    }
    return {
      ok: true,
      status: 200,
      text: async () => '<html><body>NaraYokai_vt</body></html>',
    }
  }

  const result = await fetchTwitchStreamStatus({
    channel: 'narayokai_vt',
    fetchImpl: mockFetch,
  })

  assert.equal(result.status, 'offline')
  assert.equal(result.isLive, false)
  assert.equal(result.stream, null)
})
