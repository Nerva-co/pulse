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
        'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
        {
          'bg-nerva text-white hover:bg-[#e64496] shadow-sm': variant === 'primary',
          'bg-ink text-white hover:bg-graphite': variant === 'secondary',
          'bg-transparent text-muted hover:bg-border-soft hover:text-ink': variant === 'ghost',
          'bg-signal/10 text-signal hover:bg-signal/15': variant === 'danger',
          'border border-border bg-card text-ink hover:bg-surface': variant === 'outline',
        },
        {
          'h-8 px-3 text-xs': size === 'sm',
          'h-10 px-4 text-sm': size === 'md',
          'h-11 px-5 text-sm': size === 'lg',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
