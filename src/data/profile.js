export const profile = {
  name: 'NaraYokai_vt',
  handle: '@NaraYokai_vt',
  tagline: 'VTuber · Directos, clips y comunidad',
  avatar: {
    src: 'https://unavatar.io/x/NaraYokai_vt',
    fallbackSrc: '/pfp.webp',
    alt: 'Foto de perfil de NaraYokai_vt',
  },
  backgroundVideo: {
    src: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1173010/b8968e6d9fb04c2fe911923a39d6121afa75169f.webm',
  },
  twitch: {
    broadcasterId: '903650668',
    channelUrl: 'https://www.twitch.tv/narayokai_vt',
    statusEndpoint: import.meta.env.VITE_TWITCH_STATUS_URL || '/api/twitch-status',
  },
  credit: {
    name: 'OPYTHA',
    email: 'contact.fedeval@gmail.com',
    subject: 'Work contact',
    startYear: 2024,
  },
}

export const links = [
  {
    id: 'twitch',
    platform: 'twitch',
    name: 'Twitch',
    handle: '@narayokai_vt',
    url: 'https://www.twitch.tv/narayokai_vt',
  },
  {
    id: 'x',
    platform: 'x',
    name: 'X (Twitter)',
    handle: '@NaraYokai_vt',
    url: 'https://x.com/NaraYokai_vt',
  },
  {
    id: 'discord',
    platform: 'discord',
    name: 'Discord',
    handle: 'Comunidad oficial',
    url: 'https://discord.com/invite/9KqGw4bDcH',
  },
  {
    id: 'tiktok',
    platform: 'tiktok',
    name: 'TikTok',
    handle: '@NaraYokai_vt',
    url: 'https://www.tiktok.com/@NaraYokai_vt',
  },
]
