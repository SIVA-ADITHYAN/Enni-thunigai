export interface PricingPlan {
  slug: string
  title: string
  price: string
  sessions: string
  savings?: string
  badge?: string
  features: string[]
  featured?: boolean
  premiumBorder?: boolean
}

export const plans: PricingPlan[] = [
  {
    slug: 'single-session',
    title: 'Single Session',
    price: '₹199',
    sessions: '1 Service',
    features: [
      'Choose any 1 APOP service',
      'One-to-one support session',
      'Personalised feedback',
      'Basic resource materials',
      'Email follow-up summary',
    ],
  },
  {
    slug: 'essential-bundle',
    title: 'Essential Bundle',
    price: '₹499',
    sessions: '3 Services',
    savings: 'Saves ₹98 vs individual sessions',
    badge: 'MOST POPULAR',
    features: [
      'Any 3 APOP services of choice',
      'Priority scheduling',
      'Detailed written feedback',
      'Curated study resources',
      'WhatsApp support (48 hrs)',
      'Progress tracking sheet',
    ],
    featured: true,
  },
  {
    slug: 'full-apop-suite',
    title: 'Full APOP Suite',
    price: '₹999',
    sessions: 'All 6 Services',
    savings: 'Saves ₹195 vs individual sessions',
    features: [
      'Complete 3-day program',
      'All 6 APOP services included',
      'Dedicated mentor assignment',
      'Full resource library access',
      'WhatsApp support (7 days)',
      'Certificate of completion',
      'Batch scheduling flexibility',
    ],
    premiumBorder: true,
  },
]
