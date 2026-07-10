import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ExceptionItem } from '@/types'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'

interface AttentionCardProps {
  item: ExceptionItem
  className?: string
}

export function AttentionCard({ item, className }: AttentionCardProps) {
  const { approvedExceptions, approveException, pushToast } = useApp()
  const approved = approvedExceptions.has(item.id)

  const handleAction = (action: string) => {
    if (action === 'Approve' || action === 'Mark as Valid') {
      approveException(item.id)
      return
    }
    pushToast(`${action} initiated for “${item.title}”.`, 'info')
  }

  return (
    <Card
      className={cn(
        'relative overflow-hidden p-5 transition-all duration-300',
        approved && 'opacity-80',
        className,
      )}
    >
      {!approved && (
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-warning via-nerva to-transparent" />
      )}
      {approved && (
        <div className="absolute inset-y-0 left-0 w-[3px] bg-healthy" />
      )}

      <div className="mb-3 flex items-start justify-between gap-3 pl-2">
        <div>
          <h4 className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
            {item.title}
          </h4>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.description}</p>
        </div>
        <StatusBadge status={approved ? 'completed' : item.severity} />
      </div>

      <div className="mb-4 space-y-1.5 pl-2 text-[13px]">
        {item.amount && (
          <p className="text-ink">
            <span className="text-muted">Amount · </span>
            <span className="font-semibold tabular-nums">{item.amount}</span>
          </p>
        )}
        {item.confidence && (
          <p className="text-ink">
            <span className="text-muted">Confidence · </span>
            <span className="font-semibold">{item.confidence}</span>
          </p>
        )}
        {item.reason && <p className="text-muted">{item.reason}</p>}
        {item.recommendation && (
          <p className="text-ink">
            <span className="text-muted">Suggested treatment · </span>
            {item.recommendation}
          </p>
        )}
      </div>

      {!approved ? (
        <div className="flex flex-wrap gap-2 pl-2">
          {item.actions.map((action, i) => (
            <Button
              key={action}
              size="sm"
              variant={i === 0 ? 'primary' : 'outline'}
              onClick={() => handleAction(action)}
            >
              {action}
            </Button>
          ))}
        </div>
      ) : (
        <p className="pl-2 text-xs font-medium text-healthy">
          Decision recorded. Nerva will update the ledger.
        </p>
      )}
    </Card>
  )
}
