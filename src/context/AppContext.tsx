import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { clients, currentClient, periods } from '@/data/mockData'
import type { Client, Language, Toast } from '@/types'

interface AppContextValue {
  client: Client
  setClientId: (id: string) => void
  period: string
  setPeriod: (period: string) => void
  language: Language
  setLanguage: (lang: Language) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toasts: Toast[]
  pushToast: (message: string, type?: Toast['type']) => void
  dismissToast: (id: string) => void
  pulseCheckedAt: string | null
  runPulseCheck: () => Promise<void>
  pulseChecking: boolean
  approvedExceptions: Set<string>
  approveException: (id: string) => void
  completedTasks: Set<string>
  completeTask: (id: string) => void
  availableClients: Client[]
  availablePeriods: string[]
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [clientId, setClientId] = useState(currentClient.id)
  const [period, setPeriod] = useState(periods[0])
  const [language, setLanguage] = useState<Language>('en')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [pulseCheckedAt, setPulseCheckedAt] = useState<string | null>(null)
  const [pulseChecking, setPulseChecking] = useState(false)
  const [approvedExceptions, setApprovedExceptions] = useState<Set<string>>(new Set())
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set())

  const client = useMemo(
    () => clients.find((c) => c.id === clientId) ?? currentClient,
    [clientId],
  )

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (message: string, type: Toast['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev, { id, message, type }])
      window.setTimeout(() => dismissToast(id), 3200)
    },
    [dismissToast],
  )

  const runPulseCheck = useCallback(async () => {
    setPulseChecking(true)
    await new Promise((r) => setTimeout(r, 1400))
    const now = new Date().toLocaleTimeString('en-SA', {
      hour: '2-digit',
      minute: '2-digit',
    })
    setPulseCheckedAt(now)
    setPulseChecking(false)
    pushToast('Pulse check complete. Financial nervous system refreshed.', 'success')
  }, [pushToast])

  const approveException = useCallback(
    (id: string) => {
      setApprovedExceptions((prev) => new Set(prev).add(id))
      pushToast('Decision recorded. Nerva will update the ledger.', 'success')
    },
    [pushToast],
  )

  const completeTask = useCallback(
    (id: string) => {
      setCompletedTasks((prev) => new Set(prev).add(id))
      pushToast('Close task approved and marked complete.', 'success')
    },
    [pushToast],
  )

  const value: AppContextValue = {
    client,
    setClientId,
    period,
    setPeriod,
    language,
    setLanguage,
    sidebarOpen,
    setSidebarOpen,
    toasts,
    pushToast,
    dismissToast,
    pulseCheckedAt,
    runPulseCheck,
    pulseChecking,
    approvedExceptions,
    approveException,
    completedTasks,
    completeTask,
    availableClients: clients,
    availablePeriods: periods,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
