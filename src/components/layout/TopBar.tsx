import { useApp } from '@/context/AppContext'
import { Menu, Languages } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TopBar() {
  const {
    client,
    setClientId,
    period,
    setPeriod,
    language,
    setLanguage,
    setSidebarOpen,
    availableClients,
    availablePeriods,
  } = useApp()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-md md:px-6">
      <button
        className="rounded-xl p-2 text-muted hover:bg-surface hover:text-ink lg:hidden cursor-pointer"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex flex-1 items-center gap-2 overflow-x-auto">
        <select
          value={client.id}
          onChange={(e) => setClientId(e.target.value)}
          className="h-9 rounded-xl border border-border bg-card px-3 text-sm font-medium text-ink outline-none focus:border-nerva/40"
        >
          {availableClients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="h-9 rounded-xl border border-border bg-card px-3 text-sm text-ink outline-none focus:border-nerva/40"
        >
          {availablePeriods.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1 rounded-xl border border-border bg-surface p-0.5">
        <Languages className="ml-2 h-3.5 w-3.5 text-muted" />
        {(['en', 'ar'] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={cn(
              'rounded-lg px-2.5 py-1.5 text-xs font-semibold uppercase cursor-pointer transition-colors',
              language === lang ? 'bg-card text-ink shadow-sm' : 'text-muted hover:text-ink',
            )}
          >
            {lang}
          </button>
        ))}
      </div>
    </header>
  )
}
