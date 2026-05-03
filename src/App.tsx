import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from '@/store/AppContext'
import { MainLayout } from '@/layouts/MainLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { TimetablePage } from '@/pages/TimetablePage'
import { SchedulePage } from '@/pages/SchedulePage'
import { MealsPage } from '@/pages/MealsPage'
import { TodoPage } from '@/pages/TodoPage'
import { DocumentsPage } from '@/pages/DocumentsPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { ROUTES } from '@/constants/routes'

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          <Route element={<MainLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
            <Route path={ROUTES.TIMETABLE} element={<TimetablePage />} />
            <Route path={ROUTES.SCHEDULE} element={<SchedulePage />} />
            <Route path={ROUTES.MEALS} element={<MealsPage />} />
            <Route path={ROUTES.TODO} element={<TodoPage />} />
            <Route path={ROUTES.DOCUMENTS} element={<DocumentsPage />} />
            <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
