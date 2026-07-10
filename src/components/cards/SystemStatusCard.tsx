import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { FinancialSystem } from '@/types'
import { BookOpen, Landmark, Banknote, Cog } from 'lucide-react'
import { cn } from '@/lib/utils'

const icons = {
  accounting: BookOpen,
  tax: Landmark,
  cash: Banknote,
  operations: Cog,
}

interface SystemStatusCardProps {
  system: FinancialSystem
  className?: string
}

export function SystemStatusCard({ system, className }: SystemStatusCardProps) {
  const Icon = icons[system.id as keyof typeof icons] ?? Cog
  const scoreColor =
    system.score >= 85 ? 'text-healthy' : system.score >= 70 ? 'text-warning' : 'text-signal'

  return (
    <Card className={cn('p-5', className)} hover>
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface">
          <Icon className="h-5 w-5 text-ink" />
        </div>
        <StatusBadge status={system.status} />
      </div>
      <h4 className="text-sm font-semibold text-ink">{system.name}</h4>
      <div className="mt-2 flex items-baseline gap-1">
        <span className={cn('text-2xl font-semibold tracking-tight', scoreColor)}>
          {system.score}
        </span>
        <span className="text-xs text-muted">score</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{system.description}</p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border-soft">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-700',
            system.score >= 85 ? 'bg-healthy' : system.score >= 70 ? 'bg-warning' : 'bg-signal',
          )}
          style={{ width: `${system.score}%` }}
        />
      </div>
    </Card>
  )
}
