export interface Session {
  name: string
  duration: string
}

export interface DayData {
  day: number
  label: string
  accent: string
  accentBg: string
  accentText: string
  accentBorder: string
  accentChip: string
  sessions: Session[]
  total: string
}

export const days: DayData[] = [
  {
    day: 1,
    label: 'Day One',
    accent: '#D97706',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    accentBorder: 'border-l-amber-400',
    accentChip: 'bg-amber-100 text-amber-700',
    sessions: [
      { name: 'Career Guidance', duration: '45 mins' },
      { name: 'Current Market Trends', duration: '45 mins' },
    ],
    total: '1.5 hours',
  },
  {
    day: 2,
    label: 'Day Two',
    accent: '#2563EB',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    accentBorder: 'border-l-blue-400',
    accentChip: 'bg-blue-100 text-blue-700',
    sessions: [
      { name: 'Profile Building', duration: '45 mins' },
      { name: 'Interview Strategies', duration: '45 mins' },
      { name: 'Role Play Mock HR/Interview', duration: '1 hour' },
    ],
    total: '2.5 hours',
  },
  {
    day: 3,
    label: 'Day Three',
    accent: '#C21818',
    accentBg: 'bg-red-50',
    accentText: 'text-red-600',
    accentBorder: 'border-l-red-400',
    accentChip: 'bg-red-100 text-red-700',
    sessions: [
      { name: 'Interactive Sessions with Professional Experts', duration: '1 hour' },
    ],
    total: '1 hour',
  },
]

export const sessionSubtitles: Record<number, Record<string, string>> = {
  2: {
    'Profile Building': 'Resume + Job Portal',
  },
}
