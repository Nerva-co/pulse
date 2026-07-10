import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  tone?: 'default' | 'warning' | 'danger' | 'success' | 'nerva'
  className?: string
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  tone = 'default',
  className,
}: MetricCardProps) {
  const tones = {
    default: 'text-ink',
    warning: 'text-warning',
    danger: 'text-signal',
    success: 'text-healthy',
    nerva: 'text-nerva',
  }

  return (
    <Card className={cn('p-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        {Icon && <Icon className="h-3.5 w-3.5 text-muted/70" strokeWidth={1.75} />}
      </div>
      <p
        className={cn(
          'mt-2.5 font-display text-[1.35rem] font-semibold tracking-[-0.03em] tabular-nums',
          tones[tone],
        )}
      >
        {value}
      </p>
    </Card>
  )
}
