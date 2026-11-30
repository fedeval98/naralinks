import { computed, onMounted, onUnmounted, ref } from 'vue'

const DEFAULT_POLL_INTERVAL_MS = 60_000
const REQUEST_TIMEOUT_MS = 6_000

/**
 * Polls the server-side Twitch status proxy safely without exposing secrets to the client.
 * Automatically pauses polling while the tab is hidden and cancels in-flight requests on unmount.
 */
export function useTwitchStatus(endpoint, { pollIntervalMs = DEFAULT_POLL_INTERVAL_MS } = {}) {
  const status = ref('loading') // 'loading' | 'live' | 'offline' | 'unknown'
  const stream = ref(null)
  const checkedAt = ref(null)

  let timerId = null
  let activeController = null

  const isLive = computed(() => status.value === 'live')
  const isLoading = computed(() => status.value === 'loading')

  const formattedViewers = computed(() => {
    const count = stream.value?.viewerCount
    if (typeof count !== 'number') return ''
    return new Intl.NumberFormat(undefined).format(count)
  })

  async function refresh() {
    if (!endpoint) {
      status.value = 'unknown'
      return
    }

    if (activeController) {
      activeController.abort()
    }

    const controller = new AbortController()
    activeController = controller
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })

      if (!response.ok) {
        status.value = 'unknown'
        stream.value = null
        return
      }

      const contentType = response.headers.get('content-type') || ''
      if (!contentType.includes('application/json')) {
        status.value = 'unknown'
        stream.value = null
        return
      }

      const data = await response.json()

      if (data?.status === 'live' || data?.isLive === true) {
        status.value = 'live'
        stream.value = data.stream || null
      } else if (data?.status === 'offline') {
        status.value = 'offline'
        stream.value = null
      } else {
        status.value = 'unknown'
        stream.value = null
      }

      checkedAt.value = data?.checkedAt || new Date().toISOString()
    } catch (error) {
      if (error?.name !== 'AbortError') {
        status.value = 'unknown'
        stream.value = null
      }
    } finally {
      window.clearTimeout(timeoutId)
      if (activeController === controller) {
        activeController = null
      }
    }
  }

  function startPolling() {
    stopPolling()
    timerId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        refresh()
      }
    }, pollIntervalMs)
  }

  function stopPolling() {
    if (timerId !== null) {
      window.clearInterval(timerId)
      timerId = null
    }
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
      refresh()
      startPolling()
    } else {
      stopPolling()
    }
  }

  onMounted(() => {
    refresh()
    startPolling()
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onUnmounted(() => {
    stopPolling()
    if (activeController) {
      activeController.abort()
      activeController = null
    }
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  return {
    status,
    isLive,
    isLoading,
    stream,
    checkedAt,
    formattedViewers,
    refresh,
  }
}
