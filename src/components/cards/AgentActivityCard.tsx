import { Card, CardHeader } from '@/components/ui/Card'
import type { AgentActivity } from '@/types'
import { Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AgentActivityCardProps {
  activities: AgentActivity[]
  className?: string
}

export function AgentActivityCard({ activities, className }: AgentActivityCardProps) {
  return (
    <Card className={cn('p-6', className)}>
      <CardHeader
        title="What Nerva did this month"
        subtitle="Agent activity across your financial nervous system."
        action={
          <div className="flex items-center gap-1.5 rounded-full bg-nerva/10 px-2.5 py-1 text-xs font-semibold text-nerva">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nerva opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-nerva" />
            </span>
            Active
          </div>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {activities.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-3 rounded-xl border border-border-soft bg-surface/60 px-3.5 py-3"
          >
            <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-nerva" />
            <div>
              <p className="text-sm font-semibold text-ink">{a.value}</p>
              <p className="text-xs text-muted">{a.label}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
