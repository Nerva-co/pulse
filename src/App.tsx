import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from '@/context/AppContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { PulsePage } from '@/pages/PulsePage'
import { ClosePage } from '@/pages/ClosePage'
import { SignalsPage } from '@/pages/SignalsPage'
import { ActionsPage } from '@/pages/ActionsPage'
import { ReportsPage } from '@/pages/ReportsPage'
import { AskNervaPage } from '@/pages/AskNervaPage'
import { ConnectPage } from '@/pages/ConnectPage'
import { CommandCenterPage } from '@/pages/CommandCenterPage'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<PulsePage />} />
            <Route path="close" element={<ClosePage />} />
            <Route path="signals" element={<SignalsPage />} />
            <Route path="actions" element={<ActionsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="ask" element={<AskNervaPage />} />
            <Route path="connect" element={<ConnectPage />} />
            <Route path="command" element={<CommandCenterPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
