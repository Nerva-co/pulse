import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export function Card({ children, className, onClick, hover }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-[22px] border border-border bg-card shadow-[var(--shadow-soft)]',
        hover &&
          'transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] hover:border-black/10 cursor-pointer',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-5 flex items-start justify-between gap-4', className)}>
      <div>
        <h3 className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  )
}
