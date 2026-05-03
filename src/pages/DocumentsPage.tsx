import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useApp } from '@/store/AppContext'
import type { ClassDocument, DocumentStatus } from '@/types'

const STATUS_LABELS: Record<DocumentStatus, string> = {
  draft: '작성 중', submitted: '제출됨', approved: '승인됨', rejected: '반려됨',
}
const STATUS_COLOR: Record<DocumentStatus, string> = {
  draft: 'bg-gray-100 text-gray-600',
  submitted: 'bg-blue-100 text-blue-600',
  approved: 'bg-green-100 text-green-600',
  rejected: 'bg-red-100 text-red-600',
}

const DOC_TYPES = ['수업계획서', '가정통신문', '시험문제', '성적표', '행동발달상황', '기타']

export function DocumentsPage() {
  const { state, addDocument, removeDocument } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', type: '수업계획서', dueDate: '' })

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return
    const doc: ClassDocument = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      type: form.type,
      status: 'draft',
      createdAt: new Date().toISOString(),
      dueDate: form.dueDate || undefined,
    }
    addDocument(doc)
    setForm({ title: '', type: '수업계획서', dueDate: '' })
    setShowForm(false)
  }

  return (
    <div className="bg-white rounded-card shadow-card p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">수업 결재 관련 서류</h2>
        <button onClick={() => setShowForm(s => !s)} className="flex items-center gap-1 text-sm bg-brand-orange text-white px-3 py-1.5 rounded-lg hover:bg-orange-600">
          <Plus size={14} /> 서류 추가
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="flex flex-wrap gap-2 items-end p-4 bg-beige-100 rounded-xl">
          <input required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="서류 제목" className="flex-1 min-w-[160px] border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white" />
          <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white">
            {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none bg-white" />
          <button type="submit" className="bg-brand-orange text-white px-4 py-1.5 rounded text-sm">저장</button>
        </form>
      )}

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-beige-200 text-gray-400 text-xs">
            <th className="py-2 text-left font-medium">제목</th>
            <th className="py-2 text-left font-medium">종류</th>
            <th className="py-2 text-left font-medium">마감일</th>
            <th className="py-2 text-left font-medium">상태</th>
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {state.documents.length === 0 && (
            <tr><td colSpan={5} className="py-8 text-center text-gray-300">서류가 없습니다</td></tr>
          )}
          {state.documents.map(d => (
            <tr key={d.id} className="border-b border-beige-100 group">
              <td className="py-2.5 text-gray-800">{d.title}</td>
              <td className="py-2.5 text-gray-500">{d.type}</td>
              <td className="py-2.5 text-gray-500">{d.dueDate ?? '—'}</td>
              <td className="py-2.5">
                <span className={`text-[11px] px-2 py-0.5 rounded-full ${STATUS_COLOR[d.status]}`}>{STATUS_LABELS[d.status]}</span>
              </td>
              <td className="py-2.5">
                <button onClick={() => removeDocument(d.id)} className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
