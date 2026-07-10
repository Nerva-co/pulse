import { IntegrationCard } from '@/components/cards/IntegrationCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { integrations } from '@/data/mockData'

export function ConnectPage() {
  const connected = integrations.filter((i) => i.status === 'connected').length
  const needsSetup = integrations.filter((i) => i.status === 'needs_setup').length

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="System Connections"
        title="Connect"
        description="Connect the organs that feed your financial nervous system — ERP, banks, tax, payroll, and messaging."
        action={
          <p className="text-sm text-muted">
            <span className="font-semibold text-healthy">{connected} connected</span>
            {' · '}
            <span className="font-semibold text-warning">{needsSetup} need setup</span>
          </p>
        }
      />

      <div className="animate-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </div>
  )
}
