import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/sidebar/Sidebar'
import { AppHeader } from '@/components/header/AppHeader'

export function MainLayout() {
  return (
    <div className="flex h-screen bg-beige-200 font-korean overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-5">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
