import { motion } from 'framer-motion'
import { FadeIn } from '../animations'

// ─── SVG Icons ───────────────────────────────────────────────────────────────

const ArrowDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 3v11M10 14l-4-4M10 14l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1.5" y="2.5" width="13" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M1.5 6h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M5 1.5v2M11 1.5v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="5" cy="9.5" r="0.8" fill="currentColor" />
    <circle cx="8" cy="9.5" r="0.8" fill="currentColor" />
    <circle cx="11" cy="9.5" r="0.8" fill="currentColor" />
    <circle cx="5" cy="12" r="0.8" fill="currentColor" />
    <circle cx="8" cy="12" r="0.8" fill="currentColor" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    <path d="M6 0.75l1.4 2.83 3.1.45-2.25 2.19.53 3.09L6 7.77 3.22 9.31l.53-3.09L1.5 4.03l3.1-.45L6 .75z" />
  </svg>
)

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="7" fill="rgba(194,24,24,0.15)" />
    <path d="M4 7.2l2 2 4-4" stroke="#C21818" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M1.5 13c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="11.5" cy="5" r="2" stroke="currentColor" strokeWidth="1.3" />
    <path d="M14.5 13c0-2.2-1.343-4-3-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

const AwardIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="6.5" r="4" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5.5 10.5L4 15l4-2 4 2-1.5-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.5 6.8l1 1 2.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// ─── APOP Program Card (right floating panel) ─────────────────────────────────

const APOP_DAYS = [
  {
    day: 'Day 1',
    title: 'Aptitude & Awareness',
    items: ['Aptitude Test', 'Career Mapping', 'Goal Setting'],
  },
  {
    day: 'Day 2',
    title: 'Profile Building',
    items: ['Resume Workshop', 'LinkedIn Optimisation', 'Personal Branding'],
  },
  {
    day: 'Day 3',
    title: 'Placement Prep',
    items: ['Mock Interview', 'HR Q&A Drill', 'Offer Negotiation'],
  },
]

function ApopCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: '#ffffff',
        border: '1.5px solid rgba(194,24,24,0.12)',
        borderRadius: '1.25rem',
        boxShadow: '0 8px 48px rgba(0,0,0,0.10), 0 2px 12px rgba(194,24,24,0.06)',
        padding: '1.5rem',
        width: '100%',
        maxWidth: '24rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle top red accent bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #C21818, #D92020)',
          borderRadius: '1.25rem 1.25rem 0 0',
        }}
      />

      {/* Card header */}
      <div style={{ marginBottom: '1.25rem', paddingTop: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#C21818',
            }}
          >
            APOP Program
          </span>
          <span
            style={{
              background: 'rgba(194,24,24,0.1)',
              border: '1px solid rgba(194,24,24,0.2)',
              borderRadius: '999px',
              padding: '0.18rem 0.65rem',
              fontSize: '0.65rem',
              fontWeight: 700,
              color: '#C21818',
              letterSpacing: '0.06em',
            }}
          >
            3 DAYS
          </span>
        </div>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 800,
            color: '#141720',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          Awareness → Profile → Placement
        </h3>
      </div>

      {/* Day rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {APOP_DAYS.map((d, i) => (
          <div
            key={d.day}
            style={{
              background: i === 0 ? 'rgba(194,24,24,0.04)' : '#FAFAFA',
              border: i === 0 ? '1px solid rgba(194,24,24,0.15)' : '1px solid rgba(0,0,0,0.06)',
              borderRadius: '0.875rem',
              padding: '0.85rem 1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <span
                style={{
                  background: i === 0 ? '#C21818' : '#141720',
                  color: '#ffffff',
                  fontSize: '0.6rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  padding: '0.22rem 0.6rem',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {d.day}
              </span>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#141720',
                  letterSpacing: '-0.01em',
                }}
              >
                {d.title}
              </span>
            </div>
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {d.items.map(item => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: '#555',
                  }}
                >
                  <span style={{ color: '#C21818', fontSize: '0.55rem' }}>◆</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '1.1rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {[0, 1, 2, 3].map(i => (
            <StarIcon key={i} />
          ))}
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C21818', marginLeft: '0.15rem' }}>4.9</span>
          <span style={{ fontSize: '0.68rem', color: '#888', fontWeight: 500 }}>(500+ students)</span>
        </div>
        <span
          style={{
            fontSize: '0.8rem',
            fontWeight: 900,
            color: '#C21818',
            letterSpacing: '-0.02em',
          }}
        >
          ₹499
        </span>
      </div>
    </motion.div>
  )
}

// ─── Stat Pill ────────────────────────────────────────────────────────────────

interface StatPillProps {
  icon: React.ReactNode
  label: string
}

function StatPill({ icon, label }: StatPillProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        background: '#ffffff',
        border: '1.5px solid rgba(0,0,0,0.08)',
        borderRadius: '999px',
        padding: '0.45rem 1rem',
        fontSize: '0.8rem',
        fontWeight: 600,
        color: '#141720',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        whiteSpace: 'nowrap',
        letterSpacing: '-0.01em',
      }}
    >
      <span style={{ color: '#C21818' }}>{icon}</span>
      {label}
    </div>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        background: '#F8F8F8',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
      aria-label="Hero — Enni Thuniga career counselling"
    >
      {/* ── Decorative grid lines ───────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          pointerEvents: 'none',
        }}
      />

      {/* ── Radial ambient glow ─────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-8rem',
          left: '-12rem',
          width: '52rem',
          height: '42rem',
          background: 'radial-gradient(ellipse at top left, rgba(194,24,24,0.07) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-6rem',
          right: '-8rem',
          width: '40rem',
          height: '36rem',
          background: 'radial-gradient(ellipse at bottom right, rgba(194,24,24,0.05) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Main content wrapper ────────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: 'clamp(5rem, 10vh, 8rem) 1.5rem clamp(4rem, 8vh, 6rem)',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '3rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
        className="lg:grid-cols-[1fr_auto]"
      >
        {/* ── LEFT COLUMN ─────────────────────────────────────────────────── */}
        <div style={{ maxWidth: '52rem' }}>

          {/* Section label */}
          <FadeIn direction="up" delay={0.1}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '2rem',
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: '2rem',
                  height: '1.5px',
                  background: '#C21818',
                  borderRadius: '9999px',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#C21818',
                }}
              >
                Career Counselling
              </span>
            </div>
          </FadeIn>

          {/* Headline block */}
          <div style={{ marginBottom: '1.5rem' }}>
            {/* Line 1 */}
            <FadeIn direction="up" delay={0.25}>
              <h1
                style={{
                  fontSize: 'clamp(2.6rem, 6vw, 5.25rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: '#141720',
                  fontFamily: 'var(--font-sans)',
                  margin: 0,
                }}
              >
                Write Your Own
              </h1>
            </FadeIn>

            {/* Line 2 — crimson, italic display font */}
            <FadeIn direction="up" delay={0.4}>
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(2.6rem, 6vw, 5.25rem)',
                  fontWeight: 700,
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: '#C21818',
                }}
              >
                Career Story
              </span>
            </FadeIn>

            {/* Line 3 — muted */}
            <FadeIn direction="up" delay={0.6}>
              <span
                style={{
                  display: 'block',
                  fontSize: 'clamp(2.6rem, 6vw, 5.25rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: 'rgba(20,23,32,0.38)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                with Clarity.
              </span>
            </FadeIn>
          </div>

          {/* Tagline */}
          <FadeIn direction="up" delay={0.6}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: '#C21818',
                marginBottom: '1.5rem',
              }}
            >
              Dream · Dare · Do
            </p>
          </FadeIn>

          {/* Sub-description */}
          <FadeIn direction="up" delay={0.8}>
            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                lineHeight: 1.75,
                color: 'rgba(20,23,32,0.62)',
                maxWidth: '38rem',
                marginBottom: '2rem',
                fontWeight: 400,
              }}
            >
              Expert career counselling by HR professionals from top MNCs. We help students and
              graduates find their path, build their profile, and land their first great role.
            </p>
          </FadeIn>

          {/* Stat pills */}
          <FadeIn direction="up" delay={0.8}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginBottom: '2.25rem',
              }}
            >
              <StatPill icon={<ClockIcon />} label="10+ Years Exp" />
              <StatPill icon={<UsersIcon />} label="500+ Students" />
              <StatPill icon={<AwardIcon />} label="MNC HR Experts" />
            </div>
          </FadeIn>

          {/* CTA buttons */}
          <FadeIn direction="up" delay={1.0}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                alignItems: 'center',
              }}
            >
              {/* Primary CTA */}
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  background: '#C21818',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: 'clamp(0.9rem, 1.2vw, 1rem)',
                  letterSpacing: '-0.01em',
                  padding: '0.9rem 2rem',
                  borderRadius: '999px',
                  boxShadow: '0 4px 24px rgba(194,24,24,0.35), 0 1px 4px rgba(194,24,24,0.2)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  border: 'none',
                  transition: 'box-shadow 0.25s ease',
                }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    '0 6px 32px rgba(194,24,24,0.5), 0 2px 8px rgba(194,24,24,0.3)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = '#D92020'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    '0 4px 24px rgba(194,24,24,0.35), 0 1px 4px rgba(194,24,24,0.2)'
                  ;(e.currentTarget as HTMLAnchorElement).style.background = '#C21818'
                }}
              >
                <CalendarIcon />
                Book Your Session — ₹499
              </motion.a>

              {/* Secondary CTA */}
              <motion.a
                href="#programs"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'transparent',
                  color: '#141720',
                  fontWeight: 600,
                  fontSize: 'clamp(0.88rem, 1.1vw, 0.95rem)',
                  letterSpacing: '-0.01em',
                  padding: '0.88rem 1.75rem',
                  borderRadius: '999px',
                  border: '1.5px solid rgba(20,23,32,0.2)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={e => {
                  ;(e.currentTarget as HTMLAnchorElement).style.borderColor = '#C21818'
                  ;(e.currentTarget as HTMLAnchorElement).style.color = '#C21818'
                }}
                onMouseLeave={e => {
                  ;(e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(20,23,32,0.2)'
                  ;(e.currentTarget as HTMLAnchorElement).style.color = '#141720'
                }}
              >
                View Programs
                <ChevronRightIcon />
              </motion.a>
            </div>
          </FadeIn>

          {/* Social proof micro-text */}
          <FadeIn direction="up" delay={1.0}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1.4rem',
              }}
            >
              <CheckIcon />
              <span
                style={{
                  fontSize: '0.78rem',
                  color: 'rgba(20,23,32,0.48)',
                  fontWeight: 500,
                }}
              >
                No hidden fees · Pay 50% advance · Results guaranteed
              </span>
            </div>
          </FadeIn>
        </div>

        {/* ── RIGHT COLUMN — APOP Card (hidden on mobile) ─────────────────── */}
        <div
          className="hidden lg:flex"
          style={{
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingLeft: '2rem',
          }}
        >
          <ApopCard />
        </div>
      </div>

      {/* ── Animated red decorative strip ──────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          bottom: '4.5rem',
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent 0%, #C21818 25%, #D92020 50%, #C21818 75%, transparent 100%)',
          transformOrigin: 'left',
        }}
      />

      {/* ── Bouncing scroll indicator ──────────────────────────────────────── */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          textDecoration: 'none',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(20,23,32,0.35)',
          }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: '#C21818' }}
        >
          <ArrowDownIcon />
        </motion.div>
      </motion.a>
    </section>
  )
}
