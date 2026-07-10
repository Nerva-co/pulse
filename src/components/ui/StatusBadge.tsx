import { cn } from '@/lib/utils'
import type {
  HealthStatus,
  RiskLevel,
  Severity,
  TaskStatus,
  WorkflowStatus,
  IntegrationStatus,
  ClientCloseStatus,
} from '@/types'

const statusStyles: Record<string, string> = {
  healthy: 'bg-healthy/10 text-healthy ring-1 ring-healthy/15',
  completed: 'bg-healthy/10 text-healthy ring-1 ring-healthy/15',
  ready: 'bg-healthy/10 text-healthy ring-1 ring-healthy/15',
  connected: 'bg-healthy/10 text-healthy ring-1 ring-healthy/15',
  opportunity: 'bg-calm/10 text-calm ring-1 ring-calm/15',
  attention: 'bg-warning/10 text-warning ring-1 ring-warning/15',
  needs_attention: 'bg-warning/10 text-warning ring-1 ring-warning/15',
  in_progress: 'bg-calm/10 text-calm ring-1 ring-calm/15',
  in_review: 'bg-calm/10 text-calm ring-1 ring-calm/15',
  almost_done: 'bg-calm/10 text-calm ring-1 ring-calm/15',
  needs_setup: 'bg-warning/10 text-warning ring-1 ring-warning/15',
  needs_approval: 'bg-warning/10 text-warning ring-1 ring-warning/15',
  action: 'bg-signal/10 text-signal ring-1 ring-signal/15',
  critical: 'bg-signal/10 text-signal ring-1 ring-signal/15',
  blocked: 'bg-signal/10 text-signal ring-1 ring-signal/15',
  at_risk: 'bg-signal/10 text-signal ring-1 ring-signal/15',
  not_started: 'bg-black/[0.04] text-muted ring-1 ring-black/[0.04]',
  coming_soon: 'bg-black/[0.04] text-muted ring-1 ring-black/[0.04]',
  draft: 'bg-black/[0.04] text-muted ring-1 ring-black/[0.04]',
  running: 'bg-nerva/10 text-nerva ring-1 ring-nerva/15',
  medium: 'bg-warning/10 text-warning ring-1 ring-warning/15',
  low: 'bg-healthy/10 text-healthy ring-1 ring-healthy/15',
  high: 'bg-signal/10 text-signal ring-1 ring-signal/15',
}

const labels: Record<string, string> = {
  healthy: 'Healthy',
  attention: 'Attention',
  action: 'Action Required',
  critical: 'Critical',
  opportunity: 'Opportunity',
  completed: 'Completed',
  in_progress: 'In Progress',
  needs_attention: 'Needs Attention',
  not_started: 'Not Started',
  ready: 'Ready',
  running: 'Running',
  needs_approval: 'Needs Approval',
  connected: 'Connected',
  needs_setup: 'Needs Setup',
  coming_soon: 'Coming Soon',
  in_review: 'In Review',
  blocked: 'Blocked',
  almost_done: 'Almost Done',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

interface StatusBadgeProps {
  status:
    | HealthStatus
    | TaskStatus
    | Severity
    | WorkflowStatus
    | IntegrationStatus
    | ClientCloseStatus
    | string
  className?: string
  label?: string
}

export function StatusBadge({ status, className, label }: StatusBadgeProps) {
  const key = status.toLowerCase().replace(/ /g, '_')
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em]',
        statusStyles[key] ?? 'bg-black/[0.04] text-muted',
        className,
      )}
    >
      {label ?? labels[key] ?? status}
    </span>
  )
}

export function RiskBadge({ risk, className }: { risk: RiskLevel; className?: string }) {
  return <StatusBadge status={risk} className={className} label={`${labels[risk]} risk`} />
}
