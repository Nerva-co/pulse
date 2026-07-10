import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ReportMetric } from '@/types'
import { useApp } from '@/context/AppContext'
import {
  BarChart3,
  FileSpreadsheet,
  Wallet,
  Landmark,
  Users,
  Receipt,
  PieChart,
  FileText,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { arAgingData, cashFlowChartData, plChartData } from '@/data/mockData'

const icons: Record<string, typeof BarChart3> = {
  'Profit & Loss': BarChart3,
  'Balance Sheet': PieChart,
  'Cash Flow': Wallet,
  'VAT Summary': Landmark,
  'AR Aging': Users,
  'AP Aging': Receipt,
  'Expense Analysis': FileSpreadsheet,
  'Management Pack': FileText,
}

interface ReportCardProps {
  report: ReportMetric
  className?: string
}

export function ReportCard({ report, className }: ReportCardProps) {
  const { pushToast } = useApp()
  const Icon = icons[report.name] ?? FileText

  return (
    <Card className={cn('flex flex-col p-5', className)}>
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface ring-1 ring-black/[0.04]">
            <Icon className="h-[18px] w-[18px] text-ink" strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
              {report.name}
            </h4>
            <p className="mt-0.5 text-[11px] text-muted">{report.lastGenerated}</p>
          </div>
        </div>
        <StatusBadge
          status={report.status === 'Attention' ? 'attention' : report.status === 'Draft' ? 'not_started' : 'ready'}
          label={report.status}
        />
      </div>

      <div className="mb-4 h-20">
        <MiniChart type={report.chartType} name={report.name} />
      </div>

      <p className="mb-5 flex-1 text-[13px] leading-relaxed text-muted">{report.insight}</p>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => pushToast(`Opening ${report.name}…`, 'info')}>
          View
        </Button>
        <Button size="sm" variant="outline" onClick={() => pushToast(`${report.name} exported.`, 'success')}>
          Export
        </Button>
        <Button size="sm" variant="ghost" onClick={() => pushToast(`Ask Nerva about ${report.name}.`, 'info')}>
          Ask Nerva
        </Button>
      </div>
    </Card>
  )
}

function MiniChart({ type, name }: { type: ReportMetric['chartType']; name: string }) {
  if (name === 'Cash Flow' || type === 'area') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={cashFlowChartData}>
          <defs>
            <linearGradient id="cashFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4DA6" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#FF4DA6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" hide />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #E4E4E7', fontSize: 12 }}
            formatter={(v) => [`SAR ${v}M`, 'Cash']}
          />
          <Area type="monotone" dataKey="cash" stroke="#FF4DA6" fill="url(#cashFill)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  if (name === 'AR Aging' || name === 'AP Aging') {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={arAgingData}>
          <XAxis dataKey="name" hide />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #E4E4E7', fontSize: 12 }}
            formatter={(v) => [`SAR ${v}M`, 'Amount']}
          />
          <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={plChartData}>
        <XAxis dataKey="name" hide />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: '1px solid #E4E4E7', fontSize: 12 }}
          formatter={(v) => [`SAR ${v}M`, 'Revenue']}
        />
        <Bar dataKey="revenue" fill="#18181B" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
