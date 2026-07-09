import { FadeIn, StaggerContainer, StaggerItem } from '../animations'

const rows = [
  {
    feature: 'Sessions led by',
    others: 'Trainers',
    apop: 'HR Professionals from MNCs',
  },
  {
    feature: 'Focus area',
    others: 'Soft Skills only',
    apop: 'Career Guidance + Market Reality',
  },
  {
    feature: 'Interview prep',
    others: 'General theory',
    apop: 'Real-time experience & role play',
  },
  {
    feature: 'Job updates',
    others: 'None',
    apop: 'Bi-weekly fresh openings',
  },
  {
    feature: 'Resume guidance',
    others: 'Basic view',
    apop: 'Modern view + job board strategies',
  },
  {
    feature: 'Industry access',
    others: 'None',
    apop: 'Interactive sessions with specialists',
  },
]

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <circle cx="9" cy="9" r="9" fill="#16a34a" fillOpacity="0.18" />
      <path
        d="M5 9.5L7.5 12L13 6.5"
        stroke="#22c55e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <circle cx="8" cy="8" r="8" fill="#C21818" fillOpacity="0.12" />
      <path
        d="M5.5 5.5L10.5 10.5M10.5 5.5L5.5 10.5"
        stroke="#C21818"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function WhyUs() {
  return (
    <section
      id="whyus"
      style={{
        background: '#0A0C14',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(64px, 9vw, 120px) clamp(16px, 5vw, 80px)',
      }}
    >
      {/* Film grain SVG noise overlay */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.045,
          zIndex: 1,
        }}
      >
        <filter id="whyus-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#whyus-grain)" />
      </svg>

      {/* Faint red radial glow top-left */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-80px',
          left: '-60px',
          width: '480px',
          height: '480px',
          background:
            'radial-gradient(ellipse at center, rgba(194,24,24,0.13) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        {/* Section label */}
        <FadeIn direction="up" delay={0}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '36px',
                height: '2px',
                background: '#C21818',
                borderRadius: '2px',
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: '#C21818',
                textTransform: 'uppercase',
              }}
            >
              The APOP Difference
            </span>
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn direction="up" delay={0.1}>
          <h2
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: 'clamp(1.75rem, 3.8vw, 3rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
              marginBottom: 'clamp(40px, 6vw, 72px)',
              maxWidth: '680px',
            }}
          >
            Real HR professionals.{' '}
            <span style={{ color: '#ffffff' }}>Real experience.</span>{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #C21818, #e84040)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Real results.
            </span>
          </h2>
        </FadeIn>

        {/* Comparison table */}
        <FadeIn direction="up" delay={0.18}>
          <div
            style={{
              width: '100%',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.07)',
              boxShadow: '0 8px 48px rgba(0,0,0,0.55)',
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.6fr 1fr 1.3fr',
              }}
            >
              {/* Feature header */}
              <div
                style={{
                  padding: '18px 24px',
                  background: '#111420',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                  borderRight: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Courier New', Courier, monospace",
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    color: 'rgba(255,255,255,0.35)',
                    textTransform: 'uppercase',
                  }}
                >
                  Feature
                </span>
              </div>

              {/* Others header */}
              <div
                style={{
                  padding: '18px 24px',
                  background: '#111420',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                  borderRight: '1px solid rgba(255,255,255,0.07)',
                  textAlign: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Courier New', Courier, monospace",
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    color: 'rgba(255,255,255,0.35)',
                    textTransform: 'uppercase',
                  }}
                >
                  Others
                </span>
              </div>

              {/* APOP header */}
              <div
                style={{
                  padding: '18px 24px',
                  background: 'rgba(139,10,10,0.85)',
                  borderBottom: '1px solid rgba(194,24,24,0.3)',
                  textAlign: 'center',
                  position: 'relative',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Courier New', Courier, monospace",
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.22em',
                    color: '#FFFFFF',
                    textTransform: 'uppercase',
                  }}
                >
                  Enni Thuniga (APOP)
                </span>
              </div>
            </div>

            {/* Data rows */}
            <StaggerContainer stagger={0.06} delay={0.05}>
              {rows.map((row, i) => {
                const isEven = i % 2 === 0
                const featureBg = isEven ? '#0D0F1A' : '#111420'
                const othersBg = isEven ? '#0D0F1A' : '#111420'
                const apopBg = isEven
                  ? 'rgba(120,8,8,0.45)'
                  : 'rgba(104,6,6,0.38)'

                return (
                  <StaggerItem key={row.feature}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.6fr 1fr 1.3fr',
                        borderBottom:
                          i < rows.length - 1
                            ? '1px solid rgba(255,255,255,0.05)'
                            : 'none',
                      }}
                    >
                      {/* Feature cell */}
                      <div
                        style={{
                          padding: '20px 24px',
                          background: featureBg,
                          borderRight: '1px solid rgba(255,255,255,0.06)',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.92rem',
                            fontWeight: 600,
                            color: 'rgba(255,255,255,0.82)',
                            letterSpacing: '0.01em',
                          }}
                        >
                          {row.feature}
                        </span>
                      </div>

                      {/* Others cell */}
                      <div
                        style={{
                          padding: '20px 24px',
                          background: othersBg,
                          borderRight: '1px solid rgba(255,255,255,0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        <CrossIcon />
                        <span
                          style={{
                            fontSize: '0.875rem',
                            color: 'rgba(255,255,255,0.28)',
                            textAlign: 'center',
                            lineHeight: 1.4,
                          }}
                        >
                          {row.others}
                        </span>
                      </div>

                      {/* APOP cell */}
                      <div
                        style={{
                          padding: '20px 24px',
                          background: apopBg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '9px',
                        }}
                      >
                        <CheckIcon />
                        <span
                          style={{
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            color: '#FFFFFF',
                            textAlign: 'center',
                            lineHeight: 1.4,
                          }}
                        >
                          {row.apop}
                        </span>
                      </div>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </div>
        </FadeIn>

        {/* CTA button */}
        <FadeIn direction="up" delay={0.28}>
          <div
            style={{
              marginTop: 'clamp(40px, 5vw, 60px)',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '18px 48px',
                background: 'linear-gradient(135deg, #C21818 0%, #a31212 100%)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '1.05rem',
                letterSpacing: '0.04em',
                borderRadius: '999px',
                textDecoration: 'none',
                boxShadow:
                  '0 4px 32px rgba(194,24,24,0.45), 0 1px 0 rgba(255,255,255,0.08) inset',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.transform = 'translateY(-2px) scale(1.03)'
                el.style.boxShadow =
                  '0 8px 40px rgba(194,24,24,0.6), 0 1px 0 rgba(255,255,255,0.1) inset'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement
                el.style.transform = 'translateY(0) scale(1)'
                el.style.boxShadow =
                  '0 4px 32px rgba(194,24,24,0.45), 0 1px 0 rgba(255,255,255,0.08) inset'
              }}
            >
              Join APOP Today
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
