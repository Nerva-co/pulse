import { Card, CardHeader } from '@/components/ui/Card'
import type { AgentActivity } from '@/types'
import { cn } from '@/lib/utils'

interface AgentActivityCardProps {
  activities: AgentActivity[]
  className?: string
}

export function AgentActivityCard({ activities, className }: AgentActivityCardProps) {
  return (
    <Card className={cn('relative overflow-hidden p-6 md:p-7', className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-nerva/40 to-transparent" />
      <CardHeader
        title="What Nerva did this month"
        subtitle="Signals sensed, workflows executed, exceptions escalated."
        action={
          <div className="flex items-center gap-1.5 rounded-full bg-nerva/8 px-2.5 py-1 text-[11px] font-semibold text-nerva ring-1 ring-nerva/15">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nerva opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-nerva" />
            </span>
            Agent live
          </div>
        }
      />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {activities.map((a, i) => (
          <div
            key={a.id}
            className="group flex items-start gap-3.5 rounded-2xl border border-transparent bg-surface/70 px-3.5 py-3.5 transition-colors hover:border-border hover:bg-white"
          >
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-nerva/10 text-[10px] font-bold tabular-nums text-nerva">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div>
              <p className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
                {a.value}
              </p>
              <p className="mt-0.5 text-[12px] leading-snug text-muted">{a.label}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
