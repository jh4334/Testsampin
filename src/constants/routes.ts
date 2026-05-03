export const ROUTES = {
  DASHBOARD: '/dashboard',
  TIMETABLE: '/timetable',
  SCHEDULE: '/schedule',
  MEALS: '/meals',
  TODO: '/todo',
  DOCUMENTS: '/documents',
  SETTINGS: '/settings',
} as const

export const NAV_ITEMS = [
  { path: ROUTES.DASHBOARD,  label: '대시보드',           icon: 'LayoutDashboard' },
  { path: ROUTES.TIMETABLE,  label: '시간표',             icon: 'Calendar' },
  { path: ROUTES.SCHEDULE,   label: '일정',               icon: 'CalendarDays' },
  { path: ROUTES.MEALS,      label: '급식',               icon: 'UtensilsCrossed' },
  { path: ROUTES.TODO,       label: '할일 노트',           icon: 'NotebookPen' },
  { path: ROUTES.DOCUMENTS,  label: '수업 결재 관련 서류',  icon: 'FileText' },
  { path: ROUTES.SETTINGS,   label: '설정',               icon: 'Settings' },
] as const
