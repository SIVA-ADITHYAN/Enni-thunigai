import { FadeIn, SplitText, Counter, LineReveal } from '../animations'

const stats = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Students Guided' },
  { value: 6, suffix: '', label: 'Services Offered' },
]

const chips = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17.92z" />
      </svg>
    ),
    label: '+91 90429 09089',
    href: 'tel:+919042909089',
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 7L2 7" />
      </svg>
    ),
    label: 'williamjoshua@ennithuniga.com',
    href: 'mailto:williamjoshua@ennithuniga.com',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-white overflow-hidden"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {/* Top separator */}
      <LineReveal className="mx-0" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">

        {/* Section label */}
        <FadeIn direction="left" delay={0} className="flex items-center gap-3 mb-10">
          <span
            className="block w-8 h-[2px] shrink-0"
            style={{ backgroundColor: '#C21818' }}
            aria-hidden="true"
          />
          <span
            className="font-mono text-xs tracking-[0.22em] uppercase font-semibold"
            style={{ color: '#C21818' }}
          >
            Our Story
          </span>
        </FadeIn>

        {/* Headline */}
        <div className="mb-16 lg:mb-20 max-w-4xl">
          <SplitText
            text="We don't offer a path. We hand you the blank page."
            className="font-heading font-bold text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.15] tracking-[-0.02em] text-gray-900"
            delay={0.05}
          />
        </div>

        {/* Two-column body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 lg:mb-28">

          {/* Left — Thirukkural editorial quote */}
          <FadeIn direction="left" delay={0.1}>
            <div className="relative">
              {/* Decorative quote mark */}
              <span
                className="absolute -top-4 -left-2 font-serif text-[7rem] leading-none select-none pointer-events-none"
                style={{ color: '#C21818', opacity: 0.08 }}
                aria-hidden="true"
              >
                "
              </span>
              <blockquote className="relative z-10 pl-1">
                <p
                  className="font-serif italic text-[clamp(1.35rem,2.5vw,2rem)] leading-[1.55] text-gray-900 mb-5"
                  style={{ fontFamily: '"Newsreader", "Georgia", serif', fontStyle: 'italic' }}
                  lang="ta"
                >
                  எண்ணித் துணிக கருமம் துணிந்தபின்
                  <br />
                  எண்ணுவம் என்பது இழுக்கு
                </p>
                <footer className="text-sm text-gray-400 font-sans leading-relaxed tracking-wide">
                  <cite style={{ fontStyle: 'normal' }}>
                    — Thirukkural · Kural 467
                  </cite>
                  <p className="mt-1 text-gray-400">
                    "Think, then dare. To think after daring is a disgrace."
                  </p>
                </footer>
              </blockquote>
            </div>
          </FadeIn>

          {/* Right — body copy + contact chips */}
          <FadeIn direction="right" delay={0.18}>
            <div className="flex flex-col gap-6">
              <p className="text-base md:text-lg text-gray-600 leading-[1.75]">
                We are a team of career experts, strategists, and HR professionals with 10+ years
                of collective MNC experience. We exist for one purpose: to help every individual
                uncover their true potential and craft a career that reflects who they really are.
              </p>
              <p className="text-base md:text-lg text-gray-600 leading-[1.75]">
                We don't believe in one-size-fits-all solutions. We believe in you — your
                strengths, your interests, your story. Our role is to nurture that story and guide
                you toward the career path where you belong.
              </p>

              {/* Contact chips */}
              <div className="flex flex-wrap gap-3 mt-2">
                {chips.map((chip) => (
                  <a
                    key={chip.href}
                    href={chip.href}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-red-50 hover:border-red-200 hover:text-red-700 text-gray-600 text-sm font-medium transition-colors duration-200 group"
                  >
                    <span
                      className="text-gray-400 group-hover:text-red-500 transition-colors duration-200"
                      style={{ display: 'flex', alignItems: 'center' }}
                    >
                      {chip.icon}
                    </span>
                    {chip.label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Divider */}
        <LineReveal className="mb-12" />

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 md:gap-10">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} direction="up" delay={0.08 * i}>
              <div className="flex flex-col items-start gap-1.5">
                <span
                  className="font-mono font-bold text-[clamp(2.25rem,5vw,3.5rem)] leading-none tracking-[-0.03em] text-gray-900"
                >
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

      {/* Bottom separator */}
      <LineReveal className="mx-0" />
    </section>
  )
}
