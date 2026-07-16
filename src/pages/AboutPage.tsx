import { Link } from 'react-router-dom'
import { Heart, ShieldCheck, Users2, Target } from 'lucide-react'
import { FadeIn, SplitText, StaggerContainer, StaggerItem, Counter, TiltCard, LineReveal } from '../animations'
import SectionLabel from '../components/ui/SectionLabel'
import Button from '../components/ui/Button'
import usePageTitle from '../hooks/usePageTitle'

const stats = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Students Guided' },
  { value: 6, suffix: '', label: 'Services Offered' },
]

const values = [
  {
    Icon: Target,
    title: 'Purpose over pain',
    description:
      'APOP — Achieve Purpose Over Pain — is more than a name. We push students past hesitation and toward clarity, one honest conversation at a time.',
  },
  {
    Icon: Users2,
    title: 'Real HR experience',
    description:
      'Every session is led by professionals who have actually hired, interviewed, and mentored — not trainers reading from a script.',
  },
  {
    Icon: ShieldCheck,
    title: 'Every stream welcome',
    description:
      'BE/BTech, BCA/MCA, BCom/MCom, BSc/MSc, BA/MA, BBA/MBA, BSW/MSW — career clarity shouldn’t depend on your degree.',
  },
  {
    Icon: Heart,
    title: 'Built on discipline',
    description:
      'Dream, Dare, Do isn’t a slogan on a wall — it’s the order of operations we hold every student to, and ourselves.',
  },
]

export default function AboutPage() {
  usePageTitle(
    'About Us',
    'Enni Thuniga is a career counselling brand built by MNC HR professionals, delivering the APOP program to students across every stream.'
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
              <SectionLabel text="About Us" className="justify-center" />
            </div>
          </FadeIn>

          <SplitText
            as="h1"
            text="Think, then dare. That's the whole idea."
            className="font-heading font-bold text-[clamp(2.25rem,5vw,4rem)] leading-[1.12] tracking-[-0.02em] text-gray-900 mb-6"
            delay={0.1}
          />

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base md:text-lg text-gray-600 leading-[1.75] max-w-2xl mx-auto">
              Enni Thuniga takes its name from Thirukkural 467 —{' '}
              <span lang="ta" className="italic">
                &ldquo;எண்ணித் துணிக கருமம்&rdquo;
              </span>
              , &ldquo;think, then dare.&rdquo; It's the principle behind everything we build for
              students standing at the edge of their careers.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Mission / story ────────────────────────────────────────────── */}
      <section className="bg-white">
        <LineReveal className="mx-0" />
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — founder note */}
            <FadeIn direction="left" delay={0.05}>
              <div className="relative">
                <span
                  className="absolute -top-4 -left-2 font-serif text-[7rem] leading-none select-none pointer-events-none"
                  style={{ color: '#C21818', opacity: 0.08 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="relative z-10 pl-1">
                  <p className="text-base md:text-lg text-gray-600 leading-[1.75] mb-4">
                    Enni Thuniga was founded by William Joshua, a career counsellor and HR
                    professional who kept meeting the same student twice — once full of potential,
                    and once again a year later, still unsure which door to walk through.
                  </p>
                  <p className="text-base md:text-lg text-gray-600 leading-[1.75]">
                    That gap between potential and direction became the reason for APOP: a
                    3-day program built by people who have sat on the other side of the interview
                    table, designed to close that gap for good.
                  </p>
                </blockquote>
              </div>
            </FadeIn>

            {/* Right — mission copy */}
            <FadeIn direction="right" delay={0.15}>
              <div className="flex flex-col gap-6">
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-gray-900 tracking-[-0.02em]">
                  Our mission
                </h2>
                <p className="text-base md:text-lg text-gray-600 leading-[1.75]">
                  We exist to replace guesswork with clarity. Every student who comes through
                  Enni Thuniga leaves with a mapped-out direction, a stronger profile, and the
                  interview instincts to back it up — not a generic checklist, but a plan shaped
                  around who they actually are.
                </p>
                <p className="text-base md:text-lg text-gray-600 leading-[1.75]">
                  We work with undergraduates and postgraduates across every stream, and with the
                  colleges that host us, because career readiness shouldn’t be reserved for
                  students who already know the right people.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Divider */}
          <LineReveal className="my-16" />

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 md:gap-10">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} direction="up" delay={0.08 * i}>
                <div className="flex flex-col items-start gap-1.5">
                  <span className="font-mono font-bold text-[clamp(2.25rem,5vw,3.5rem)] leading-none tracking-[-0.03em] text-gray-900">
                    <Counter end={stat.value} suffix={stat.suffix} duration={2} />
                  </span>
                  <span className="text-xs md:text-sm text-gray-400 font-sans uppercase tracking-[0.12em]">
                    {stat.label}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ─────────────────────────────────────────────────────── */}
      <section style={{ background: '#0A0C14' }} className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn direction="left" delay={0}>
            <SectionLabel text="What We Stand For" />
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <h2 className="font-heading font-bold text-[clamp(1.75rem,4vw,3rem)] leading-tight tracking-[-0.02em] text-white mb-14 max-w-2xl">
              Four principles behind every session we run.
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5" stagger={0.1} delay={0.2}>
            {values.map(({ Icon, title, description }) => (
              <StaggerItem key={title}>
                <TiltCard strength={5} className="h-full">
                  <div
                    className="h-full rounded-2xl p-7 flex flex-col gap-4"
                    style={{ background: '#111420', border: '1.5px solid rgba(255,255,255,0.07)' }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: 'rgba(194,24,24,0.12)' }}
                    >
                      <Icon size={20} strokeWidth={1.8} style={{ color: '#C21818' }} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(209,213,219,0.75)' }}>
                      {description}
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section style={{ background: '#C21818' }} className="relative overflow-hidden">
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center">
          <FadeIn direction="up" delay={0}>
            <h2 className="font-heading text-white font-bold text-[clamp(1.75rem,4vw,2.75rem)] tracking-[-0.02em] mb-5">
              Ready to write your own career story?
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              Meet the program that started it all — APOP, three days, six services, one clear
              direction.
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button to="/programs" variant="filled-white" size="lg">
                Explore APOP
              </Button>
              <Button to="/contact" variant="outline-white" size="lg">
                Get in Touch
              </Button>
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.3}>
            <p className="mt-8 text-sm text-white/70">
              Prefer to browse first?{' '}
              <Link to="/" className="underline underline-offset-2 hover:text-white transition-colors">
                See the full home page
              </Link>
              .
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
