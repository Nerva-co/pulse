import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { PulseLine } from '@/components/charts/PulseLine'
import { cn } from '@/lib/utils'
import { Activity } from 'lucide-react'

interface HealthScoreCardProps {
  score: number
  status: string
  insight: string
  checkedAt?: string | null
  className?: string
}

export function HealthScoreCard({
  score,
  status,
  insight,
  checkedAt,
  className,
}: HealthScoreCardProps) {
  return (
    <Card className={cn('overflow-hidden neural-grid p-6 md:p-8', className)}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-nerva/10">
              <Activity className="h-4 w-4 text-nerva" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Financial Health
            </span>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-semibold tracking-tight text-ink md:text-6xl">
              {score}
            </span>
            <span className="mb-2 text-lg text-muted">/ 100</span>
          </div>
          <p className="mt-2 text-base font-medium text-ink">{status}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{insight}</p>
          {checkedAt && (
            <p className="mt-3 text-xs text-nerva">Last pulse check: {checkedAt}</p>
          )}
        </div>
        <div className="w-full max-w-md lg:w-80">
          <PulseLine />
          <div className="mt-2 flex justify-end">
            <StatusBadge status="healthy" label="Nervous system active" />
          </div>
        </div>
      </div>
    </Card>
  )
}
