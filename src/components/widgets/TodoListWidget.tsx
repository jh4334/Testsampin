import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Card } from '@/components/common/Card'
import { useApp } from '@/store/AppContext'
import type { TodoItem } from '@/types'

const PRIORITY_COLOR = {
  high: 'bg-red-400',
  medium: 'bg-yellow-400',
  low: 'bg-green-400',
}

export function TodoListWidget() {
  const { state, addTodo, toggleTodo, removeTodo } = useApp()
  const [input, setInput] = useState('')

  const pending = state.todos.filter(t => !t.completed).slice(0, 6)

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const todo: TodoItem = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority: 'medium',
      createdAt: new Date().toISOString(),
      tags: [],
    }
    addTodo(todo)
    setInput('')
  }

  return (
    <Card title="할 일 목록" className="col-span-1">
      <ul className="flex flex-col gap-1 min-h-[80px]">
        {pending.length === 0 && (
          <li className="text-xs text-gray-300 py-4 text-center">할 일이 없습니다</li>
        )}
        {pending.map(t => (
          <li key={t.id} className="flex items-center gap-2 group">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTodo(t.id)}
              className="accent-brand-orange w-3.5 h-3.5 shrink-0"
            />
            <span className={`text-xs flex-1 ${t.completed ? 'line-through text-gray-300' : 'text-gray-700'}`}>
              {t.text}
            </span>
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${PRIORITY_COLOR[t.priority]}`} />
            <button
              onClick={() => removeTodo(t.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-opacity"
            >
              <Trash2 size={12} />
            </button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleAdd} className="flex items-center gap-2 mt-1 border-t border-beige-200 pt-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="새 할 일 추가..."
          className="flex-1 text-xs outline-none bg-transparent placeholder-gray-300 text-gray-700"
        />
        <button type="submit" className="text-brand-orange hover:text-orange-600">
          <Plus size={16} />
        </button>
      </form>
    </Card>
  )
}
