import { SignalCard } from '@/components/cards/SignalCard'
import { signals } from '@/data/mockData'

export function SignalsPage() {
  const critical = signals.filter((s) => s.severity === 'critical').length
  const attention = signals.filter((s) => s.severity === 'attention').length
  const opportunity = signals.filter((s) => s.severity === 'opportunity').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
            Business Signals
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Nerva Signals
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Nerva detected 7 signals in your business.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-signal/10 px-3 py-1 font-semibold text-signal">
            {critical} Critical
          </span>
          <span className="rounded-full bg-warning/10 px-3 py-1 font-semibold text-warning">
            {attention} Attention
          </span>
          <span className="rounded-full bg-calm/10 px-3 py-1 font-semibold text-calm">
            {opportunity} Opportunity
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {signals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </div>
    </div>
  )
}
