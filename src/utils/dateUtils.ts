import dayjs from 'dayjs'
import 'dayjs/locale/ko'
import weekday from 'dayjs/plugin/weekday'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'

dayjs.extend(weekday)
dayjs.extend(isSameOrBefore)
dayjs.locale('ko')

export { dayjs }

export function formatKoreanDateTime(date?: dayjs.Dayjs): string {
  return (date ?? dayjs()).format('M월 D일 (ddd) HH:mm')
}

export function formatKoreanDate(dateStr: string): string {
  return dayjs(dateStr).format('M월 D일 (ddd)')
}

export function todayString(): string {
  return dayjs().format('YYYY-MM-DD')
}

export function getWeekDays(baseDate: dayjs.Dayjs): dayjs.Dayjs[] {
  const monday = baseDate.startOf('week').add(1, 'day')
  return Array.from({ length: 5 }, (_, i) => monday.add(i, 'day'))
}

export function getMonthDays(year: number, month: number): (dayjs.Dayjs | null)[] {
  const firstDay = dayjs(new Date(year, month, 1))
  const daysInMonth = firstDay.daysInMonth()
  // Week starts on Monday (1), Sunday is 0 → shift
  let startOffset = firstDay.day() - 1
  if (startOffset < 0) startOffset = 6

  const cells: (dayjs.Dayjs | null)[] = Array(startOffset).fill(null)
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(dayjs(new Date(year, month, d)))
  }
  return cells
}

export const DAY_LABELS: Record<string, string> = {
  MON: '월',
  TUE: '화',
  WED: '수',
  THU: '목',
  FRI: '금',
}

export const DAYS_ORDER = ['MON', 'TUE', 'WED', 'THU', 'FRI'] as const
