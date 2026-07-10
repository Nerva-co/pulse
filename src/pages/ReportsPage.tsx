import { ReportCard } from '@/components/cards/ReportCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { reports } from '@/data/mockData'

export function ReportsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Management Intelligence"
        title="Reports"
        description="Financial statements and management packs — explained by Nerva, not just exported."
      />

      <div className="animate-stagger grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  )
}
