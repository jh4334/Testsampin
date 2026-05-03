import { useApp } from '@/store/AppContext'
import { todayString } from '@/utils/dateUtils'
import { Card } from '@/components/common/Card'

export function TodayNoteWidget() {
  const { state, saveDailyNote } = useApp()
  const today = todayString()
  const note = state.dailyNotes[today]

  return (
    <Card title="오늘 기록">
      <textarea
        className="w-full flex-1 resize-none text-sm text-gray-700 bg-transparent outline-none min-h-[120px] placeholder-gray-300"
        placeholder="오늘 있었던 일을 기록하세요..."
        value={note?.content ?? ''}
        onChange={e => saveDailyNote(today, e.target.value)}
      />
    </Card>
  )
}
