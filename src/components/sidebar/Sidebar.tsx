import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Calendar, CalendarDays,
  UtensilsCrossed, NotebookPen, FileText, Settings, UserCircle2,
} from 'lucide-react'
import { clsx } from 'clsx'
import { NAV_ITEMS } from '@/constants/routes'
import { useApp } from '@/store/AppContext'

const ICON_MAP: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  Calendar: <Calendar size={18} />,
  CalendarDays: <CalendarDays size={18} />,
  UtensilsCrossed: <UtensilsCrossed size={18} />,
  NotebookPen: <NotebookPen size={18} />,
  FileText: <FileText size={18} />,
  Settings: <Settings size={18} />,
}

export function Sidebar() {
  const { state } = useApp()

  return (
    <aside className="w-[220px] shrink-0 bg-beige-100 border-r border-beige-300 flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-beige-300">
        <span className="text-xl font-bold text-brand-orange">샘핀</span>
        <p className="text-[11px] text-gray-400 mt-0.5">Teacher's Dashboard</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'text-brand-orange bg-brand-orange-light/40 border-r-2 border-brand-orange'
                  : 'text-gray-600 hover:bg-beige-200 hover:text-gray-800',
              )
            }
          >
            {ICON_MAP[item.icon]}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Profile */}
      <div className="px-5 py-4 border-t border-beige-300 flex items-center gap-3">
        <UserCircle2 size={32} className="text-gray-400 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-gray-700">{state.profile.name} {state.profile.title}</p>
          <p className="text-[11px] text-gray-400">{state.profile.school}</p>
        </div>
      </div>
    </aside>
  )
}
