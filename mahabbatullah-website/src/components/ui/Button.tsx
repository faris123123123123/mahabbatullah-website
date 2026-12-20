import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'gold' | 'ghostLight'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-ivory hover:bg-forest-deep',
  secondary: 'border border-forest/40 text-forest hover:bg-forest hover:text-ivory',
  gold: 'bg-gold text-forest-deep hover:bg-[#d3b886]',
  ghostLight: 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-forest',
}

export function Button({ variant = 'primary', className, href = '#', children, ...rest }: ButtonProps) {
  const external = /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[0.95rem] font-medium transition-colors duration-200',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  )
}
