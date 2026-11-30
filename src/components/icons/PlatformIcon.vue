<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [Number, String],
    default: 24,
  },
})
</script>

<template>
  <!-- Full-color official Twitch app badge -->
  <svg
    v-if="name === 'twitch'"
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#9146FF" />
    <path
      d="M12.5 9.5L9.5 13.75V27.5H14.5V30.5H17.5L20.5 27.5H25L30.5 22V9.5H12.5ZM28 20.75L24.5 24.25H19L16 27.25V24.25H12.25V12H28V20.75Z"
      fill="#FFFFFF"
    />
    <rect x="23" y="15" width="2.25" height="6" fill="#FFFFFF" />
    <rect x="17.75" y="15" width="2.25" height="6" fill="#FFFFFF" />
  </svg>

  <!-- Full-color official X app badge -->
  <svg
    v-else-if="name === 'x'"
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#0D0E14" stroke="rgba(255,255,255,0.18)" />
    <path
      d="M25.78 10.5H28.92L22.06 18.34L30.13 29H23.81L18.86 22.53L13.2 29H10.05L17.39 20.61L9.65 10.5H16.13L20.6 16.41L25.78 10.5ZM24.68 27.12H26.42L15.19 12.28H13.32L24.68 27.12Z"
      fill="#F5F3EF"
    />
  </svg>

  <!-- Full-color official Discord app badge -->
  <svg
    v-else-if="name === 'discord'"
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#5865F2" />
    <path
      d="M28.18 12.92A19.6 19.6 0 0 0 23.38 11.43C23.17 11.8 22.93 12.3 22.76 12.69A18.1 18.1 0 0 0 17.24 12.69C17.07 12.3 16.82 11.8 16.61 11.43A19.5 19.5 0 0 0 11.8 12.92C8.76 17.46 7.93 21.89 8.35 26.25A19.6 19.6 0 0 0 14.24 29.23C14.72 28.58 15.14 27.89 15.51 27.17A12.8 12.8 0 0 1 13.52 26.22C13.68 26.09 13.85 25.97 14.01 25.83C17.84 27.6 22.14 27.6 25.94 25.83C26.1 25.97 26.26 26.09 26.43 26.22A12.8 12.8 0 0 1 24.43 27.17C24.8 27.89 25.22 28.58 25.7 29.23A19.5 19.5 0 0 0 31.6 26.25C32.08 21.19 30.77 16.81 28.18 12.92ZM16.08 23.58C14.91 23.58 13.95 22.51 13.95 21.2C13.95 19.89 14.89 18.82 16.08 18.82C17.26 18.82 18.22 19.89 18.2 21.2C18.2 22.51 17.26 23.58 16.08 23.58ZM23.91 23.58C22.74 23.58 21.79 22.51 21.79 21.2C21.79 19.89 22.72 18.82 23.91 18.82C25.09 18.82 26.05 19.89 26.03 21.2C26.03 22.51 25.09 23.58 23.91 23.58Z"
      fill="#FFFFFF"
    />
  </svg>

  <!-- Full-color official TikTok app badge -->
  <svg
    v-else-if="name === 'tiktok'"
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#0D0E14" stroke="rgba(255,255,255,0.18)" />
    <g transform="translate(8 8)">
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3H12.45V15.4A2.59 2.59 0 0 1 9.86 18A2.59 2.59 0 0 1 7.27 15.4A2.59 2.59 0 0 1 10.67 12.95V9.79A5.71 5.71 0 0 0 4.15 15.4A5.71 5.71 0 0 0 9.86 21.11A5.71 5.71 0 0 0 15.57 15.4V9.01A7.35 7.35 0 0 0 19.85 10.39V7.3A4.3 4.3 0 0 1 16.6 5.82Z"
        fill="#25F4EE"
        transform="translate(-0.8 -0.7)"
      />
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3H12.45V15.4A2.59 2.59 0 0 1 9.86 18A2.59 2.59 0 0 1 7.27 15.4A2.59 2.59 0 0 1 10.67 12.95V9.79A5.71 5.71 0 0 0 4.15 15.4A5.71 5.71 0 0 0 9.86 21.11A5.71 5.71 0 0 0 15.57 15.4V9.01A7.35 7.35 0 0 0 19.85 10.39V7.3A4.3 4.3 0 0 1 16.6 5.82Z"
        fill="#FE2C55"
        transform="translate(0.8 0.7)"
      />
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3H12.45V15.4A2.59 2.59 0 0 1 9.86 18A2.59 2.59 0 0 1 7.27 15.4A2.59 2.59 0 0 1 10.67 12.95V9.79A5.71 5.71 0 0 0 4.15 15.4A5.71 5.71 0 0 0 9.86 21.11A5.71 5.71 0 0 0 15.57 15.4V9.01A7.35 7.35 0 0 0 19.85 10.39V7.3A4.3 4.3 0 0 1 16.6 5.82Z"
        fill="#FFFFFF"
      />
    </g>
  </svg>

  <!-- UI: Diagonal external arrow -->
  <svg
    v-else-if="name === 'arrow-up-right'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M6.5 17.5L17.5 6.5" />
    <path d="M8.5 6.5H17.5V15.5" />
  </svg>

  <!-- UI: Share nodes -->
  <svg
    v-else-if="name === 'share'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>

  <!-- UI: Check -->
  <svg
    v-else-if="name === 'check'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>

  <!-- UI: Play -->
  <svg
    v-else-if="name === 'play'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 5.14V19.14L19 12.14L8 5.14Z" />
  </svg>

  <!-- UI: Pause -->
  <svg
    v-else-if="name === 'pause'"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="6" y="4.5" width="3.8" height="15" rx="1" />
    <rect x="14.2" y="4.5" width="3.8" height="15" rx="1" />
  </svg>
</template>
