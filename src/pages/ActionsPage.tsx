import { ActionWorkflowCard } from '@/components/cards/ActionWorkflowCard'
import { actionWorkflows } from '@/data/mockData'

export function ActionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nerva">
          Smart Actions
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          Nerva Actions
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Turn financial signals into executed workflows.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {actionWorkflows.map((workflow) => (
          <ActionWorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </div>
    </div>
  )
}
