import type { EventColor } from '@/types'

export const EVENT_COLOR_MAP: Record<EventColor, string> = {
  orange: 'bg-orange-400',
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  red: 'bg-red-400',
  purple: 'bg-purple-400',
  gray: 'bg-gray-400',
}

export const SUBJECT_COLORS: Record<string, string> = {
  국어: '#FDA4AF',
  수학: '#93C5FD',
  영어: '#86EFAC',
  과학: '#FCD34D',
  사회: '#C4B5FD',
  역사: '#F9A8D4',
  체육: '#6EE7B7',
  음악: '#FCA5A5',
  미술: '#A5F3FC',
  도덕: '#FDE68A',
  기술: '#BBF7D0',
  가정: '#FBCFE8',
}

export function subjectColor(subject: string): string {
  return SUBJECT_COLORS[subject] ?? '#E2E8F0'
}

export const MEMO_COLOR_MAP = {
  yellow: 'bg-yellow-100 border-yellow-300',
  orange: 'bg-orange-100 border-orange-300',
  pink: 'bg-pink-100 border-pink-300',
  green: 'bg-green-100 border-green-300',
  blue: 'bg-blue-100 border-blue-300',
} as const
