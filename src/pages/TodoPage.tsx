import { useState } from 'react'
import { Plus, Trash2, Check } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import type { TodoItem, TodoPriority } from '@/types'

const PRIORITY_LABELS: Record<TodoPriority, string> = { high: '높음', medium: '보통', low: '낮음' }
const PRIORITY_COLOR: Record<TodoPriority, string> = {
  high: 'bg-red-100 text-red-600',
  medium: 'bg-yellow-100 text-yellow-600',
  low: 'bg-green-100 text-green-600',
}

type Filter = 'all' | 'pending' | 'done'

export function TodoPage() {
  const { state, addTodo, toggleTodo, removeTodo } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState<TodoPriority>('medium')
  const [dueDate, setDueDate] = useState('')

  const filtered = state.todos.filter(t => {
    if (filter === 'pending') return !t.completed
    if (filter === 'done') return t.completed
    return true
  })

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    const todo: TodoItem = {
      id: crypto.randomUUID(),
      text: input.trim(),
      completed: false,
      priority,
      dueDate: dueDate || undefined,
      createdAt: new Date().toISOString(),
      tags: [],
    }
    addTodo(todo)
    setInput('')
    setDueDate('')
  }

  return (
    <div className="bg-white rounded-card shadow-card p-5 flex flex-col gap-4">
      <h2 className="text-lg font-bold text-gray-800">할일 노트</h2>

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2 items-end p-4 bg-beige-100 rounded-xl">
        <input required value={input} onChange={e => setInput(e.target.value)} placeholder="새 할 일..." className="flex-1 min-w-[180px] border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white" />
        <select value={priority} onChange={e => setPriority(e.target.value as TodoPriority)} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white">
          {(Object.entries(PRIORITY_LABELS)).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white" />
        <button type="submit" className="bg-brand-orange text-white px-4 py-1.5 rounded text-sm flex items-center gap-1">
          <Plus size={14} /> 추가
        </button>
      </form>

      <div className="flex gap-2">
        {(['all', 'pending', 'done'] as Filter[]).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1 rounded-full ${filter === f ? 'bg-brand-orange text-white' : 'bg-beige-100 text-gray-500 hover:bg-beige-200'}`}>
            {{ all: '전체', pending: '미완료', done: '완료' }[f]}
          </button>
        ))}
      </div>

      <ul className="flex flex-col divide-y divide-beige-100">
        {filtered.length === 0 && <li className="py-8 text-center text-gray-300 text-sm">할 일이 없습니다</li>}
        {filtered.map(t => (
          <li key={t.id} className="flex items-center gap-3 py-2.5 group">
            <button onClick={() => toggleTodo(t.id)} className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${t.completed ? 'bg-brand-orange border-brand-orange' : 'border-gray-300 hover:border-brand-orange'}`}>
              {t.completed && <Check size={11} className="text-white" />}
            </button>
            <span className={`flex-1 text-sm ${t.completed ? 'line-through text-gray-300' : 'text-gray-700'}`}>{t.text}</span>
            {t.dueDate && <span className="text-xs text-gray-400">{t.dueDate}</span>}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${PRIORITY_COLOR[t.priority]}`}>{PRIORITY_LABELS[t.priority]}</span>
            <button onClick={() => removeTodo(t.id)} className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-opacity">
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
