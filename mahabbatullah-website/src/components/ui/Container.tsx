import type { ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

export function Container({ as: Tag = 'div', className, children }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full max-w-[1200px] px-4 min-[375px]:px-5 sm:px-8 lg:px-10', className)}>{children}</Tag>
}
