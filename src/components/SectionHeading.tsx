import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Reveal from '@/components/Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <Reveal className={cn('mb-14 md:mb-20', centered && 'text-center')}>
      <span
        className={cn(
          'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold',
          centered && 'justify-center',
        )}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
        {eyebrow}
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold" />
      </span>
      <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      {/* katana-slash underline */}
      <span
        className={cn(
          'mt-6 block h-1 w-24 -skew-x-[35deg] rounded-full bg-gradient-to-r from-primary via-gold to-flame',
          centered && 'mx-auto',
        )}
      />
      {description && (
        <p className={cn('mt-6 max-w-2xl text-base text-zinc-400 md:text-lg', centered && 'mx-auto')}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
