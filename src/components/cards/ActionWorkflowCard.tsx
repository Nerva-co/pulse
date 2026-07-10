import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge, RiskBadge } from '@/components/ui/StatusBadge'
import type { ActionWorkflow } from '@/types'
import { useApp } from '@/context/AppContext'
import { Workflow, Clock, Bot, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ActionWorkflowCardProps {
  workflow: ActionWorkflow
  className?: string
}

export function ActionWorkflowCard({ workflow, className }: ActionWorkflowCardProps) {
  const { pushToast } = useApp()

  return (
    <Card className={cn('flex flex-col p-5', className)}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-nerva/8 ring-1 ring-nerva/15">
            <Workflow className="h-[18px] w-[18px] text-nerva" strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
              {workflow.title}
            </h4>
            <p className="mt-0.5 text-[12px] text-muted">{workflow.description}</p>
          </div>
        </div>
        <StatusBadge status={workflow.status} />
      </div>

      <ol className="mb-5 space-y-2">
        {workflow.steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-[13px] text-muted">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface text-[10px] font-bold tabular-nums text-ink ring-1 ring-black/[0.04]">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      <div className="mb-5 grid grid-cols-2 gap-2">
        <Meta icon={Clock} label="Time saved" value={workflow.timeSaved} />
        <Meta icon={Bot} label="Automation" value={workflow.automationLevel} />
        <Meta icon={Shield} label="Owner" value={workflow.owner} />
        <div className="rounded-2xl bg-surface px-3 py-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Risk</p>
          <div className="mt-1.5">
            <RiskBadge risk={workflow.risk} />
          </div>
        </div>
      </div>

      <p className="mb-4 text-[12px] text-muted">
        Required approvals ·{' '}
        <span className="font-medium text-ink">{workflow.requiredApprovals}</span>
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() =>
            pushToast(`${workflow.primaryAction}: “${workflow.title}” started.`, 'info')
          }
        >
          {workflow.primaryAction}
        </Button>
        {workflow.secondaryAction && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => pushToast(`${workflow.secondaryAction} opened.`, 'info')}
          >
            {workflow.secondaryAction}
          </Button>
        )}
      </div>
    </Card>
  )
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl bg-surface px-3 py-2.5">
      <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
        <Icon className="h-3 w-3" strokeWidth={1.75} />
        {label}
      </div>
      <p className="text-sm font-semibold tracking-[-0.01em] text-ink">{value}</p>
    </div>
  )
}
