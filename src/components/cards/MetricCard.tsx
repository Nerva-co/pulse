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

export function MetricCard({ label, value, icon: Icon, tone = 'default', className }: MetricCardProps) {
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
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
        {Icon && <Icon className="h-4 w-4 text-muted" />}
      </div>
      <p className={cn('mt-2 text-2xl font-semibold tracking-tight', tones[tone])}>{value}</p>
    </Card>
  )
}
