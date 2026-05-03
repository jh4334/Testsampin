export interface TeacherProfile {
  name: string
  title: string
  school: string
  subject: string
  grade: number
  classNumber: number
  avatarUrl?: string
}

export type DayOfWeek = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI'

export interface TimetableCell {
  id: string
  day: DayOfWeek
  period: number
  subject: string
  classLabel?: string
  room?: string
  color?: string
}

export interface TimetableConfig {
  periodCount: number
  periodStartTimes: string[]
}

export type EventColor = 'orange' | 'blue' | 'green' | 'red' | 'purple' | 'gray'
export type EventCategory = 'school' | 'class' | 'exam' | 'personal' | 'holiday'

export interface CalendarEvent {
  id: string
  title: string
  date: string
  endDate?: string
  color: EventColor
  description?: string
  isAllDay: boolean
  category: EventCategory
}

export interface MealMenu {
  date: string
  lunch: string[]
  calories?: number
}

export type TodoPriority = 'high' | 'medium' | 'low'

export interface TodoItem {
  id: string
  text: string
  completed: boolean
  priority: TodoPriority
  dueDate?: string
  createdAt: string
  tags: string[]
}

export interface DailyNote {
  date: string
  content: string
  updatedAt: string
}

export interface Memo {
  id: string
  content: string
  color: 'yellow' | 'orange' | 'pink' | 'green' | 'blue'
  createdAt: string
  updatedAt: string
  isPinned: boolean
}

export type DocumentStatus = 'draft' | 'submitted' | 'approved' | 'rejected'

export interface ClassDocument {
  id: string
  title: string
  type: string
  status: DocumentStatus
  createdAt: string
  dueDate?: string
  notes?: string
}

export interface Notification {
  id: string
  message: string
  type: 'info' | 'warning' | 'success'
  isRead: boolean
  createdAt: string
}

export type DashboardWidgetId =
  | 'weeklyTimetable'
  | 'miniCalendar'
  | 'todayNote'
  | 'todoList'
  | 'memo'
  | 'timetableCompact'

export interface AppSettings {
  theme: 'beige' | 'white' | 'dark'
  showWeather: boolean
  weatherLat: number
  weatherLon: number
  dashboardWidgetVisible: Record<DashboardWidgetId, boolean>
}

export interface AppState {
  profile: TeacherProfile
  timetableCells: TimetableCell[]
  timetableConfig: TimetableConfig
  events: CalendarEvent[]
  todos: TodoItem[]
  dailyNotes: Record<string, DailyNote>
  memos: Memo[]
  documents: ClassDocument[]
  notifications: Notification[]
  settings: AppSettings
}
