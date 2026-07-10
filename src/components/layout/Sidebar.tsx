import { NavLink } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import {
  Activity,
  CalendarCheck2,
  Radio,
  Workflow,
  FileBarChart2,
  Brain,
  Link2,
  LayoutDashboard,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { NeuralMark } from '@/components/nerva/NeuralMark'

const navItems = [
  { to: '/', label: 'Pulse', icon: Activity, hint: 'Health' },
  { to: '/close', label: 'Close', icon: CalendarCheck2, hint: 'Control' },
  { to: '/signals', label: 'Signals', icon: Radio, hint: 'Sense' },
  { to: '/actions', label: 'Actions', icon: Workflow, hint: 'Act' },
  { to: '/reports', label: 'Reports', icon: FileBarChart2, hint: 'Recall' },
  { to: '/ask', label: 'Ask Nerva', icon: Brain, hint: 'Reason' },
  { to: '/connect', label: 'Connect', icon: Link2, hint: 'Organs' },
  { to: '/command', label: 'Command Center', icon: LayoutDashboard, hint: 'Cockpit' },
]

export function Sidebar() {
  const { client, period, sidebarOpen, setSidebarOpen } = useApp()

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col sidebar-neural text-white transition-transform duration-300 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <div className="flex items-center gap-3">
            <NeuralMark glowing />
            <div>
              <p className="font-display text-[15px] font-semibold tracking-[-0.03em]">
                Nerva OS
              </p>
              <p className="mt-0.5 text-[10px] font-medium tracking-[0.04em] text-zinc-500">
                Financial Nervous System
              </p>
            </div>
          </div>
          <button
            className="rounded-xl p-1.5 text-zinc-500 hover:bg-white/8 hover:text-white lg:hidden cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
            Navigate
          </p>
        </div>

        <nav className="flex-1 space-y-0.5 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white/[0.1] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                    : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      'h-4 w-4 shrink-0 transition-colors',
                      isActive ? 'text-nerva' : 'text-zinc-600 group-hover:text-zinc-400',
                    )}
                    strokeWidth={1.75}
                  />
                  <span className="flex-1 tracking-[-0.01em]">{item.label}</span>
                  <span
                    className={cn(
                      'text-[9px] font-semibold uppercase tracking-[0.12em]',
                      isActive ? 'text-nerva/70' : 'text-transparent group-hover:text-zinc-700',
                    )}
                  >
                    {item.hint}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4">
          <div className="rounded-[20px] border border-white/[0.06] bg-white/[0.04] p-4 backdrop-blur-sm">
            <div className="mb-3.5 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">
                Living context
              </p>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-nerva">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nerva opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-nerva" />
                </span>
                Sensing
              </div>
            </div>
            <p className="font-display text-sm font-semibold tracking-[-0.02em] text-white">
              {client.name}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">{period}</p>
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="text-zinc-500">Close control</span>
                <span className="font-semibold tabular-nums text-white">
                  {client.closeProgress}%
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-nerva-deep to-nerva"
                  style={{ width: `${client.closeProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
