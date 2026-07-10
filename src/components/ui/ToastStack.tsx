import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react'

export function ToastStack() {
  const { toasts, dismissToast } = useApp()

  if (!toasts.length) return null

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'animate-toast flex items-start gap-3 rounded-2xl border bg-card px-4 py-3 shadow-[var(--shadow-elevated)]',
            toast.type === 'success' && 'border-healthy/20',
            toast.type === 'warning' && 'border-warning/20',
            toast.type === 'info' && 'border-calm/20',
          )}
        >
          {toast.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-healthy" />}
          {toast.type === 'warning' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />}
          {toast.type === 'info' && <Info className="mt-0.5 h-4 w-4 shrink-0 text-calm" />}
          <p className="flex-1 text-sm text-ink">{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-muted hover:text-ink cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
