import { ReportCard } from '@/components/cards/ReportCard'
import { reports } from '@/data/mockData'

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
          Management Intelligence
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Reports
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Financial statements and management packs, explained by Nerva.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  )
}
