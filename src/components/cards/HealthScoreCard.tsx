import { Card } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { PulseLine } from '@/components/charts/PulseLine'
import { NeuralBackdrop } from '@/components/nerva/NeuralMark'
import { cn } from '@/lib/utils'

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
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (score / 100) * circumference

  return (
    <Card className={cn('relative overflow-hidden neural-mesh p-7 md:p-9', className)}>
      <NeuralBackdrop />
      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-start gap-6 md:gap-8">
          <div className="relative hidden shrink-0 sm:block">
            <svg width="112" height="112" viewBox="0 0 112 112" className="-rotate-90">
              <circle
                cx="56"
                cy="56"
                r="45"
                fill="none"
                stroke="rgba(255,77,166,0.1)"
                strokeWidth="6"
              />
              <circle
                cx="56"
                cy="56"
                r="45"
                fill="none"
                stroke="#FF4DA6"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="score-ring"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">
                {score}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                / 100
              </span>
            </div>
          </div>

          <div className="flex-1 pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nerva">
              Financial Health
            </p>
            <div className="mt-2 flex items-end gap-2 sm:hidden">
              <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-ink">
                {score}
              </span>
              <span className="mb-1.5 text-base text-muted">/ 100</span>
            </div>
            <p className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-ink md:text-[1.35rem]">
              {status}
            </p>
            <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-muted">{insight}</p>
            {checkedAt && (
              <p className="mt-4 text-xs font-medium text-nerva">
                Pulse refreshed at {checkedAt}
              </p>
            )}
          </div>
        </div>

        <div className="w-full max-w-md lg:w-[340px]">
          <PulseLine />
          <div className="mt-3 flex items-center justify-between">
            <p className="text-[11px] text-muted">Live signal stream</p>
            <StatusBadge status="healthy" label="Nervous system active" />
          </div>
        </div>
      </div>
    </Card>
  )
}
