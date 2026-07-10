import { SignalCard } from '@/components/cards/SignalCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { signals } from '@/data/mockData'

export function SignalsPage() {
  const critical = signals.filter((s) => s.severity === 'critical').length
  const attention = signals.filter((s) => s.severity === 'attention').length
  const opportunity = signals.filter((s) => s.severity === 'opportunity').length

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Business Signals"
        title="Nerva Signals"
        description="Nerva detected 7 signals in your business — patterns that need action, not just observation."
        action={
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-full bg-signal/10 px-3 py-1.5 font-semibold text-signal ring-1 ring-signal/15">
              {critical} Critical
            </span>
            <span className="rounded-full bg-warning/10 px-3 py-1.5 font-semibold text-warning ring-1 ring-warning/15">
              {attention} Attention
            </span>
            <span className="rounded-full bg-calm/10 px-3 py-1.5 font-semibold text-calm ring-1 ring-calm/15">
              {opportunity} Opportunity
            </span>
          </div>
        }
      />

      <div className="animate-stagger grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {signals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </div>
    </div>
  )
}
