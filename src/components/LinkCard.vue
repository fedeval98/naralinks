<script setup>
import { computed } from 'vue'
import PlatformIcon from './icons/PlatformIcon.vue'

const props = defineProps({
  link: {
    type: Object,
    required: true,
  },
  twitchStatus: {
    type: String,
    default: 'unknown',
  },
  stream: {
    type: Object,
    default: null,
  },
  formattedViewers: {
    type: String,
    default: '',
  },
  index: {
    type: Number,
    default: 0,
  },
})

const isTwitch = computed(() => props.link.platform === 'twitch')
const isLive = computed(() => isTwitch.value && props.twitchStatus === 'live')

const desktopMeta = computed(() => {
  if (isLive.value && props.stream?.gameName) {
    return props.formattedViewers
      ? `${props.stream.gameName} · ${props.formattedViewers}`
      : props.stream.gameName
  }
  return props.link.handle
})

const ariaLabel = computed(() => {
  if (isLive.value) {
    return `${props.link.name} — En directo ahora (se abre en una nueva pestaña)`
  }
  return `${props.link.name} — ${props.link.handle} (se abre en una nueva pestaña)`
})
</script>

<template>
  <li
    class="enter-item list-none"
    :style="{ '--enter-delay': `${120 + index * 60}ms` }"
  >
    <a
      :href="link.url"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="ariaLabel"
      class="editorial-row group flex min-h-[70px] w-full items-center gap-4 px-2 py-4 text-left sm:min-h-[82px] sm:px-5 sm:py-5"
    >
      <!-- Official full-color platform icon (no nested box-in-box) -->
      <span class="shrink-0 transition-transform duration-200 group-hover:scale-[1.04]">
        <PlatformIcon :name="link.platform" :size="38" class="h-8 w-8 sm:h-10 sm:w-10" />
      </span>

      <!-- Platform name + desktop handle -->
      <span class="min-w-0 flex-1">
        <span
          class="block truncate text-[18px] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[20px]"
          translate="no"
        >
          {{ link.name }}
        </span>

        <!-- Desktop subtitle row (handle + optional inline LIVE marker) -->
        <span class="mt-1 hidden items-center gap-2.5 text-[14px] leading-snug text-muted sm:flex">
          <span class="truncate tabular-nums transition-colors duration-150 group-hover:text-ink/85">
            {{ desktopMeta }}
          </span>

          <span
            v-if="isLive"
            class="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-emerald-400"
          >
            <span class="relative flex h-2 w-2" aria-hidden="true">
              <span class="live-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live
          </span>

          <span
            v-else-if="isTwitch && twitchStatus === 'offline'"
            class="inline-flex shrink-0 items-center gap-1.5 text-[12px] text-white/45"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-white/35" aria-hidden="true" />
            Offline
          </span>
        </span>
      </span>

      <!-- Mobile right-aligned handle or live dot (matches editorial mobile comp) -->
      <span class="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <span
          v-if="isLive"
          class="relative flex h-2.5 w-2.5 sm:hidden"
          aria-hidden="true"
        >
          <span class="live-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
          <span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span
          v-else
          class="hidden max-w-[138px] truncate text-[14px] text-sand/85 min-[360px]:inline sm:hidden"
        >
          {{ link.handle }}
        </span>

        <span
          class="text-sand/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne sm:text-ink/70"
          aria-hidden="true"
        >
          <PlatformIcon name="arrow-up-right" :size="20" />
        </span>
      </span>
    </a>
  </li>
</template>
