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

const navItems = [
  { to: '/', label: 'Pulse', icon: Activity },
  { to: '/close', label: 'Close', icon: CalendarCheck2 },
  { to: '/signals', label: 'Signals', icon: Radio },
  { to: '/actions', label: 'Actions', icon: Workflow },
  { to: '/reports', label: 'Reports', icon: FileBarChart2 },
  { to: '/ask', label: 'Ask Nerva', icon: Brain },
  { to: '/connect', label: 'Connect', icon: Link2 },
  { to: '/command', label: 'Command Center', icon: LayoutDashboard },
]

export function Sidebar() {
  const { client, period, sidebarOpen, setSidebarOpen } = useApp()

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-ink text-white transition-transform duration-300 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-nerva">
              <span className="absolute h-2 w-2 rounded-full bg-white" />
              <span className="absolute h-5 w-5 rounded-full border border-white/50" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">Nerva OS</p>
              <p className="text-[10px] text-zinc-400">Financial Nervous System</p>
            </div>
          </div>
          <button
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 px-3 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100',
                )
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-2xl bg-white/5 p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Context
              </p>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-nerva">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nerva opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-nerva" />
                </span>
                AI active
              </div>
            </div>
            <p className="text-sm font-semibold text-white">{client.name}</p>
            <p className="mt-0.5 text-xs text-zinc-400">{period}</p>
            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="text-zinc-400">Close status</span>
                <span className="font-semibold text-white">{client.closeProgress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-nerva"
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
