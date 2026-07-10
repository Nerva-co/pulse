import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-200 disabled:opacity-45 disabled:pointer-events-none cursor-pointer active:scale-[0.98]',
        {
          'bg-nerva text-white shadow-[var(--shadow-nerva)] hover:bg-nerva-deep':
            variant === 'primary',
          'bg-ink text-white hover:bg-graphite': variant === 'secondary',
          'bg-transparent text-muted hover:bg-black/[0.04] hover:text-ink': variant === 'ghost',
          'bg-signal/10 text-signal hover:bg-signal/15': variant === 'danger',
          'border border-border bg-white/80 text-ink backdrop-blur-sm hover:bg-white hover:border-black/12':
            variant === 'outline',
        },
        {
          'h-8 px-3.5 text-xs': size === 'sm',
          'h-10 px-4.5 text-sm': size === 'md',
          'h-11 px-5.5 text-sm': size === 'lg',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
