export type SocialPlatform = 'tiktok' | 'instagram' | 'youtube' | 'facebook'

export interface SocialLink {
  id: SocialPlatform
  name: string
  handle: string
  url: string
  description: string
}

// Akun resmi sesuai PRD FR-08.
export const socialMedia: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@mahabbatullahwamardhotillah',
    url: 'https://www.instagram.com/mahabbatullahwamardhotillah/',
    description: 'Kabar terbaru, kutipan, dan dokumentasi kegiatan.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@mahabbatullahwamardhotillah',
    url: 'https://www.youtube.com/@mahabbatullahwamardhotillah',
    description: 'Video yang lebih panjang untuk belajar dan merenung.',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@mahabbatullah.id',
    url: 'https://www.tiktok.com/@mahabbatullah.id',
    description: 'Video pendek yang mudah dibagikan.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Mahabbatullah Wamardhotillah',
    url: 'https://www.facebook.com/profile.php?id=61597369586679',
    description: 'Informasi dan percakapan bersama komunitas.',
  },
]
