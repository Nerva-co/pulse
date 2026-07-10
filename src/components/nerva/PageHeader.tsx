import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function PageHeader({ eyebrow, title, description, action, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nerva opacity-50" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-nerva" />
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-nerva">
            {eyebrow}
          </p>
        </div>
        <h1 className="font-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.04em] text-ink md:text-[2.25rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex flex-wrap gap-2.5">{action}</div>}
    </div>
  )
}
