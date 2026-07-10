import { AskNervaPanel } from '@/components/nerva/AskNervaPanel'

export function AskNervaPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
          Nerva Brain
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Ask Nerva
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Analytical answers grounded in your financial events, signals, and close state.
        </p>
      </div>

      <AskNervaPanel />
    </div>
  )
}
