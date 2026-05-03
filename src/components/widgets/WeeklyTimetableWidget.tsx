import { Card } from '@/components/common/Card'
import { useApp } from '@/store/AppContext'
import { DAYS_ORDER, DAY_LABELS } from '@/utils/dateUtils'
import { dayjs } from '@/utils/dateUtils'

export function WeeklyTimetableWidget() {
  const { state } = useApp()
  const { timetableCells, timetableConfig } = state
  const today = dayjs().format('ddd').toUpperCase()
  const todayDayMap: Record<string, string> = { MON: '월', TUE: '화', WED: '수', THU: '목', FRI: '금' }
  const todayKey = (() => {
    const d = dayjs().day()
    const map: Record<number, string> = { 1: 'MON', 2: 'TUE', 3: 'WED', 4: 'THU', 5: 'FRI' }
    return map[d]
  })()
  void today
  void todayDayMap

  const periods = Array.from({ length: timetableConfig.periodCount }, (_, i) => i + 1)

  function cellFor(day: string, period: number) {
    return timetableCells.find(c => c.day === day && c.period === period)
  }

  return (
    <Card title="교사 주간시간표" className="col-span-1">
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr>
              <th className="w-8 py-1 text-gray-400 font-normal">교시</th>
              {DAYS_ORDER.map(day => (
                <th
                  key={day}
                  className={`py-1 font-medium ${day === todayKey ? 'text-brand-orange' : 'text-gray-600'}`}
                >
                  {DAY_LABELS[day]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map(p => (
              <tr key={p}>
                <td className="text-center text-gray-400 py-0.5">{p}</td>
                {DAYS_ORDER.map(day => {
                  const cell = cellFor(day, p)
                  return (
                    <td key={day} className="py-0.5 px-0.5">
                      {cell ? (
                        <div
                          className="rounded text-center py-1 px-1 text-[11px] font-medium truncate"
                          style={{ backgroundColor: cell.color ?? '#E2E8F0' }}
                        >
                          {cell.subject}
                        </div>
                      ) : (
                        <div className="rounded text-center py-1 bg-gray-50 text-gray-300">—</div>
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
