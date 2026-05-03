import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { useApp } from '@/store/AppContext'
import { dayjs, getWeekDays, DAY_LABELS, DAYS_ORDER } from '@/utils/dateUtils'

const DAY_MAP: Record<number, string> = { 1: 'MON', 2: 'TUE', 3: 'WED', 4: 'THU', 5: 'FRI' }

export function TimetableCompactWidget() {
  const { state } = useApp()
  const [weekOffset, setWeekOffset] = useState(0)
  const baseDate = dayjs().add(weekOffset, 'week')
  const weekDays = getWeekDays(baseDate)
  const todayKey = DAY_MAP[dayjs().day()]

  const weekLabel = `${weekDays[0].format('M/D')} — ${weekDays[4].format('M/D')}`

  function cellFor(day: string, period: number) {
    return state.timetableCells.find(c => c.day === day && c.period === period)
  }

  return (
    <Card
      title="시간표"
      headerRight={
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <button onClick={() => setWeekOffset(o => o - 1)} className="hover:text-gray-600">
            <ChevronLeft size={14} />
          </button>
          <span>{weekLabel}</span>
          <button onClick={() => setWeekOffset(o => o + 1)} className="hover:text-gray-600">
            <ChevronRight size={14} />
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full text-[11px] border-collapse">
          <thead>
            <tr>
              <th className="w-5 text-gray-300" />
              {DAYS_ORDER.map((day, idx) => (
                <th
                  key={day}
                  className={`py-0.5 text-center font-medium ${day === todayKey && weekOffset === 0 ? 'text-brand-orange' : 'text-gray-500'}`}
                >
                  {DAY_LABELS[day]}<br />
                  <span className="text-[10px] text-gray-300">{weekDays[idx].format('D')}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: state.timetableConfig.periodCount }, (_, i) => i + 1).map(p => (
              <tr key={p}>
                <td className="text-center text-gray-300">{p}</td>
                {DAYS_ORDER.map(day => {
                  const cell = cellFor(day, p)
                  return (
                    <td key={day} className="py-0.5 px-0.5">
                      {cell ? (
                        <div
                          className="rounded text-center py-0.5 truncate"
                          style={{ backgroundColor: cell.color ?? '#E2E8F0' }}
                        >
                          {cell.subject}
                        </div>
                      ) : (
                        <div className="rounded text-center py-0.5 text-gray-200">—</div>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
