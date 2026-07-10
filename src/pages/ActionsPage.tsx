import { ActionWorkflowCard } from '@/components/cards/ActionWorkflowCard'
import { PageHeader } from '@/components/nerva/PageHeader'
import { actionWorkflows } from '@/data/mockData'

export function ActionsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Smart Actions"
        title="Nerva Actions"
        description="Turn financial signals into executed workflows — collections, VAT recovery, suspense cleanup, and more."
      />

      <div className="animate-stagger grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {actionWorkflows.map((workflow) => (
          <ActionWorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </div>
    </div>
  )
}
