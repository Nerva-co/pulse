import { HealthScoreCard } from '@/components/cards/HealthScoreCard'
import { SystemStatusCard } from '@/components/cards/SystemStatusCard'
import { AgentActivityCard } from '@/components/cards/AgentActivityCard'
import { AttentionCard } from '@/components/cards/AttentionCard'
import { PageHeader } from '@/components/nerva/PageHeader'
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
    <div className="space-y-8">
      <PageHeader
        eyebrow="Nerva Pulse"
        title="Your Business Pulse"
        description={`${client.name} · ${period}. Cash is the blood. Systems are the organs. Nerva is sensing.`}
        action={
          <>
            <Button variant="outline" onClick={() => runPulseCheck()} disabled={pulseChecking}>
              {pulseChecking ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Activity className="h-4 w-4" strokeWidth={1.75} />
              )}
              {pulseChecking ? 'Sensing…' : 'Run Pulse Check'}
            </Button>
            <Button
              onClick={() =>
                pushToast('Management report draft queued. Nerva is assembling the pack.', 'info')
              }
            >
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              Generate Management Report
            </Button>
          </>
        }
      />

      <HealthScoreCard
        score={82}
        status="Stable — 3 items need attention"
        insight="Your financial operations are mostly healthy. Nerva processed 4,281 financial events this month and detected 7 business signals."
        checkedAt={pulseCheckedAt}
      />

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
              Four Nervous Systems
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Organs of the business — sensed continuously by Nerva.
            </p>
          </div>
        </div>
        <div className="animate-stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialSystems.map((system) => (
            <SystemStatusCard key={system.id} system={system} />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        <AgentActivityCard activities={agentActivities} className="lg:col-span-3" />
        <section className="space-y-3 lg:col-span-2">
          <div>
            <h2 className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
              Needs Your Attention
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Escalated for professional judgment.
            </p>
          </div>
          {attentionItems.map((item) => (
            <AttentionCard key={item.id} item={item} />
          ))}
        </section>
      </div>
    </div>
  )
}
