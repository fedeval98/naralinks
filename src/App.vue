<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { links, profile } from './data/profile.js'
import { useTwitchStatus } from './composables/useTwitchStatus.js'
import { useAmbientVideo } from './composables/useAmbientVideo.js'
import ProfileHeader from './components/ProfileHeader.vue'
import LinkCard from './components/LinkCard.vue'
import PlatformIcon from './components/icons/PlatformIcon.vue'

const videoRef = ref(null)
const copied = ref(false)
const toastMessage = ref('')
let toastTimer = null

const {
  status: twitchStatus,
  stream,
  formattedViewers,
} = useTwitchStatus(profile.twitch.statusEndpoint)

const {
  isPlaying: isVideoPlaying,
  hasError: hasVideoError,
  togglePlayback,
  handleVideoError,
} = useAmbientVideo(videoRef)

const copyrightYears = computed(() => {
  const currentYear = new Date().getFullYear()
  return currentYear > profile.credit.startYear
    ? `${profile.credit.startYear}–${currentYear}`
    : String(profile.credit.startYear)
})

const creditHref = computed(
  () =>
    `mailto:${profile.credit.email}?subject=${encodeURIComponent(profile.credit.subject)}`,
)

function showToast(message) {
  toastMessage.value = message
  if (toastTimer) {
    window.clearTimeout(toastTimer)
  }
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
    copied.value = false
    toastTimer = null
  }, 2400)
}

async function handleToggleVideo() {
  const playing = await togglePlayback()
  showToast(playing ? 'Fondo animado activado' : 'Fondo animado en pausa')
}

async function handleShare() {
  const shareUrl = window.location.href
  const shareData = {
    title: `${profile.name} | Links oficiales`,
    text: profile.tagline,
    url: shareUrl,
  }

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(shareData)
      return
    } catch (error) {
      if (error?.name === 'AbortError') return
    }
  }

  try {
    await navigator.clipboard.writeText(shareUrl)
    copied.value = true
    showToast('Enlace copiado al portapapeles')
  } catch {
    showToast('Copia la URL desde la barra del navegador')
  }
}

onUnmounted(() => {
  if (toastTimer) {
    window.clearTimeout(toastTimer)
  }
})
</script>

<template>
  <div class="twilight-fallback relative min-h-[100svh] w-full overflow-x-hidden">
    <!-- Accessible skip link -->
    <a
      href="#links"
      class="focus-gold sr-only fixed left-4 top-4 z-50 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-canvas shadow-lg focus:not-sr-only"
    >
      Ir a los enlaces
    </a>

    <!-- Full-bleed decorative sakura-night ambient video -->
    <video
      v-if="!hasVideoError"
      ref="videoRef"
      class="pointer-events-none fixed inset-0 h-full w-full object-cover transition-opacity duration-500"
      :class="isVideoPlaying ? 'opacity-100' : 'opacity-40'"
      :src="profile.backgroundVideo.src"
      muted
      loop
      playsinline
      preload="metadata"
      tabindex="-1"
      aria-hidden="true"
      @error="handleVideoError"
    />

    <!-- Directional twilight scrim for effortless typography contrast -->
    <div class="cinematic-scrim pointer-events-none fixed inset-0" aria-hidden="true" />

    <!-- Open full-viewport editorial layout (zero nested box prison) -->
    <div
      class="safe-shell relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1180px] flex-col justify-between lg:px-12 lg:py-8"
    >
      <!-- Top utility bar -->
      <header class="flex w-full items-center justify-between gap-4">
        <span
          translate="no"
          class="text-[15px] font-medium tracking-[0.01em] text-ink/80 lg:invisible"
        >
          {{ profile.handle }}
        </span>

        <div class="flex items-center gap-2.5">
          <button
            v-if="!hasVideoError"
            type="button"
            class="ghost-circle flex h-11 w-11 items-center justify-center rounded-full"
            :aria-pressed="!isVideoPlaying"
            :aria-label="isVideoPlaying ? 'Pausar fondo animado' : 'Reproducir fondo animado'"
            :title="isVideoPlaying ? 'Pausar fondo animado' : 'Reproducir fondo animado'"
            @click="handleToggleVideo"
          >
            <PlatformIcon :name="isVideoPlaying ? 'pause' : 'play'" :size="16" />
          </button>

          <button
            type="button"
            class="ghost-circle flex h-11 w-11 items-center justify-center rounded-full"
            :aria-label="copied ? 'Enlace copiado' : 'Compartir página de enlaces'"
            :title="copied ? 'Enlace copiado' : 'Compartir o copiar enlace'"
            @click="handleShare"
          >
            <PlatformIcon
              :name="copied ? 'check' : 'share'"
              :size="17"
              :class="copied ? 'text-emerald-300' : ''"
            />
          </button>
        </div>
      </header>

      <!-- Main asymmetric split (desktop) / open stacked editorial flow (mobile) -->
      <div
        class="my-auto grid w-full grid-cols-1 items-center gap-9 py-8 lg:grid-cols-12 lg:gap-12 lg:py-6"
      >
        <div class="lg:col-span-6">
          <ProfileHeader
            :profile="profile"
            :twitch-status="twitchStatus"
            :stream="stream"
            :formatted-viewers="formattedViewers"
          />
        </div>

        <main
          id="links"
          aria-label="Redes oficiales de NaraYokai_vt"
          class="w-full scroll-mt-6 lg:col-span-6"
        >
          <ul class="editorial-directory m-0 flex flex-col p-0">
            <LinkCard
              v-for="(link, index) in links"
              :key="link.id"
              :link="link"
              :twitch-status="twitchStatus"
              :stream="stream"
              :formatted-viewers="formattedViewers"
              :index="index"
            />
          </ul>
        </main>
      </div>

      <!-- Whisper-quiet bottom credit -->
      <footer
        class="enter-item pt-2 text-center text-[13px] tracking-[0.02em] text-white/45"
        style="--enter-delay: 360ms"
      >
        <p>
          © {{ copyrightYears }}
          <a
            :href="creditHref"
            translate="no"
            class="focus-gold rounded px-1 py-0.5 text-white/65 underline-offset-4 transition-colors duration-150 hover:text-champagne hover:underline"
          >
            {{ profile.credit.name }}
          </a>
        </p>
      </footer>
    </div>

    <!-- Accessible live toast region -->
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      class="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
    >
      <p
        v-if="toastMessage"
        class="rounded-full border border-champagne/30 bg-[#0d0f18]/95 px-4 py-2 text-[13px] font-medium text-ink shadow-xl backdrop-blur-md"
      >
        {{ toastMessage }}
      </p>
    </div>
  </div>
</template>
