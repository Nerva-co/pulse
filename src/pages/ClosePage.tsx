import { CloseTaskRow } from '@/components/nerva/CloseTaskRow'
import { MetricCard } from '@/components/cards/MetricCard'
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
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
          Nerva Close
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Nerva Close
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          AI-powered monthly close for Saudi businesses.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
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
        <MetricCard label="Professional review" value="3 items" icon={ShieldAlert} tone="warning" />
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <CardHeader
            title="Close Workflow Checklist"
            subtitle="Nerva executes first. Humans review exceptions and judgment areas."
            className="mb-0"
          />
        </div>
        <div>
          {closeTasks.map((task, i) => (
            <CloseTaskRow key={task.id} task={task} index={i} />
          ))}
        </div>
      </Card>

      <div>
        <div className="mb-3">
          <h2 className="text-sm font-semibold text-ink">Saudi Compliance Controls</h2>
          <p className="mt-1 text-sm text-muted">
            Native checks for ZATCA, GOSI, Mudad, Qiwa, and related party exposure.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {complianceControls.map((control) => (
            <Card key={control.id} className="p-4" hover>
              <div className="mb-3 flex items-start justify-between gap-2">
                <StatusBadge status={control.status} />
                <RiskBadge risk={control.risk} />
              </div>
              <h4 className="text-sm font-semibold text-ink leading-snug">{control.name}</h4>
              <p className="mt-2 text-xs leading-relaxed text-muted">{control.summary}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
