import { FadeIn, StaggerContainer, StaggerItem, TiltCard } from "../animations"

const testimonials = [
  {
    quote:
      "The APOP program changed how I think about my career. The HR professionals gave real feedback that I couldn't get anywhere else.",
    name: "Priya M.",
    role: "B.Tech Graduate",
  },
  {
    quote:
      "I landed my first interview call within 2 weeks of the session. The resume and job portal strategies actually work.",
    name: "Arjun K.",
    role: "BCA Final Year",
  },
  {
    quote:
      "Three days felt short but the impact was enormous. Mock interviews gave me the confidence I needed to face real ones.",
    name: "Keerthana R.",
    role: "MBA Student",
  },
]

function QuoteIcon() {
  return (
    <svg
      className="w-10 h-10 text-[#C21818] mb-4 opacity-90"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M7.17 17c.51 0 .98-.29 1.2-.74l1.42-2.84c.14-.28.21-.58.21-.89V8c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1h2l-1 2.74c-.14.38-.04.82.26 1.1.19.17.44.26.71.26h.2zm10 0c.51 0 .98-.29 1.2-.74l1.42-2.84c.14-.28.21-.58.21-.89V8c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1h2l-1 2.74c-.14.38-.04.82.26 1.1.19.17.44.26.71.26h.2z" />
    </svg>
  )
}

function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string
  name: string
  role: string
}) {
  return (
    <TiltCard className="h-full">
      <div className="h-full bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-[#C21818] p-8 flex flex-col gap-4 transition-shadow duration-300 hover:shadow-md">
        <QuoteIcon />
        <p className="font-serif italic text-gray-700 text-[1.05rem] leading-relaxed flex-1">
          "{quote}"
        </p>
        <div className="mt-2 pt-4 border-t border-gray-100">
          <p className="font-bold text-gray-900 text-sm">{name}</p>
          <p className="text-gray-400 text-xs mt-0.5">{role}</p>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full"
      style={{ background: "#FAFAFA" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        {/* Section label */}
        <FadeIn direction="left" delay={0}>
          <div className="flex items-center gap-3 mb-6">
            <span
              className="inline-block w-8 h-[3px] rounded-full"
              style={{ background: "#C21818" }}
            />
            <span
              className="text-xs font-bold tracking-[0.18em] uppercase"
              style={{ color: "#C21818" }}
            >
              Student Voices
            </span>
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn direction="up" delay={0.1}>
          <h2 className="font-heading font-extrabold text-[clamp(1.7rem,4vw,3rem)] leading-tight tracking-[-0.02em] text-gray-900 mb-14 max-w-xl">
            Stories of success, written by those who dared.
          </h2>
        </FadeIn>

        {/* Cards grid */}
        <StaggerContainer
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16"
          stagger={0.12}
          delay={0.2}
        >
          {testimonials.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <TestimonialCard quote={t.quote} name={t.name} role={t.role} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom CTA strip */}
        <FadeIn direction="up" delay={0.3}>
          <div
            className="rounded-2xl px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6"
            style={{ background: "#8B0000" }}
          >
            <p className="text-white font-heading font-bold text-xl sm:text-2xl tracking-tight text-center sm:text-left">
              Your story could be next.
            </p>
            <a
              href="#contact"
              className="shrink-0 inline-block bg-white text-[#8B0000] font-bold text-sm tracking-wide px-8 py-3 rounded-xl transition-all duration-200 hover:bg-gray-100 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#8B0000]"
            >
              Book a Session
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
