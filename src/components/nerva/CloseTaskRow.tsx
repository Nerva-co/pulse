import { useState } from 'react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import type { CloseTask } from '@/types'
import { useApp } from '@/context/AppContext'
import { ChevronDown, Bot, User, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CloseTaskRowProps {
  task: CloseTask
  index: number
}

export function CloseTaskRow({ task, index }: CloseTaskRowProps) {
  const [open, setOpen] = useState(false)
  const { completedTasks, completeTask, pushToast } = useApp()
  const isCompleted = task.status === 'completed' || completedTasks.has(task.id)
  const displayStatus = isCompleted && task.status !== 'completed' ? 'completed' : task.status

  return (
    <div className="border-b border-border-soft last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-surface/70 cursor-pointer"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-[11px] font-bold tabular-nums text-muted ring-1 ring-black/[0.04]">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p
              className={cn(
                'text-sm font-semibold tracking-[-0.01em]',
                isCompleted ? 'text-muted' : 'text-ink',
              )}
            >
              {task.name}
            </p>
            <StatusBadge status={displayStatus} />
          </div>
          <p className="mt-0.5 truncate text-[12px] text-muted">{task.summary}</p>
        </div>
        <div className="hidden items-center gap-4 text-xs text-muted md:flex">
          <span className="flex items-center gap-1">
            {task.owner === 'Nerva Agent' ? (
              <Bot className="h-3.5 w-3.5 text-nerva" />
            ) : (
              <User className="h-3.5 w-3.5" />
            )}
            {task.owner}
          </span>
          <span className="w-12 text-right font-medium text-ink">
            {isCompleted && task.status !== 'completed' ? 100 : task.confidence}%
          </span>
          <span className="w-24 text-right">{task.lastUpdated}</span>
        </div>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 text-muted transition-transform', open && 'rotate-180')}
        />
      </button>

      {open && (
        <div className="animate-fade-in border-t border-border-soft bg-surface/50 px-4 py-4 md:px-14">
          <div className="grid gap-4 md:grid-cols-2">
            <DetailBlock title="What Nerva checked" items={task.checked} />
            <DetailBlock title="What Nerva found" items={task.found} />
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                Suggested treatment
              </p>
              <p className="text-sm text-ink">{task.suggestedTreatment}</p>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                Required human decision
              </p>
              <p className="text-sm text-ink">{task.requiredDecision}</p>
            </div>
          </div>

          {task.relatedDocuments.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                Related documents
              </p>
              <div className="flex flex-wrap gap-2">
                {task.relatedDocuments.map((doc) => (
                  <button
                    key={doc}
                    onClick={() => pushToast(`Opening ${doc}…`, 'info')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs text-ink hover:bg-surface cursor-pointer"
                  >
                    <FileText className="h-3 w-3 text-muted" />
                    {doc}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!isCompleted && task.status !== 'not_started' && (
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => completeTask(task.id)}>
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => pushToast('Escalated to human reviewer.', 'info')}
              >
                Escalate
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted">{title}</p>
      {items.length === 0 ? (
        <p className="text-sm text-muted">Pending</p>
      ) : (
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-ink">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-nerva" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
