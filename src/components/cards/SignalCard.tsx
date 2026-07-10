import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Signal } from '@/types'
import { useApp } from '@/context/AppContext'
import { Radio, TrendingUp, Landmark, Users, Receipt, Wallet, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const categoryIcons: Record<string, typeof Radio> = {
  Cash: Wallet,
  Profitability: TrendingUp,
  Tax: Landmark,
  Receivables: Users,
  Expenses: Receipt,
  Payroll: Users,
  Productivity: Sparkles,
}

interface SignalCardProps {
  signal: Signal
  className?: string
}

export function SignalCard({ signal, className }: SignalCardProps) {
  const { pushToast } = useApp()
  const Icon = categoryIcons[signal.category] ?? Radio

  return (
    <Card className={cn('flex flex-col p-5', className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface">
            <Icon className="h-5 w-5 text-ink" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {signal.category}
            </p>
            <h4 className="text-sm font-semibold text-ink">{signal.title}</h4>
          </div>
        </div>
        <StatusBadge status={signal.severity} />
      </div>

      <p className="text-sm font-medium leading-relaxed text-ink">{signal.summary}</p>

      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          Main drivers
        </p>
        <ul className="space-y-1.5">
          {signal.drivers.map((d) => (
            <li key={d} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-nerva" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <p className="mb-3 text-sm text-ink">
          <span className="font-medium">Recommended action: </span>
          <span className="text-muted">{signal.recommendedAction}</span>
        </p>
        <Button
          size="sm"
          onClick={() => pushToast(`${signal.actionLabel} started.`, 'info')}
        >
          {signal.actionLabel}
        </Button>
      </div>
    </Card>
  )
}
