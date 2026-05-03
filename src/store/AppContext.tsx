import { createContext, useContext, useCallback } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/utils/storageKeys'
import { DEFAULT_STATE } from '@/constants/defaults'
import type {
  AppState, TeacherProfile, TimetableCell, CalendarEvent,
  TodoItem, DailyNote, Memo, ClassDocument, AppSettings,
} from '@/types'

interface AppContextValue {
  state: AppState
  updateProfile: (p: Partial<TeacherProfile>) => void
  setTimetableCells: (cells: TimetableCell[]) => void
  addEvent: (e: CalendarEvent) => void
  removeEvent: (id: string) => void
  addTodo: (t: TodoItem) => void
  toggleTodo: (id: string) => void
  removeTodo: (id: string) => void
  saveDailyNote: (date: string, content: string) => void
  saveMemo: (memo: Memo) => void
  removeMemo: (id: string) => void
  addDocument: (d: ClassDocument) => void
  removeDocument: (id: string) => void
  updateSettings: (s: Partial<AppSettings>) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, DEFAULT_STATE.profile)
  const [timetableCells, setTimetableCells] = useLocalStorage(STORAGE_KEYS.TIMETABLE_CELLS, DEFAULT_STATE.timetableCells)
  const [timetableConfig] = useLocalStorage(STORAGE_KEYS.TIMETABLE_CONFIG, DEFAULT_STATE.timetableConfig)
  const [events, setEvents] = useLocalStorage(STORAGE_KEYS.EVENTS, DEFAULT_STATE.events)
  const [todos, setTodos] = useLocalStorage(STORAGE_KEYS.TODOS, DEFAULT_STATE.todos)
  const [dailyNotes, setDailyNotes] = useLocalStorage<Record<string, DailyNote>>(STORAGE_KEYS.DAILY_NOTES, DEFAULT_STATE.dailyNotes)
  const [memos, setMemos] = useLocalStorage(STORAGE_KEYS.MEMOS, DEFAULT_STATE.memos)
  const [documents, setDocuments] = useLocalStorage(STORAGE_KEYS.DOCUMENTS, DEFAULT_STATE.documents)
  const [notifications] = useLocalStorage(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_STATE.notifications)
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_STATE.settings)

  const state: AppState = {
    profile, timetableCells, timetableConfig, events, todos,
    dailyNotes, memos, documents, notifications, settings,
  }

  const updateProfile = useCallback((p: Partial<TeacherProfile>) => setProfile(prev => ({ ...prev, ...p })), [setProfile])

  const addEvent = useCallback((e: CalendarEvent) => setEvents(prev => [...prev, e]), [setEvents])
  const removeEvent = useCallback((id: string) => setEvents(prev => prev.filter(e => e.id !== id)), [setEvents])

  const addTodo = useCallback((t: TodoItem) => setTodos(prev => [...prev, t]), [setTodos])
  const toggleTodo = useCallback((id: string) => setTodos(prev =>
    prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  ), [setTodos])
  const removeTodo = useCallback((id: string) => setTodos(prev => prev.filter(t => t.id !== id)), [setTodos])

  const saveDailyNote = useCallback((date: string, content: string) => {
    setDailyNotes(prev => ({
      ...prev,
      [date]: { date, content, updatedAt: new Date().toISOString() },
    }))
  }, [setDailyNotes])

  const saveMemo = useCallback((memo: Memo) => {
    setMemos(prev => {
      const idx = prev.findIndex(m => m.id === memo.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = memo
        return next
      }
      return [...prev, memo]
    })
  }, [setMemos])
  const removeMemo = useCallback((id: string) => setMemos(prev => prev.filter(m => m.id !== id)), [setMemos])

  const addDocument = useCallback((d: ClassDocument) => setDocuments(prev => [...prev, d]), [setDocuments])
  const removeDocument = useCallback((id: string) => setDocuments(prev => prev.filter(d => d.id !== id)), [setDocuments])

  const updateSettings = useCallback((s: Partial<AppSettings>) => setSettings(prev => ({ ...prev, ...s })), [setSettings])

  return (
    <AppContext.Provider value={{
      state, updateProfile, setTimetableCells, addEvent, removeEvent,
      addTodo, toggleTodo, removeTodo, saveDailyNote, saveMemo, removeMemo,
      addDocument, removeDocument, updateSettings,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
