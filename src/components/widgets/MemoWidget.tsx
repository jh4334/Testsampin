import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import { MEMO_COLOR_MAP } from '@/utils/colorUtils'
import type { Memo } from '@/types'

const COLORS = Object.keys(MEMO_COLOR_MAP) as (keyof typeof MEMO_COLOR_MAP)[]

export function MemoWidget() {
  const { state, saveMemo, removeMemo } = useApp()
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState('')
  const [color, setColor] = useState<keyof typeof MEMO_COLOR_MAP>('yellow')

  function handleAdd() {
    if (!draft.trim()) return
    const memo: Memo = {
      id: crypto.randomUUID(),
      content: draft.trim(),
      color,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false,
    }
    saveMemo(memo)
    setDraft('')
    setAdding(false)
  }

  return (
    <div className="bg-white rounded-card shadow-card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">메모</h3>
        <button onClick={() => setAdding(a => !a)} className="text-brand-orange hover:text-orange-600">
          <Plus size={16} />
        </button>
      </div>

      {adding && (
        <div className="flex flex-col gap-2">
          <div className="flex gap-1">
            {COLORS.map(c => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-5 h-5 rounded-full border-2 ${c === color ? 'border-gray-500' : 'border-transparent'} ${MEMO_COLOR_MAP[c].split(' ')[0]}`}
              />
            ))}
          </div>
          <textarea
            autoFocus
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder="메모 내용 입력..."
            className="text-xs text-gray-700 bg-transparent outline-none resize-none min-h-[60px]"
          />
          <div className="flex gap-2 justify-end">
            <button onClick={() => setAdding(false)} className="text-xs text-gray-400">취소</button>
            <button onClick={handleAdd} className="text-xs text-brand-orange font-medium">저장</button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {state.memos.length === 0 && !adding && (
          <p className="text-xs text-gray-300 text-center py-4">메모가 없습니다</p>
        )}
        {state.memos.map(m => (
          <div key={m.id} className={`relative rounded-lg p-3 border text-xs text-gray-700 ${MEMO_COLOR_MAP[m.color]}`}>
            <button
              onClick={() => removeMemo(m.id)}
              className="absolute top-1.5 right-1.5 text-gray-400 hover:text-gray-600"
            >
              <X size={12} />
            </button>
            <p className="whitespace-pre-wrap pr-4">{m.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
