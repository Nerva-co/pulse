import { HealthScoreCard } from '@/components/cards/HealthScoreCard'
import { SystemStatusCard } from '@/components/cards/SystemStatusCard'
import { AgentActivityCard } from '@/components/cards/AgentActivityCard'
import { AttentionCard } from '@/components/cards/AttentionCard'
import { Button } from '@/components/ui/Button'
import {
  agentActivities,
  attentionItems,
  financialSystems,
} from '@/data/mockData'
import { useApp } from '@/context/AppContext'
import { Loader2, FileText, Activity } from 'lucide-react'

export function PulsePage() {
  const { client, period, runPulseCheck, pulseChecking, pulseCheckedAt, pushToast } = useApp()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
            Nerva Pulse
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Your Business Pulse
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            {client.name} · {period} · The financial nervous system is sensing.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => runPulseCheck()}
            disabled={pulseChecking}
          >
            {pulseChecking ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Activity className="h-4 w-4" />
            )}
            {pulseChecking ? 'Checking…' : 'Run Pulse Check'}
          </Button>
          <Button
            onClick={() =>
              pushToast('Management report draft queued. Nerva is assembling the pack.', 'info')
            }
          >
            <FileText className="h-4 w-4" />
            Generate Management Report
          </Button>
        </div>
      </div>

      <HealthScoreCard
        score={82}
        status="Stable — 3 items need attention"
        insight="Your financial operations are mostly healthy. Nerva processed 4,281 financial events this month and detected 7 business signals."
        checkedAt={pulseCheckedAt}
      />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink">Four Nervous Systems</h2>
          <p className="text-xs text-muted">Accounting · Tax · Cash · Operations</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialSystems.map((system) => (
            <SystemStatusCard key={system.id} system={system} />
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <AgentActivityCard activities={agentActivities} className="lg:col-span-3" />
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-sm font-semibold text-ink">Needs Your Attention</h2>
          {attentionItems.map((item) => (
            <AttentionCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
