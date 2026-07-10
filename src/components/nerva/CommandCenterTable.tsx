import { useState } from 'react'
import { StatusBadge, RiskBadge } from '@/components/ui/StatusBadge'
import { Button } from '@/components/ui/Button'
import type { Client } from '@/types'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { formatSAR } from '@/lib/utils'

interface CommandCenterTableProps {
  clients: Client[]
}

export function CommandCenterTable({ clients }: CommandCenterTableProps) {
  const [selected, setSelected] = useState<Client | null>(null)
  const { setClientId, pushToast } = useApp()

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface/80 text-xs uppercase tracking-wider text-muted">
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Close %</th>
              <th className="px-4 py-3 font-semibold">AI Confidence</th>
              <th className="px-4 py-3 font-semibold">Attention</th>
              <th className="px-4 py-3 font-semibold">SLA</th>
              <th className="px-4 py-3 font-semibold">Risk</th>
              <th className="px-4 py-3 font-semibold">Owner</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr
                key={client.id}
                onClick={() => setSelected(client)}
                className="border-b border-border-soft last:border-0 cursor-pointer transition-colors hover:bg-surface/60"
              >
                <td className="px-4 py-3.5 font-medium text-ink">{client.name}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-border-soft">
                      <div
                        className={cn(
                          'h-full rounded-full',
                          client.closeProgress >= 90
                            ? 'bg-healthy'
                            : client.closeProgress >= 75
                              ? 'bg-calm'
                              : 'bg-warning',
                        )}
                        style={{ width: `${client.closeProgress}%` }}
                      />
                    </div>
                    <span className="font-medium">{client.closeProgress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 font-medium">{client.aiConfidence}%</td>
                <td className="px-4 py-3.5">
                  <span
                    className={cn(
                      'font-medium',
                      client.attentionItems > 5 ? 'text-signal' : client.attentionItems > 0 ? 'text-warning' : 'text-healthy',
                    )}
                  >
                    {client.attentionItems}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-muted">{client.sla}</td>
                <td className="px-4 py-3.5">
                  <RiskBadge risk={client.risk} />
                </td>
                <td className="px-4 py-3.5 text-muted">{client.owner}</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={client.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-card shadow-[var(--shadow-elevated)] animate-slide-in">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Client detail</p>
                <h3 className="text-lg font-semibold text-ink">{selected.name}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-muted hover:bg-surface hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3">
                <Info label="Industry" value={selected.industry} />
                <Info label="Location" value={selected.location} />
                <Info label="Revenue YTD" value={formatSAR(selected.revenueYtd)} />
                <Info label="Cash" value={formatSAR(selected.cashBalance)} />
                <Info label="Runway" value={`${selected.runwayMonths} months`} />
                <Info label="Employees" value={String(selected.employees)} />
                <Info label="ERP" value={selected.erp} />
                <Info label="Expenses" value={selected.expensePlatform} />
              </div>
              <div className="rounded-xl border border-border bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Close status</p>
                <p className="mt-2 text-2xl font-semibold text-ink">{selected.closeProgress}%</p>
                <p className="mt-1 text-sm text-muted">
                  AI confidence {selected.aiConfidence}% · {selected.attentionItems} attention items
                </p>
                <div className="mt-3 flex gap-2">
                  <StatusBadge status={selected.status} />
                  <RiskBadge risk={selected.risk} />
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                Nerva does the work first. Humans review decisions, exceptions, and judgment areas.
                Owner: <span className="font-medium text-ink">{selected.owner}</span> · SLA:{' '}
                <span className="font-medium text-ink">{selected.sla}</span>
              </p>
            </div>
            <div className="flex gap-2 border-t border-border p-5">
              <Button
                className="flex-1"
                onClick={() => {
                  setClientId(selected.id)
                  pushToast(`Switched context to ${selected.name}.`, 'success')
                  setSelected(null)
                }}
              >
                Open in Pulse
              </Button>
              <Button variant="outline" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface px-3 py-2.5">
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-ink">{value}</p>
    </div>
  )
}
