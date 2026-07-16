import { FadeIn, StaggerContainer, StaggerItem, TiltCard } from '../animations'
import SectionLabel from './ui/SectionLabel'
import { services, dayColors } from '../data/services'

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ background: '#FAFAFA' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <FadeIn direction="left">
          <SectionLabel text="APOP Services" />
        </FadeIn>

        {/* Headline */}
        <FadeIn direction="up" delay={0.1}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-14 max-w-2xl">
            Six services.{' '}
            <span className="text-red-600">Three days.</span>{' '}
            One transformation.
          </h2>
        </FadeIn>

        {/* Cards grid */}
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
                  {/* Day badge */}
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

                  {/* Icon in red circle */}
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-red-600 flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-2 flex-1">
                    <h3 className="text-base font-bold text-gray-900 leading-snug pr-10">
                      {title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
