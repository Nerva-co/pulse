import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge, RiskBadge } from '@/components/ui/StatusBadge'
import type { Integration } from '@/types'
import { useApp } from '@/context/AppContext'
import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import {
  Database,
  CreditCard,
  Building2,
  ShieldCheck,
  Users,
  HardDrive,
  Mail,
  MessageCircle,
  Wallet,
  ShoppingCart,
  Store,
  Upload,
  Link2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const iconMap: Record<string, typeof Database> = {
  Odoo: Database,
  Sifi: CreditCard,
  'Bank Feeds': Building2,
  ZATCA: ShieldCheck,
  Mudad: Wallet,
  GOSI: Users,
  Qiwa: Users,
  'Google Drive': HardDrive,
  Email: Mail,
  WhatsApp: MessageCircle,
  Payroll: Wallet,
  Stripe: CreditCard,
  PayPal: CreditCard,
  POS: Store,
  'E-commerce': ShoppingCart,
  'Document Upload': Upload,
}

interface IntegrationCardProps {
  integration: Integration
  className?: string
}

export function IntegrationCard({ integration, className }: IntegrationCardProps) {
  const { pushToast } = useApp()
  const [open, setOpen] = useState(false)
  const Icon = iconMap[integration.name] ?? Link2

  return (
    <>
      <Card className={cn('flex flex-col p-5', className)} hover>
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface ring-1 ring-black/[0.04]">
            <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.75} />
          </div>
          <StatusBadge status={integration.status} />
        </div>
        <h4 className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
          {integration.name}
        </h4>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{integration.description}</p>

        {integration.lastSync && (
          <p className="mt-3 text-xs text-muted">
            Last sync: <span className="font-medium text-ink">{integration.lastSync}</span>
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {integration.dataTypes.slice(0, 3).map((d) => (
            <span key={d} className="rounded-md bg-surface px-2 py-0.5 text-[10px] text-muted">
              {d}
            </span>
          ))}
          {integration.dataTypes.length > 3 && (
            <span className="rounded-md bg-surface px-2 py-0.5 text-[10px] text-muted">
              +{integration.dataTypes.length - 3}
            </span>
          )}
        </div>

        {integration.health && (
          <div className="mt-3">
            <StatusBadge status={integration.health} label={`Health: ${integration.health}`} />
          </div>
        )}

        <div className="mt-auto pt-4">
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={() => {
              if (integration.status === 'coming_soon') {
                pushToast(`${integration.name} is coming soon.`, 'info')
              } else {
                setOpen(true)
              }
            }}
          >
            Configure
          </Button>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={`Configure ${integration.name}`}>
        <div className="space-y-4">
          <p className="text-sm text-muted">
            Connect {integration.name} to feed your financial nervous system.
          </p>
          <div className="rounded-xl bg-surface p-4 text-sm">
            <p className="font-medium text-ink">Data types</p>
            <p className="mt-1 text-muted">{integration.dataTypes.join(', ')}</p>
            {integration.lastSync && (
              <p className="mt-3 text-muted">
                Last sync: <span className="text-ink">{integration.lastSync}</span>
              </p>
            )}
            {integration.health && (
              <div className="mt-3">
                <RiskBadge risk={integration.health === 'healthy' ? 'low' : 'medium'} />
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                pushToast(`${integration.name} configuration saved.`, 'success')
                setOpen(false)
              }}
            >
              Save connection
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
