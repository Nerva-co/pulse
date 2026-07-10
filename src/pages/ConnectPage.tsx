import { IntegrationCard } from '@/components/cards/IntegrationCard'
import { integrations } from '@/data/mockData'

export function ConnectPage() {
  const connected = integrations.filter((i) => i.status === 'connected').length
  const needsSetup = integrations.filter((i) => i.status === 'needs_setup').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
            System Connections
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            Connect
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Connect the systems that feed your financial nervous system.
          </p>
        </div>
        <p className="text-sm text-muted">
          <span className="font-semibold text-healthy">{connected} connected</span>
          {' · '}
          <span className="font-semibold text-warning">{needsSetup} need setup</span>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </div>
  )
}
