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
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nerva/10">
            <Workflow className="h-5 w-5 text-nerva" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink">{workflow.title}</h4>
            <p className="mt-0.5 text-xs text-muted">{workflow.description}</p>
          </div>
        </div>
        <StatusBadge status={workflow.status} />
      </div>

      <ol className="mb-5 space-y-2">
        {workflow.steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-sm text-muted">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface text-[10px] font-semibold text-ink">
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
        <div className="rounded-xl bg-surface px-3 py-2">
          <p className="text-[10px] uppercase tracking-wider text-muted">Risk</p>
          <div className="mt-1">
            <RiskBadge risk={workflow.risk} />
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs text-muted">
        Required approvals: <span className="font-medium text-ink">{workflow.requiredApprovals}</span>
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() => pushToast(`${workflow.primaryAction}: “${workflow.title}” started.`, 'info')}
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
    <div className="rounded-xl bg-surface px-3 py-2">
      <div className="mb-1 flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <p className="text-sm font-medium text-ink">{value}</p>
    </div>
  )
}
