import { CommandCenterTable } from '@/components/nerva/CommandCenterTable'
import { MetricCard } from '@/components/cards/MetricCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { Card, CardHeader } from '@/components/ui/Card'
import { StatusBadge, RiskBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import { clients, commandOverview, reviewerQueue } from '@/data/mockData'
import { useApp } from '@/context/AppContext'
import {
  Building2,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Landmark,
  FileWarning,
} from 'lucide-react'

export function CommandCenterPage() {
  const { pushToast } = useApp()

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Internal Cockpit"
        title="Nerva Command Center"
        description="Nerva does the work first. Humans review decisions, exceptions, and judgment areas."
      />

      <div className="animate-stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Active clients" value={commandOverview.activeClients} icon={Building2} />
        <MetricCard
          label="Closes on track"
          value={commandOverview.closesOnTrack}
          icon={CheckCircle2}
          tone="success"
        />
        <MetricCard
          label="Need attention"
          value={commandOverview.needAttention}
          icon={AlertTriangle}
          tone="warning"
        />
        <MetricCard
          label="At risk"
          value={commandOverview.atRisk}
          icon={ShieldAlert}
          tone="danger"
        />
        <MetricCard
          label="Tax exposure"
          value={commandOverview.taxExposure}
          icon={Landmark}
          tone="warning"
        />
        <MetricCard
          label="Unresolved docs"
          value={commandOverview.unresolvedDocuments.toLocaleString()}
          icon={FileWarning}
        />
      </div>

      <section>
        <div className="mb-4">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
            Client Operations
          </h2>
          <p className="mt-1 text-[13px] text-muted">
            Portfolio pulse across every nervous system Nerva is running.
          </p>
        </div>
        <CommandCenterTable clients={clients} />
      </section>

      <Card className="p-6">
        <CardHeader
          title="Reviewer Queue"
          subtitle="Exceptions and judgment areas awaiting professional review."
        />
        <div className="space-y-2">
          {reviewerQueue.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl border border-border-soft bg-surface/60 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold tracking-[-0.01em] text-ink">{item.title}</p>
                  <StatusBadge
                    status={item.type === 'Tax' ? 'attention' : 'in_progress'}
                    label={item.type}
                  />
                </div>
                <p className="mt-0.5 text-xs text-muted">{item.client}</p>
              </div>
              <div className="flex items-center gap-2">
                <RiskBadge risk={item.priority} />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => pushToast(`Opened review: ${item.title}`, 'info')}
                >
                  Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
