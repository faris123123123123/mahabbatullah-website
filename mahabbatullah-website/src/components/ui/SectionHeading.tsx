import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  id?: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({ id, title, description, tone = 'light', className }: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 id={id} className={cn('text-[clamp(1.8rem,6.5vw,1.9rem)] sm:text-4xl lg:text-[2.75rem]', dark ? 'text-ivory' : 'text-forest')}>
        {title}
      </h2>
      {description ? (
        <p className={cn('mt-5 max-w-xl text-[1.0625rem]', dark ? 'text-ivory/80' : 'text-charcoal/80')}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
