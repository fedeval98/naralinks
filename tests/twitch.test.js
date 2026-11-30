import test from 'node:test'
import assert from 'node:assert/strict'
import {
  fetchTwitchStreamStatus,
  getTwitchAppToken,
  resetTwitchTokenCache,
} from '../lib/twitch.js'

test.beforeEach(() => {
  resetTwitchTokenCache()
})

test('returns unconfigured state when credentials are missing', async () => {
  const result = await fetchTwitchStreamStatus({
    clientId: '',
    clientSecret: '',
  })

  assert.equal(result.status, 'unconfigured')
  assert.equal(result.isLive, false)
  assert.equal(result.stream, null)
  assert.ok(result.checkedAt)
})

test('fetches live stream metadata and caches OAuth token across calls', async () => {
  let tokenCalls = 0
  let streamCalls = 0

  const mockFetch = async (url) => {
    if (String(url).includes('oauth2/token')) {
      tokenCalls += 1
      return {
        ok: true,
        status: 200,
        json: async () => ({
          access_token: 'mock-token-123',
          expires_in: 3600,
        }),
      }
    }

    streamCalls += 1
    return {
      ok: true,
      status: 200,
      json: async () => ({
        data: [
          {
            title: 'Charlando y jugando ranked',
            game_name: 'Valorant',
            viewer_count: 142,
            started_at: '2026-11-30T21:00:00Z',
            user_name: 'NaraPlayVT',
          },
        ],
      }),
    }
  }

  const first = await fetchTwitchStreamStatus({
    clientId: 'cid',
    clientSecret: 'csecret',
    broadcasterId: '903650668',
    fetchImpl: mockFetch,
  })

  const second = await fetchTwitchStreamStatus({
    clientId: 'cid',
    clientSecret: 'csecret',
    broadcasterId: '903650668',
    fetchImpl: mockFetch,
  })

  assert.equal(tokenCalls, 1)
  assert.equal(streamCalls, 2)
  assert.equal(first.status, 'live')
  assert.equal(first.isLive, true)
  assert.equal(first.stream.gameName, 'Valorant')
  assert.equal(first.stream.viewerCount, 142)
  assert.equal(second.status, 'live')
})

test('returns offline when Twitch returns an empty stream list', async () => {
  const mockFetch = async (url) => {
    if (String(url).includes('oauth2/token')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({ access_token: 'mock-token', expires_in: 3600 }),
      }
    }

    return {
      ok: true,
      status: 200,
      json: async () => ({ data: [] }),
    }
  }

  const result = await fetchTwitchStreamStatus({
    clientId: 'cid',
    clientSecret: 'csecret',
    fetchImpl: mockFetch,
  })

  assert.equal(result.status, 'offline')
  assert.equal(result.isLive, false)
  assert.equal(result.stream, null)
})

test('resets cached token when Helix responds with 401', async () => {
  let tokenCalls = 0
  const mockFetch = async (url) => {
    if (String(url).includes('oauth2/token')) {
      tokenCalls += 1
      return {
        ok: true,
        status: 200,
        json: async () => ({ access_token: `token-${tokenCalls}`, expires_in: 3600 }),
      }
    }
    return {
      ok: false,
      status: 401,
      json: async () => ({ error: 'Unauthorized' }),
    }
  }

  await assert.rejects(
    () =>
      fetchTwitchStreamStatus({
        clientId: 'cid',
        clientSecret: 'csecret',
        fetchImpl: mockFetch,
      }),
    /expired or was rejected/,
  )

  const nextToken = await getTwitchAppToken({
    clientId: 'cid',
    clientSecret: 'csecret',
    fetchImpl: mockFetch,
  })

  assert.equal(nextToken, 'token-2')
})
