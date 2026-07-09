import { motion } from 'framer-motion'
import { FadeIn, StaggerContainer, StaggerItem, TiltCard } from '../animations'

const CHECK = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="rgba(194,24,24,0.18)" />
    <path d="M4.5 8.5l2.5 2.5 4.5-5" stroke="#C21818" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CHECK_WHITE = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="rgba(255,255,255,0.22)" />
    <path d="M4.5 8.5l2.5 2.5 4.5-5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

interface PricingCardProps {
  title: string
  price: string
  sessions: string
  savings?: string
  badge?: string
  features: string[]
  featured?: boolean
  premiumBorder?: boolean
}

function PricingCard({ title, price, sessions, savings, badge, features, featured = false, premiumBorder = false }: PricingCardProps) {
  const baseCard = (
    <div
      className="relative flex flex-col h-full rounded-2xl overflow-hidden"
      style={{
        background: featured
          ? 'linear-gradient(135deg, #C21818 0%, #991212 60%, #7a0e0e 100%)'
          : 'linear-gradient(135deg, #13161F 0%, #0F1219 100%)',
        border: featured
          ? '2px solid rgba(255,255,255,0.18)'
          : premiumBorder
          ? '1.5px solid rgba(194,24,24,0.55)'
          : '1.5px solid rgba(255,255,255,0.07)',
        boxShadow: featured
          ? '0 0 48px rgba(194,24,24,0.45), 0 8px 40px rgba(0,0,0,0.5)'
          : premiumBorder
          ? '0 0 24px rgba(194,24,24,0.18), 0 4px 24px rgba(0,0,0,0.4)'
          : '0 4px 24px rgba(0,0,0,0.4)',
        padding: '2rem 1.75rem 1.75rem',
      }}
    >
      {/* Badge */}
      {badge && (
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            background: featured ? '#ffffff' : '#C21818',
            color: featured ? '#C21818' : '#ffffff',
            fontWeight: 800,
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            padding: '0.3rem 1rem',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
          }}
        >
          {badge}
        </div>
      )}

      {/* Session pill */}
      <div
        className="inline-flex items-center gap-1.5 mb-4 self-start"
        style={{
          background: featured ? 'rgba(255,255,255,0.15)' : 'rgba(194,24,24,0.12)',
          border: featured ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(194,24,24,0.3)',
          borderRadius: '999px',
          padding: '0.28rem 0.85rem',
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.06em',
          color: featured ? '#ffffff' : '#C21818',
          textTransform: 'uppercase',
        }}
      >
        {sessions}
      </div>

      {/* Title */}
      <h3
        className="font-bold mb-1"
        style={{
          fontSize: '1.15rem',
          color: featured ? '#ffffff' : '#e5e7eb',
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h3>

      {/* Savings tag */}
      {savings && (
        <p
          className="mb-3 text-xs font-semibold"
          style={{ color: featured ? 'rgba(255,255,255,0.75)' : 'rgba(194,24,24,0.85)' }}
        >
          {savings}
        </p>
      )}

      {/* Price */}
      <div className="flex items-end gap-1 mb-5">
        <span
          style={{
            fontSize: '2.6rem',
            fontWeight: 900,
            color: featured ? '#ffffff' : '#f9fafb',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          {price}
        </span>
        <span
          style={{
            fontSize: '0.8rem',
            color: featured ? 'rgba(255,255,255,0.6)' : 'rgba(156,163,175,0.9)',
            marginBottom: '0.25rem',
          }}
        >
          / student
        </span>
      </div>

      {/* Divider */}
      <div
        className="mb-5"
        style={{
          height: '1px',
          background: featured ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)',
        }}
      />

      {/* Feature list */}
      <ul className="flex flex-col gap-2.5 mb-7 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: featured ? 'rgba(255,255,255,0.9)' : '#9ca3af' }}>
            <span className="mt-0.5 shrink-0">{featured ? CHECK_WHITE : CHECK}</span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        type="button"
        className="w-full font-bold text-sm rounded-xl py-3 transition-all duration-200"
        style={{
          background: featured ? '#ffffff' : 'transparent',
          color: featured ? '#C21818' : '#ffffff',
          border: featured ? 'none' : '1.5px solid rgba(255,255,255,0.2)',
          letterSpacing: '0.04em',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget
          if (featured) {
            el.style.background = '#f3f4f6'
          } else {
            el.style.background = 'rgba(194,24,24,0.18)'
            el.style.borderColor = 'rgba(194,24,24,0.5)'
            el.style.color = '#C21818'
          }
        }}
        onMouseLeave={e => {
          const el = e.currentTarget
          if (featured) {
            el.style.background = '#ffffff'
          } else {
            el.style.background = 'transparent'
            el.style.borderColor = 'rgba(255,255,255,0.2)'
            el.style.color = '#ffffff'
          }
        }}
      >
        Get Started
      </button>
    </div>
  )

  return baseCard
}

const plans: PricingCardProps[] = [
  {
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

const streams = ['BE / BTech', 'BCA / MCA', 'BCom / MCom', 'BSc / MSc', 'BA / MA', 'BBA / MBA', 'BSW / MSW']

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ background: '#0A0C14', paddingTop: '6rem', paddingBottom: '6rem', position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient glow top */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60rem',
          height: '28rem',
          background: 'radial-gradient(ellipse at center, rgba(194,24,24,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Section label */}
        <FadeIn direction="up" delay={0}>
          <div className="flex items-center gap-3 mb-5">
            <span style={{ display: 'block', width: '2.5rem', height: '2px', background: '#C21818', borderRadius: '9999px' }} />
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                color: '#C21818',
                textTransform: 'uppercase',
              }}
            >
              Transparent Pricing
            </span>
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn direction="up" delay={0.1}>
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              fontWeight: 900,
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              maxWidth: '38rem',
              marginBottom: '1rem',
            }}
          >
            One flat price.{' '}
            <span style={{ color: 'rgba(255,255,255,0.45)' }}>No hidden charges.</span>{' '}
            Every stream.
          </h2>
        </FadeIn>

        {/* Sub-text */}
        <FadeIn direction="up" delay={0.18}>
          <p
            style={{
              color: 'rgba(156,163,175,0.9)',
              fontSize: '1rem',
              maxWidth: '32rem',
              marginBottom: '3.5rem',
              lineHeight: 1.7,
            }}
          >
            Straightforward packages built for every undergraduate and postgraduate student — no upsells, no surprises.
          </p>
        </FadeIn>

        {/* Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-12" stagger={0.12} delay={0.1}>
          {plans.map((plan) => (
            <StaggerItem key={plan.title}>
              {plan.featured ? (
                /* Featured card: pulsing glow + slight scale */
                <div style={{ position: 'relative' }}>
                  {/* Pulsing glow ring */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.04, 1] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      inset: '-6px',
                      borderRadius: '1.5rem',
                      background: 'transparent',
                      boxShadow: '0 0 40px 8px rgba(194,24,24,0.45)',
                      pointerEvents: 'none',
                      zIndex: 0,
                    }}
                  />
                  <div style={{ position: 'relative', zIndex: 1, transform: 'scale(1.03)', transformOrigin: 'center' }}>
                    <TiltCard strength={6}>
                      <PricingCard {...plan} />
                    </TiltCard>
                  </div>
                </div>
              ) : (
                <TiltCard strength={5} className="h-full">
                  <PricingCard {...plan} />
                </TiltCard>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Payment terms note */}
        <FadeIn direction="up" delay={0.1}>
          <div
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
            style={{
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '0.875rem',
              padding: '0.9rem 1.5rem',
            }}
          >
            {['50% advance', '50% on completion', 'Per student pricing'].map((term, i, arr) => (
              <span key={term} className="flex items-center gap-3">
                <span style={{ color: 'rgba(209,213,219,0.85)', fontSize: '0.85rem', fontWeight: 500 }}>{term}</span>
                {i < arr.length - 1 && (
                  <span style={{ color: '#C21818', fontSize: '1rem', fontWeight: 700, opacity: 0.6 }}>·</span>
                )}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Eligible streams */}
        <FadeIn direction="up" delay={0.15}>
          <div className="text-center">
            <p
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: 'rgba(156,163,175,0.55)',
                textTransform: 'uppercase',
                marginBottom: '0.85rem',
              }}
            >
              Eligible Streams
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {streams.map((stream, i) => (
                <span key={stream} className="flex items-center gap-2">
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.045)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '999px',
                      padding: '0.3rem 0.9rem',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'rgba(209,213,219,0.8)',
                      letterSpacing: '0.03em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {stream}
                  </span>
                  {i < streams.length - 1 && (
                    <span style={{ color: '#C21818', opacity: 0.4, fontSize: '0.6rem' }}>◆</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
