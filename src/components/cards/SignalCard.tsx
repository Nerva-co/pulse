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

  const accent =
    signal.severity === 'critical'
      ? 'from-signal/80'
      : signal.severity === 'opportunity'
        ? 'from-calm/70'
        : signal.severity === 'healthy'
          ? 'from-healthy/70'
          : 'from-warning/70'

  return (
    <Card className={cn('relative flex flex-col overflow-hidden p-5', className)}>
      <div className={cn('absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent', accent)} />
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface ring-1 ring-black/[0.04]">
            <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              {signal.category} signal
            </p>
            <h4 className="mt-0.5 font-display text-sm font-semibold tracking-[-0.02em] text-ink">
              {signal.title}
            </h4>
          </div>
        </div>
        <StatusBadge status={signal.severity} />
      </div>

      <p className="text-[14px] font-medium leading-relaxed tracking-[-0.01em] text-ink">
        {signal.summary}
      </p>

      <div className="mt-5">
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          Main drivers
        </p>
        <ul className="space-y-2">
          {signal.drivers.map((d) => (
            <li key={d} className="flex gap-2.5 text-[13px] leading-snug text-muted">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-nerva" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6">
        <p className="mb-3.5 text-[13px] leading-relaxed text-ink">
          <span className="font-semibold">Recommended action · </span>
          <span className="text-muted">{signal.recommendedAction}</span>
        </p>
        <Button size="sm" onClick={() => pushToast(`${signal.actionLabel} started.`, 'info')}>
          {signal.actionLabel}
        </Button>
      </div>
    </Card>
  )
}
