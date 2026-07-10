import { AskNervaPanel } from '@/components/nerva/AskNervaPanel'
import { PageHeader } from '@/components/nerva/PageHeader'

export function AskNervaPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Nerva Brain"
        title="Ask Nerva"
        description="Analytical answers grounded in your financial events, signals, and close state — not conversational filler."
      />

      <AskNervaPanel />
    </div>
  )
}
