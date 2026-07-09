import { Target, Eye, Grid, Zap, Crosshair } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem, TiltCard } from '../animations'

const pillars = [
  {
    number: '01',
    icon: Target,
    title: 'Guidance',
    description:
      'We redefine career guidance — matching your skills, interests, and goals to the path that fits you best.',
  },
  {
    number: '02',
    icon: Eye,
    title: 'Self-Awareness',
    description:
      'Recognize your own strengths and step into the world with clarity and purpose.',
  },
  {
    number: '03',
    icon: Grid,
    title: 'Career Options',
    description:
      'Unlock a wide range of possibilities and kickstart your career in the right direction.',
  },
  {
    number: '04',
    icon: Zap,
    title: 'Confidence',
    description:
      'We create platforms that build genuine self-confidence — reflected directly in your performance.',
  },
  {
    number: '05',
    icon: Crosshair,
    title: 'Goal Setting',
    description:
      'Every ambition needs a roadmap. We help you set goals that are both realistic and bold.',
  },
]

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="w-full py-20 md:py-28"
      style={{ background: '#FAFAFA' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <FadeIn direction="left" delay={0}>
          <div className="flex items-center gap-3 mb-6">
            <span
              className="block w-8 h-[2px] rounded-full"
              style={{ background: '#C21818' }}
            />
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: '#C21818' }}
            >
              Focus &amp; Benefits
            </span>
          </div>
        </FadeIn>

        {/* Main headline */}
        <FadeIn direction="up" delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight max-w-3xl mb-14">
            Five pillars that shape the career-ready individual of tomorrow.
          </h2>
        </FadeIn>

        {/* Cards grid */}
        <StaggerContainer
          className="grid grid-cols-2 md:grid-cols-3 gap-5"
          stagger={0.1}
          delay={0.2}
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            const isLast = index === pillars.length - 1

            return (
              <StaggerItem
                key={pillar.number}
                className={
                  isLast
                    ? 'col-span-2 md:col-span-1 md:col-start-2'
                    : ''
                }
              >
                <TiltCard strength={6} className="h-full">
                  <div
                    className="
                      group relative h-full bg-white rounded-2xl border border-gray-100
                      p-6 sm:p-7 flex flex-col gap-4
                      transition-all duration-300 ease-out
                      hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/70
                      cursor-default
                    "
                  >
                    {/* Faint background number */}
                    <span
                      className="
                        absolute top-4 right-5 text-6xl sm:text-7xl font-extrabold
                        select-none pointer-events-none leading-none
                        transition-opacity duration-300 group-hover:opacity-30
                      "
                      style={{ color: '#C21818', opacity: 0.07 }}
                      aria-hidden="true"
                    >
                      {pillar.number}
                    </span>

                    {/* Icon */}
                    <div
                      className="
                        w-10 h-10 rounded-xl flex items-center justify-center
                        transition-colors duration-300
                      "
                      style={{ background: 'rgba(194,24,24,0.08)' }}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.8}
                        style={{ color: '#C21818' }}
                      />
                    </div>

                    {/* Number label */}
                    <span
                      className="text-xs font-semibold tracking-widest"
                      style={{ color: '#C21818' }}
                    >
                      {pillar.number}
                    </span>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">
                      {pillar.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </TiltCard>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
