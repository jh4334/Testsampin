import { useState } from 'react'
import { dayjs } from '@/utils/dateUtils'

const SAMPLE_MENUS: Record<string, string[]> = {
  '월': ['쌀밥', '된장찌개', '제육볶음', '시금치나물', '김치'],
  '화': ['쌀밥', '미역국', '돈까스', '콘샐러드', '깍두기'],
  '수': ['볶음밥', '계란국', '떡갈비', '도라지무침', '총각김치'],
  '목': ['쌀밥', '순두부찌개', '닭갈비', '숙주나물', '배추김치'],
  '금': ['잡곡밥', '사골국', '소불고기', '감자조림', '깍두기'],
}

export function MealsPage() {
  const today = dayjs()
  const [weekOffset, setWeekOffset] = useState(0)
  const monday = today.startOf('week').add(1, 'day').add(weekOffset, 'week')
  const weekDays = Array.from({ length: 5 }, (_, i) => monday.add(i, 'day'))
  const dayNames = ['월', '화', '수', '목', '금']

  return (
    <div className="bg-white rounded-card shadow-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-gray-800">급식 정보</h2>
        <div className="flex items-center gap-2 text-sm">
          <button onClick={() => setWeekOffset(o => o - 1)} className="px-2 py-1 rounded hover:bg-beige-200">‹</button>
          <span className="text-gray-500">{monday.format('M월 D일')} — {monday.add(4, 'day').format('M월 D일')}</span>
          <button onClick={() => setWeekOffset(o => o + 1)} className="px-2 py-1 rounded hover:bg-beige-200">›</button>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-3">
        {weekDays.map((day, idx) => {
          const isToday = day.isSame(today, 'day')
          const menu = SAMPLE_MENUS[dayNames[idx]] ?? []
          return (
            <div key={idx} className={`rounded-xl p-3 border ${isToday ? 'border-brand-orange bg-orange-50' : 'border-beige-200 bg-beige-50'}`}>
              <p className={`font-semibold text-sm mb-2 ${isToday ? 'text-brand-orange' : 'text-gray-600'}`}>
                {dayNames[idx]} ({day.format('M/D')})
              </p>
              <ul className="flex flex-col gap-0.5">
                {menu.map((item, i) => (
                  <li key={i} className="text-xs text-gray-700">{item}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="text-xs text-gray-300 mt-4 text-center">* 샘플 데이터입니다. 실제 급식 정보로 교체 가능합니다.</p>
    </div>
  )
}
