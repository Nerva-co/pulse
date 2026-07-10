import { CloseTaskRow } from '@/components/nerva/CloseTaskRow'
import { MetricCard } from '@/components/cards/MetricCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { Card, CardHeader } from '@/components/ui/Card'
import { StatusBadge, RiskBadge } from '@/components/ui/StatusBadge'
import { closeTasks, complianceControls } from '@/data/mockData'
import { useApp } from '@/context/AppContext'
import { Bot, Clock, ShieldAlert, CheckCircle2 } from 'lucide-react'

export function ClosePage() {
  const { client, period, completedTasks } = useApp()

  const completedCount =
    closeTasks.filter((t) => t.status === 'completed').length +
    [...completedTasks].filter((id) => {
      const task = closeTasks.find((t) => t.id === id)
      return task && task.status !== 'completed'
    }).length

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Nerva Close"
        title="Monthly Close Control"
        description="AI-powered monthly close for Saudi businesses. Nerva executes the workflow. Humans review judgment."
      />

      <div className="animate-stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Client" value={client.name} />
        <MetricCard label="Period" value={period.split(' ')[0]} />
        <MetricCard
          label="Close progress"
          value={`${completedCount} of 18`}
          icon={CheckCircle2}
          tone="nerva"
        />
        <MetricCard label="AI confidence" value={`${client.aiConfidence}%`} icon={Bot} tone="success" />
        <MetricCard label="Est. completion" value="2 days" icon={Clock} />
        <MetricCard label="Human review" value="3 items" icon={ShieldAlert} tone="warning" />
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-border px-6 py-5">
          <CardHeader
            title="Close Workflow"
            subtitle="Eighteen control points. Nerva clears what it can. Exceptions rise to you."
            className="mb-0"
          />
        </div>
        <div>
          {closeTasks.map((task, i) => (
            <CloseTaskRow key={task.id} task={task} index={i} />
          ))}
        </div>
      </Card>

      <section>
        <div className="mb-4">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
            Saudi Compliance Controls
          </h2>
          <p className="mt-1 text-[13px] text-muted">
            Native checks for ZATCA, GOSI, Mudad, Qiwa, and related party exposure.
          </p>
        </div>
        <div className="animate-stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {complianceControls.map((control) => (
            <Card key={control.id} className="p-4" hover>
              <div className="mb-3 flex items-start justify-between gap-2">
                <StatusBadge status={control.status} />
                <RiskBadge risk={control.risk} />
              </div>
              <h4 className="font-display text-sm font-semibold leading-snug tracking-[-0.02em] text-ink">
                {control.name}
              </h4>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">{control.summary}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
