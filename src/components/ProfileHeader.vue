<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  profile: {
    type: Object,
    required: true,
  },
  twitchStatus: {
    type: String,
    required: true,
  },
  stream: {
    type: Object,
    default: null,
  },
  formattedViewers: {
    type: String,
    default: '',
  },
})

const avatarSrc = ref(props.profile.avatar.src)

function handleAvatarError() {
  if (props.profile.avatar.fallbackSrc && avatarSrc.value !== props.profile.avatar.fallbackSrc) {
    avatarSrc.value = props.profile.avatar.fallbackSrc
  }
}

const liveSummary = computed(() => {
  const parts = ['En directo en Twitch']
  if (props.stream?.gameName) {
    parts.push(props.stream.gameName)
  }
  if (props.formattedViewers) {
    parts.push(`${props.formattedViewers} viendo`)
  }
  return parts.join(' · ')
})
</script>

<template>
  <section class="enter-item flex flex-col items-start text-left" style="--enter-delay: 0ms">
    <!-- Framed editorial portrait preserving client artwork (pfp.webp) -->
    <div
      class="relative h-[116px] w-[116px] overflow-hidden rounded-[20px] border-[1.5px] border-champagne/80 bg-[#0d0e15] shadow-[0_18px_48px_rgba(0,0,0,0.52)] sm:h-[148px] sm:w-[148px] lg:h-[172px] lg:w-[172px]"
    >
      <img
        :src="avatarSrc"
        :alt="profile.avatar.alt"
        width="172"
        height="172"
        fetchpriority="high"
        decoding="async"
        referrerpolicy="no-referrer"
        class="h-full w-full object-cover object-center"
        @error="handleAvatarError"
      />
    </div>

    <!-- Editorial display wordmark -->
    <h1
      translate="no"
      class="mt-6 font-editorial text-[2.35rem] font-bold leading-[1.04] tracking-[-0.02em] text-ink [text-wrap:balance] sm:mt-7 sm:text-[3.5rem] lg:text-[4.35rem]"
    >
      {{ profile.name }}
    </h1>

    <!-- Concise single-line tagline in warm champagne sand -->
    <p class="mt-2.5 text-[16px] leading-relaxed text-sand sm:mt-3 sm:text-[19px]">
      {{ profile.tagline }}
    </p>

    <!-- Minimal inline Twitch live status (never pill clutter) -->
    <div class="mt-4 min-h-[26px] sm:mt-5">
      <a
        v-if="twitchStatus === 'live'"
        :href="profile.twitch.channelUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="focus-gold group inline-flex items-center gap-2.5 rounded-md py-0.5 text-[15px] font-medium text-ink/95 transition-colors duration-150 hover:text-champagne"
      >
        <span class="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span class="live-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
          <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span class="tabular-nums">{{ liveSummary }}</span>
      </a>

      <p
        v-else-if="twitchStatus === 'offline'"
        class="inline-flex items-center gap-2.5 text-[14px] text-white/55"
      >
        <span class="h-2 w-2 shrink-0 rounded-full bg-white/35" aria-hidden="true" />
        <span>Twitch offline · Sigue las redes para avisos</span>
      </p>
    </div>
  </section>
</template>
