import { onMounted, onUnmounted, ref } from 'vue'

const STORAGE_KEY = 'naralinks:ambient-motion'

/**
 * Manages the decorative background video cleanly:
 * - Honors `prefers-reduced-motion: reduce` by default
 * - Persists user play/pause preference
 * - Pauses when the browser tab is hidden to save battery/GPU
 * - Falls back gracefully if video fails to load
 */
export function useAmbientVideo(videoRef) {
  const isPlaying = ref(false)
  const hasError = ref(false)
  const reducedMotion = ref(false)

  let mediaQuery = null

  function safeStorageGet() {
    try {
      return window.localStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  }

  function safeStorageSet(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Storage unavailable (private browsing / restricted context)
    }
  }

  async function syncPlayback(shouldPlay) {
    const el = videoRef.value
    if (!el || hasError.value) return

    if (shouldPlay) {
      try {
        await el.play()
        isPlaying.value = true
      } catch {
        isPlaying.value = false
      }
    } else {
      el.pause()
      isPlaying.value = false
    }
  }

  async function togglePlayback() {
    const next = !isPlaying.value
    safeStorageSet(next ? 'play' : 'pause')
    await syncPlayback(next)
    return isPlaying.value
  }

  function handleVideoError() {
    hasError.value = true
    isPlaying.value = false
  }

  function handleReducedMotionChange(event) {
    reducedMotion.value = event.matches
    if (event.matches) {
      syncPlayback(false)
    } else if (safeStorageGet() !== 'pause') {
      syncPlayback(true)
    }
  }

  function handleVisibilityChange() {
    const el = videoRef.value
    if (!el || hasError.value) return

    if (document.visibilityState === 'hidden') {
      el.pause()
    } else if (isPlaying.value) {
      el.play().catch(() => {
        isPlaying.value = false
      })
    }
  }

  onMounted(() => {
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = mediaQuery.matches

    const saved = safeStorageGet()
    const shouldAutoPlay = saved === 'play' || (saved !== 'pause' && !reducedMotion.value)

    syncPlayback(shouldAutoPlay)

    mediaQuery.addEventListener('change', handleReducedMotionChange)
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })

  onUnmounted(() => {
    if (mediaQuery) {
      mediaQuery.removeEventListener('change', handleReducedMotionChange)
    }
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })

  return {
    isPlaying,
    hasError,
    reducedMotion,
    togglePlayback,
    handleVideoError,
  }
}
