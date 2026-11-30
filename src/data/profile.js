export const profile = {
  name: 'NaraPlayVT',
  handle: '@NaraPlayVT',
  tagline: 'VTuber · Directos, clips y comunidad',
  avatar: {
    src: '/pfp.webp',
    alt: 'Ilustración de perfil de NaraPlayVT',
  },
  backgroundVideo: {
    src: 'https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/1173010/b8968e6d9fb04c2fe911923a39d6121afa75169f.webm',
  },
  twitch: {
    broadcasterId: '903650668',
    channelUrl: 'https://www.twitch.tv/naraplayvt',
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
    handle: '@naraplayvt',
    url: 'https://www.twitch.tv/naraplayvt',
  },
  {
    id: 'x',
    platform: 'x',
    name: 'X (Twitter)',
    handle: '@NaraPlayVT',
    url: 'https://twitter.com/NaraPlayVT',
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
    handle: '@naraplayvt',
    url: 'https://www.tiktok.com/@naraplayvt',
  },
]
