import { useState } from 'react'
import { useApp } from '@/store/AppContext'
import { DAYS_ORDER, DAY_LABELS } from '@/utils/dateUtils'
import { subjectColor } from '@/utils/colorUtils'
import type { TimetableCell } from '@/types'

export function TimetablePage() {
  const { state, setTimetableCells } = useApp()
  const { timetableCells, timetableConfig } = state
  const [editing, setEditing] = useState<{ day: string; period: number } | null>(null)
  const [inputVal, setInputVal] = useState('')

  const periods = Array.from({ length: timetableConfig.periodCount }, (_, i) => i + 1)

  function cellFor(day: string, period: number) {
    return timetableCells.find(c => c.day === day && c.period === period)
  }

  function startEdit(day: string, period: number) {
    const cell = cellFor(day, period)
    setEditing({ day, period })
    setInputVal(cell?.subject ?? '')
  }

  function saveEdit() {
    if (!editing) return
    const existing = cellFor(editing.day, editing.period)
    if (inputVal.trim() === '') {
      setTimetableCells(timetableCells.filter(c => !(c.day === editing.day && c.period === editing.period)))
    } else if (existing) {
      setTimetableCells(timetableCells.map(c =>
        c.id === existing.id
          ? { ...c, subject: inputVal.trim(), color: subjectColor(inputVal.trim()) }
          : c
      ))
    } else {
      const newCell: TimetableCell = {
        id: crypto.randomUUID(),
        day: editing.day as TimetableCell['day'],
        period: editing.period,
        subject: inputVal.trim(),
        color: subjectColor(inputVal.trim()),
      }
      setTimetableCells([...timetableCells, newCell])
    }
    setEditing(null)
  }

  return (
    <div className="bg-white rounded-card shadow-card p-5">
      <h2 className="text-lg font-bold text-gray-800 mb-4">시간표 편집</h2>
      <p className="text-xs text-gray-400 mb-4">셀을 클릭해서 과목을 입력하세요. 비워두면 해당 교시가 삭제됩니다.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="w-12 py-2 text-gray-400 font-normal text-center">교시</th>
              {DAYS_ORDER.map(day => (
                <th key={day} className="py-2 text-center font-semibold text-gray-700">{DAY_LABELS[day]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map(p => (
              <tr key={p} className="border-t border-beige-200">
                <td className="text-center text-gray-400 py-1">{p}교시</td>
                {DAYS_ORDER.map(day => {
                  const cell = cellFor(day, p)
                  const isEditing = editing?.day === day && editing?.period === p
                  return (
                    <td key={day} className="py-1 px-1">
                      {isEditing ? (
                        <input
                          autoFocus
                          value={inputVal}
                          onChange={e => setInputVal(e.target.value)}
                          onBlur={saveEdit}
                          onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditing(null) }}
                          className="w-full text-center text-sm rounded outline-none border border-brand-orange px-1 py-1"
                        />
                      ) : (
                        <button
                          onClick={() => startEdit(day, p)}
                          className="w-full rounded py-1 px-2 text-sm font-medium hover:opacity-80 transition-opacity text-center"
                          style={{ backgroundColor: cell?.color ?? '#F3F4F6', color: cell ? '#374151' : '#D1D5DB' }}
                        >
                          {cell?.subject ?? '—'}
                        </button>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
