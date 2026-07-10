import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { ToastStack } from '@/components/ui/ToastStack'
import { useApp } from '@/context/AppContext'
import { useEffect } from 'react'

export function AppLayout() {
  const { language } = useApp()

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  return (
    <div className="flex min-h-screen workspace-bg">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 overflow-x-hidden px-4 py-6 md:px-7 md:py-8 lg:px-10 lg:py-9">
          <div className="mx-auto max-w-[1180px] animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
      <ToastStack />
    </div>
  )
}
