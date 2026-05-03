import { WeeklyTimetableWidget } from '@/components/widgets/WeeklyTimetableWidget'
import { MiniCalendarWidget } from '@/components/widgets/MiniCalendarWidget'
import { TodayNoteWidget } from '@/components/widgets/TodayNoteWidget'
import { TodoListWidget } from '@/components/widgets/TodoListWidget'
import { MemoWidget } from '@/components/widgets/MemoWidget'
import { TimetableCompactWidget } from '@/components/widgets/TimetableCompactWidget'

export function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <WeeklyTimetableWidget />
      <MiniCalendarWidget />
      <TodayNoteWidget />
      <TodoListWidget />
      <MemoWidget />
      <TimetableCompactWidget />
    </div>
  )
}
