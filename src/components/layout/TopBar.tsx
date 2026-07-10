import { useApp } from '@/context/AppContext'
import { Menu, ChevronDown } from 'lucide-react'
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
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/80 glass-panel px-4 md:px-7">
      <button
        className="rounded-full p-2 text-muted hover:bg-black/[0.04] hover:text-ink lg:hidden cursor-pointer"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} />
      </button>

      <div className="flex flex-1 items-center gap-2 overflow-x-auto">
        <div className="relative">
          <select
            value={client.id}
            onChange={(e) => setClientId(e.target.value)}
            className="h-9 appearance-none rounded-full border border-border bg-white/70 py-0 pl-3.5 pr-8 text-sm font-semibold tracking-[-0.01em] text-ink outline-none transition-colors focus:border-nerva/30 focus:ring-2 focus:ring-nerva/10"
          >
            {availableClients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
        </div>

        <div className="relative">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="h-9 appearance-none rounded-full border border-border bg-white/70 py-0 pl-3.5 pr-8 text-sm text-ink outline-none transition-colors focus:border-nerva/30 focus:ring-2 focus:ring-nerva/10"
          >
            {availablePeriods.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full border border-border bg-white/50 px-3 py-1.5 text-[11px] text-muted sm:flex">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-healthy opacity-50" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-healthy" />
        </span>
        System sensing
      </div>

      <div className="flex items-center rounded-full border border-border bg-black/[0.03] p-0.5">
        {(['en', 'ar'] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={cn(
              'rounded-full px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] cursor-pointer transition-all',
              language === lang
                ? 'bg-white text-ink shadow-sm'
                : 'text-muted hover:text-ink',
            )}
          >
            {lang}
          </button>
        ))}
      </div>
    </header>
  )
}
