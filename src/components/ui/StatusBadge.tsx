import { cn } from '@/lib/utils'
import type { HealthStatus, RiskLevel, Severity, TaskStatus, WorkflowStatus, IntegrationStatus, ClientCloseStatus } from '@/types'

const statusStyles: Record<string, string> = {
  healthy: 'bg-healthy/10 text-healthy',
  completed: 'bg-healthy/10 text-healthy',
  ready: 'bg-healthy/10 text-healthy',
  connected: 'bg-healthy/10 text-healthy',
  opportunity: 'bg-calm/10 text-calm',
  attention: 'bg-warning/10 text-warning',
  needs_attention: 'bg-warning/10 text-warning',
  in_progress: 'bg-calm/10 text-calm',
  in_review: 'bg-calm/10 text-calm',
  almost_done: 'bg-calm/10 text-calm',
  needs_setup: 'bg-warning/10 text-warning',
  needs_approval: 'bg-warning/10 text-warning',
  action: 'bg-signal/10 text-signal',
  critical: 'bg-signal/10 text-signal',
  blocked: 'bg-signal/10 text-signal',
  at_risk: 'bg-signal/10 text-signal',
  not_started: 'bg-zinc-100 text-muted',
  coming_soon: 'bg-zinc-100 text-muted',
  draft: 'bg-zinc-100 text-muted',
  running: 'bg-nerva/10 text-nerva',
  medium: 'bg-warning/10 text-warning',
  low: 'bg-healthy/10 text-healthy',
  high: 'bg-signal/10 text-signal',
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
  status: HealthStatus | TaskStatus | Severity | WorkflowStatus | IntegrationStatus | ClientCloseStatus | string
  className?: string
  label?: string
}

export function StatusBadge({ status, className, label }: StatusBadgeProps) {
  const key = status.toLowerCase().replace(/ /g, '_')
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
        statusStyles[key] ?? 'bg-zinc-100 text-muted',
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
