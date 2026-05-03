import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { dayjs, getMonthDays } from '@/utils/dateUtils'
import { EVENT_COLOR_MAP } from '@/utils/colorUtils'
import type { CalendarEvent, EventColor } from '@/types'

const CATEGORIES = [
  { value: 'school', label: '학교 행사' },
  { value: 'class', label: '수업' },
  { value: 'exam', label: '시험' },
  { value: 'personal', label: '개인' },
  { value: 'holiday', label: '공휴일' },
] as const

const COLORS: EventColor[] = ['orange', 'blue', 'green', 'red', 'purple']

export function SchedulePage() {
  const { state, addEvent, removeEvent } = useApp()
  const [cursor, setCursor] = useState(dayjs())
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', date: dayjs().format('YYYY-MM-DD'), color: 'orange' as EventColor, category: 'school' as CalendarEvent['category'] })

  const cells = getMonthDays(cursor.year(), cursor.month())
  const today = dayjs()

  function eventsOn(dateStr: string) {
    return state.events.filter(e => e.date === dateStr)
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return
    addEvent({ id: crypto.randomUUID(), title: form.title.trim(), date: form.date, color: form.color, isAllDay: true, category: form.category })
    setShowForm(false)
    setForm(f => ({ ...f, title: '' }))
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-card shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setCursor(c => c.subtract(1, 'month'))} className="p-1 rounded hover:bg-beige-200"><ChevronLeft size={18} /></button>
            <h2 className="text-lg font-bold text-gray-800">{cursor.format('YYYY년 M월')}</h2>
            <button onClick={() => setCursor(c => c.add(1, 'month'))} className="p-1 rounded hover:bg-beige-200"><ChevronRight size={18} /></button>
          </div>
          <button onClick={() => setShowForm(s => !s)} className="flex items-center gap-1 text-sm bg-brand-orange text-white px-3 py-1.5 rounded-lg hover:bg-orange-600">
            <Plus size={14} /> 일정 추가
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAdd} className="mb-4 p-4 bg-beige-100 rounded-lg flex flex-wrap gap-3 items-end">
            <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="일정 제목" className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none flex-1 min-w-[150px]" />
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none" />
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as CalendarEvent['category'] }))} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none">
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <div className="flex gap-1">
              {COLORS.map(c => (
                <button type="button" key={c} onClick={() => setForm(f => ({ ...f, color: c }))}
                  className={`w-5 h-5 rounded-full ${EVENT_COLOR_MAP[c]} ${form.color === c ? 'ring-2 ring-offset-1 ring-gray-400' : ''}`} />
              ))}
            </div>
            <button type="submit" className="bg-brand-orange text-white px-3 py-1.5 rounded text-sm">저장</button>
          </form>
        )}

        <div className="grid grid-cols-7 text-center text-xs">
          {['월', '화', '수', '목', '금', '토', '일'].map(d => (
            <div key={d} className="py-2 font-medium text-gray-400">{d}</div>
          ))}
          {cells.map((day, idx) => {
            if (!day) return <div key={`e${idx}`} className="h-20 border border-beige-100" />
            const dateStr = day.format('YYYY-MM-DD')
            const isToday = day.isSame(today, 'day')
            const events = eventsOn(dateStr)
            return (
              <div key={dateStr} className="h-20 border border-beige-100 p-1 text-left overflow-hidden">
                <span className={`inline-flex w-6 h-6 items-center justify-center rounded-full mb-0.5 text-xs font-medium ${isToday ? 'bg-brand-orange text-white' : 'text-gray-700'}`}>
                  {day.date()}
                </span>
                {events.map(e => (
                  <div key={e.id} className="flex items-center justify-between group">
                    <span className={`flex-1 truncate text-[10px] text-white px-1 rounded ${EVENT_COLOR_MAP[e.color]}`}>{e.title}</span>
                    <button onClick={() => removeEvent(e.id)} className="opacity-0 group-hover:opacity-100 ml-0.5 text-gray-400 hover:text-red-500">
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
