import { FadeIn, SplitText, StaggerContainer, StaggerItem, TiltCard } from '../animations'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import { days, sessionSubtitles } from '../data/schedule'
import { services, dayColors } from '../data/services'
import { streams } from '../data/streams'
import usePageTitle from '../hooks/usePageTitle'

export default function ProgramsPage() {
  usePageTitle(
    'Programs',
    'APOP by Enni Thuniga — a 3-day, 6-service career counselling program for undergraduate and postgraduate students across every stream.'
  )

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section
        style={{ background: '#F8F8F8', paddingTop: 'clamp(7rem, 14vh, 9rem)' }}
        className="pb-20 md:pb-28 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="up" delay={0}>
            <div className="flex justify-center">
              <SectionLabel text="Our Program" className="justify-center" />
            </div>
          </FadeIn>

          <SplitText
            as="h1"
            text="One program. Three days. Six services."
            className="font-heading font-bold text-[clamp(2.25rem,5vw,4rem)] leading-[1.12] tracking-[-0.02em] text-gray-900 mb-6"
            delay={0.1}
          />

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base md:text-lg text-gray-600 leading-[1.75] max-w-2xl mx-auto mb-10">
              APOP — Achieve Purpose Over Pain — is our flagship offering, run by MNC HR
              professionals for students across every stream. Here's exactly what's inside.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href="#day-by-day" variant="filled-red" size="lg">
                See the Schedule
              </Button>
              <Button to="/contact" variant="outline-dark" size="lg">
                Ask a Question
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Services grid ──────────────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ background: '#FAFAFA' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn direction="left">
            <SectionLabel text="APOP Services" />
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-14 max-w-2xl">
              Six services.{' '}
              <span className="text-red-600">Three days.</span>{' '}
              One transformation.
            </h2>
          </FadeIn>

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            stagger={0.1}
            delay={0.2}
          >
            {services.map(({ day, title, description, Icon }) => (
              <StaggerItem key={title}>
                <TiltCard strength={6} className="h-full">
                  <div
                    className="
                      group relative flex flex-col gap-4 h-full
                      bg-white rounded-2xl border border-gray-200
                      p-6 cursor-default
                      transition-all duration-300 ease-out
                      hover:-translate-y-[6px]
                      hover:border-red-400 hover:shadow-[0_8px_30px_rgba(194,24,24,0.18)]
                    "
                  >
                    <span
                      className={`
                        absolute top-4 right-4
                        inline-flex items-center px-2.5 py-0.5 rounded-full
                        text-[10px] font-bold tracking-widest uppercase border
                        ${dayColors[day]}
                      `}
                    >
                      {day}
                    </span>

                    <div className="flex-shrink-0 w-11 h-11 rounded-full bg-red-600 flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5 text-white" strokeWidth={2} aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-2 flex-1">
                      <h3 className="text-base font-bold text-gray-900 leading-snug pr-10">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Day-by-day schedule ────────────────────────────────────────── */}
      <section id="day-by-day" className="bg-white py-20 md:py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="up" delay={0}>
            <SectionLabel text="Program Schedule" />
          </FadeIn>

          <FadeIn direction="up" delay={0.08}>
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight mb-14">
              3 days.{' '}
              <span className="text-gray-400 font-normal">Structured for maximum impact.</span>
            </h2>
          </FadeIn>

          <StaggerContainer
            className="relative flex flex-col md:flex-row gap-8 md:gap-0"
            stagger={0.12}
            delay={0.15}
          >
            <div
              className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-[2px] bg-gray-200 z-0"
              aria-hidden="true"
            />

            {days.map((d, idx) => (
              <StaggerItem key={d.day} className="relative flex-1 md:px-4 first:md:pl-0 last:md:pr-0">
                <div
                  className="hidden md:flex absolute top-[30px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md z-10 items-center justify-center"
                  style={{ background: d.accent }}
                  aria-hidden="true"
                />

                <div
                  className={`relative bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 ${d.accentBorder} p-6 md:pt-14 overflow-hidden h-full`}
                >
                  <span
                    className="absolute top-2 right-4 text-7xl font-black leading-none select-none pointer-events-none"
                    style={{ color: d.accent, opacity: 0.07 }}
                    aria-hidden="true"
                  >
                    {d.day}
                  </span>

                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold text-white shadow-sm"
                      style={{ background: d.accent }}
                    >
                      {d.day}
                    </span>
                    <span className={`text-sm font-semibold ${d.accentText}`}>{d.label}</span>
                  </div>

                  <ul className="space-y-3 mb-5">
                    {d.sessions.map((session) => {
                      const subtitle = sessionSubtitles[d.day]?.[session.name]
                      return (
                        <li key={session.name} className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 leading-snug">
                              {session.name}
                            </p>
                            {subtitle && <p className="text-xs text-gray-600 mt-0.5">{subtitle}</p>}
                          </div>
                          <span
                            className={`shrink-0 inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${d.accentChip}`}
                          >
                            {session.duration}
                          </span>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="h-px bg-gray-100 mb-4" />

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Total
                    </span>
                    <span className={`text-sm font-bold ${d.accentText}`}>{d.total}</span>
                  </div>
                </div>

                {idx < days.length - 1 && (
                  <div className="flex md:hidden justify-center mt-2 mb-0" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10 3v14M10 17l-4-4M10 17l4-4"
                        stroke="#D1D5DB"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn direction="up" delay={0.45}>
            <p className="mt-10 text-xs text-gray-600 text-center">
              <span className="font-semibold text-gray-500">Note:</span>{' '}
              Session order is subject to change based on batch scheduling.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Eligible streams + pricing pointer ─────────────────────────── */}
      <section style={{ background: '#0A0C14' }} className="py-20 md:py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="up" delay={0}>
            <h2 className="font-heading font-bold text-[clamp(1.5rem,3.5vw,2.25rem)] text-white tracking-[-0.02em] mb-3">
              Open to every stream.
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-sm md:text-base mb-10" style={{ color: 'rgba(156,163,175,0.9)' }}>
              Undergraduate or postgraduate, APOP is built to work for your degree.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.15}>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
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
          </FadeIn>

          <FadeIn direction="up" delay={0.22}>
            <Button to="/#pricing" variant="filled-red" size="lg">
              See Pricing &amp; Book
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
