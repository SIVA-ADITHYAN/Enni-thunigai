import { Compass, BarChart2, Users, FileText, Mic, Briefcase, type LucideIcon } from 'lucide-react'

export interface ServiceItem {
  day: string
  title: string
  description: string
  Icon: LucideIcon
}

export const services: ServiceItem[] = [
  {
    day: 'DAY 1',
    title: 'Career Guidance',
    description:
      'Personalised direction to identify the right career path aligned with your strengths.',
    Icon: Compass,
  },
  {
    day: 'DAY 1',
    title: 'Market Reality',
    description:
      'Honest look at in-demand skills, hiring trends, and what employers want now.',
    Icon: BarChart2,
  },
  {
    day: 'DAY 2',
    title: 'Profile Building with AI',
    description:
      'Standout resume, LinkedIn, and job portal strategies using AI tools.',
    Icon: FileText,
  },
  {
    day: 'DAY 2',
    title: 'Interview Strategies',
    description:
      'Proven techniques to walk into any interview with composure.',
    Icon: Mic,
  },
  {
    day: 'DAY 2',
    title: 'Job Openings',
    description:
      'Curated jobs shared bi-weekly directly with the community.',
    Icon: Briefcase,
  },
  {
    day: 'DAY 3',
    title: 'Expert Connects',
    description:
      'Live sessions with senior professionals and industry leaders.',
    Icon: Users,
  },
]

export const dayColors: Record<string, string> = {
  'DAY 1': 'bg-red-50 text-red-600 border-red-200',
  'DAY 2': 'bg-orange-50 text-orange-600 border-orange-200',
  'DAY 3': 'bg-rose-50 text-rose-700 border-rose-200',
}
