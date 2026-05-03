import { useApp } from '@/store/AppContext'

export function SettingsPage() {
  const { state, updateProfile, updateSettings } = useApp()
  const { profile, settings } = state

  return (
    <div className="flex flex-col gap-4 max-w-lg">
      <div className="bg-white rounded-card shadow-card p-5">
        <h2 className="text-base font-bold text-gray-800 mb-4">프로필 설정</h2>
        <div className="flex flex-col gap-3">
          {([
            ['name', '이름', 'text'],
            ['school', '학교명', 'text'],
            ['subject', '담당 과목', 'text'],
          ] as [keyof typeof profile, string, string][]).map(([key, label, type]) => (
            <label key={key} className="flex flex-col gap-1">
              <span className="text-xs text-gray-500">{label}</span>
              <input
                type={type}
                value={String(profile[key] ?? '')}
                onChange={e => updateProfile({ [key]: e.target.value })}
                className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none focus:border-brand-orange"
              />
            </label>
          ))}
          <div className="flex gap-3">
            <label className="flex flex-col gap-1 flex-1">
              <span className="text-xs text-gray-500">담임 학년</span>
              <input type="number" min={1} max={6} value={profile.grade}
                onChange={e => updateProfile({ grade: Number(e.target.value) })}
                className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none focus:border-brand-orange" />
            </label>
            <label className="flex flex-col gap-1 flex-1">
              <span className="text-xs text-gray-500">담임 반</span>
              <input type="number" min={1} max={20} value={profile.classNumber}
                onChange={e => updateProfile({ classNumber: Number(e.target.value) })}
                className="border border-beige-300 rounded px-3 py-1.5 text-sm outline-none focus:border-brand-orange" />
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-card shadow-card p-5">
        <h2 className="text-base font-bold text-gray-800 mb-4">앱 설정</h2>
        <label className="flex items-center justify-between">
          <span className="text-sm text-gray-700">날씨 표시</span>
          <input type="checkbox" checked={settings.showWeather}
            onChange={e => updateSettings({ showWeather: e.target.checked })}
            className="accent-brand-orange w-4 h-4" />
        </label>
      </div>
    </div>
  )
}
