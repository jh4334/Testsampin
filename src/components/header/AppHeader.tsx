import { Bell } from 'lucide-react'
import { useClock } from '@/hooks/useClock'
import { useWeather, weatherIcon } from '@/hooks/useWeather'
import { useApp } from '@/store/AppContext'

export function AppHeader() {
  const now = useClock()
  const { state } = useApp()
  const weather = useWeather(
    state.settings.weatherLat,
    state.settings.weatherLon,
    state.settings.showWeather,
  )

  const formattedDate = now.format('M월 D일 (ddd) HH:mm')
  const unread = state.notifications.filter(n => !n.isRead).length

  return (
    <header className="h-14 bg-beige-200 border-b border-beige-300 flex items-center justify-between px-5 shrink-0">
      <div className="flex items-center gap-4">
        <span className="text-lg font-bold text-gray-800">{formattedDate}</span>
        {weather && state.settings.showWeather && (
          <span className="text-sm text-gray-500 flex items-center gap-1">
            {weatherIcon(weather.weatherCode)} {weather.temp}°C
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <button className="relative p-1.5 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-beige-300 transition-colors">
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-orange rounded-full text-white text-[10px] flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
