import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { useApp } from '@/store/AppContext'
import { dayjs, getMonthDays } from '@/utils/dateUtils'
import { EVENT_COLOR_MAP } from '@/utils/colorUtils'

export function MiniCalendarWidget() {
  const { state } = useApp()
  const [cursor, setCursor] = useState(dayjs())
  const today = dayjs()

  const year = cursor.year()
  const month = cursor.month()
  const cells = getMonthDays(year, month)

  function eventsOn(dateStr: string) {
    return state.events.filter(e => e.date === dateStr)
  }

  return (
    <Card
      title={`${cursor.format('YYYY년 M월')}`}
      headerRight={
        <div className="flex items-center gap-1">
          <button onClick={() => setCursor(c => c.subtract(1, 'month'))} className="p-0.5 rounded hover:bg-beige-200">
            <ChevronLeft size={14} />
          </button>
          <button onClick={() => setCursor(c => c.add(1, 'month'))} className="p-0.5 rounded hover:bg-beige-200">
            <ChevronRight size={14} />
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-7 text-center text-[11px]">
        {['월', '화', '수', '목', '금', '토', '일'].map(d => (
          <div key={d} className="py-1 font-medium text-gray-400">{d}</div>
        ))}
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />
          const dateStr = day.format('YYYY-MM-DD')
          const isToday = day.isSame(today, 'day')
          const dots = eventsOn(dateStr)
          return (
            <div key={dateStr} className="flex flex-col items-center py-0.5">
              <span
                className={`w-6 h-6 flex items-center justify-center rounded-full text-xs
                  ${isToday ? 'bg-brand-orange text-white font-bold' : 'text-gray-700'}`}
              >
                {day.date()}
              </span>
              <div className="flex gap-0.5 mt-0.5">
                {dots.slice(0, 3).map(e => (
                  <span key={e.id} className={`w-1 h-1 rounded-full ${EVENT_COLOR_MAP[e.color]}`} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
