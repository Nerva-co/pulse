import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ExceptionItem } from '@/types'
import { useApp } from '@/context/AppContext'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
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
    <Card className={cn('p-5', className)}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
              approved ? 'bg-healthy/10' : 'bg-warning/10',
            )}
          >
            {approved ? (
              <CheckCircle2 className="h-4 w-4 text-healthy" />
            ) : (
              <AlertCircle className="h-4 w-4 text-warning" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
            <p className="mt-1 text-sm text-muted">{item.description}</p>
          </div>
        </div>
        <StatusBadge status={approved ? 'completed' : item.severity} />
      </div>

      <div className="mb-4 space-y-1.5 pl-11 text-sm">
        {item.amount && (
          <p className="text-ink">
            <span className="text-muted">Amount: </span>
            <span className="font-medium">{item.amount}</span>
          </p>
        )}
        {item.confidence && (
          <p className="text-ink">
            <span className="text-muted">Confidence: </span>
            <span className="font-medium">{item.confidence}</span>
          </p>
        )}
        {item.reason && <p className="text-muted">{item.reason}</p>}
        {item.recommendation && (
          <p className="text-ink">
            <span className="text-muted">Recommendation: </span>
            {item.recommendation}
          </p>
        )}
      </div>

      {!approved && (
        <div className="flex flex-wrap gap-2 pl-11">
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
      )}
      {approved && (
        <p className="pl-11 text-xs font-medium text-healthy">Decision recorded by Nerva.</p>
      )}
    </Card>
  )
}
