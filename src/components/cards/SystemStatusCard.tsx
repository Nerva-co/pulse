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

const systemLabels: Record<string, string> = {
  accounting: 'Ledger organ',
  tax: 'Compliance organ',
  cash: 'Liquidity organ',
  operations: 'Execution organ',
}

interface SystemStatusCardProps {
  system: FinancialSystem
  className?: string
}

export function SystemStatusCard({ system, className }: SystemStatusCardProps) {
  const Icon = icons[system.id as keyof typeof icons] ?? Cog
  const scoreColor =
    system.score >= 85 ? 'text-healthy' : system.score >= 70 ? 'text-warning' : 'text-signal'
  const barColor =
    system.score >= 85 ? 'bg-healthy' : system.score >= 70 ? 'bg-warning' : 'bg-signal'

  return (
    <Card className={cn('group relative overflow-hidden p-5', className)} hover>
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-nerva/[0.04] transition-transform duration-500 group-hover:scale-125" />
      <div className="relative">
        <div className="mb-5 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface ring-1 ring-black/[0.04]">
            <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.75} />
          </div>
          <StatusBadge status={system.status} />
        </div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          {systemLabels[system.id] ?? 'System'}
        </p>
        <h4 className="mt-1 font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
          {system.name}
        </h4>
        <div className="mt-3 flex items-baseline gap-1.5">
          <span className={cn('font-display text-[1.75rem] font-semibold tracking-[-0.04em]', scoreColor)}>
            {system.score}
          </span>
          <span className="text-[11px] text-muted">vitality</span>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">{system.description}</p>
        <div className="mt-5 h-1 overflow-hidden rounded-full bg-black/[0.05]">
          <div
            className={cn('h-full rounded-full transition-all duration-1000 ease-out', barColor)}
            style={{ width: `${system.score}%` }}
          />
        </div>
      </div>
    </Card>
  )
}
