import { Facebook, Instagram, Youtube } from 'lucide-react'
import type { SocialPlatform } from '../../data/socialMedia'

function TikTokIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19.6 6.7a4.9 4.9 0 0 1-3.8-4.2V2h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V9.3a6.3 6.3 0 1 0 5.4 6.2V9a8.2 8.2 0 0 0 4.8 1.5V7.1a4.8 4.8 0 0 1-1-.4z" />
    </svg>
  )
}

export function SocialIcon({ platform, size = 22, className }: { platform: SocialPlatform; size?: number; className?: string }) {
  switch (platform) {
    case 'instagram':
      return <Instagram size={size} className={className} aria-hidden="true" />
    case 'youtube':
      return <Youtube size={size} className={className} aria-hidden="true" />
    case 'facebook':
      return <Facebook size={size} className={className} aria-hidden="true" />
    case 'tiktok':
      return <TikTokIcon size={size} className={className} />
  }
}
