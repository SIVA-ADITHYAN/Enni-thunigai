import { FadeIn, StaggerContainer, StaggerItem } from "../animations"

interface Session {
  name: string
  duration: string
}

interface DayData {
  day: number
  label: string
  accent: string
  accentBg: string
  accentText: string
  accentBorder: string
  accentChip: string
  sessions: Session[]
  total: string
}

const days: DayData[] = [
  {
    day: 1,
    label: "Day One",
    accent: "#D97706",
    accentBg: "bg-amber-50",
    accentText: "text-amber-600",
    accentBorder: "border-l-amber-400",
    accentChip: "bg-amber-100 text-amber-700",
    sessions: [
      { name: "Career Guidance", duration: "45 mins" },
      { name: "Current Market Trends", duration: "45 mins" },
    ],
    total: "1.5 hours",
  },
  {
    day: 2,
    label: "Day Two",
    accent: "#2563EB",
    accentBg: "bg-blue-50",
    accentText: "text-blue-600",
    accentBorder: "border-l-blue-400",
    accentChip: "bg-blue-100 text-blue-700",
    sessions: [
      { name: "Profile Building", duration: "45 mins", },
      { name: "Interview Strategies", duration: "45 mins" },
      { name: "Role Play Mock HR/Interview", duration: "1 hour" },
    ],
    total: "2.5 hours",
  },
  {
    day: 3,
    label: "Day Three",
    accent: "#C21818",
    accentBg: "bg-red-50",
    accentText: "text-red-600",
    accentBorder: "border-l-red-400",
    accentChip: "bg-red-100 text-red-700",
    sessions: [
      { name: "Interactive Sessions with Professional Experts", duration: "1 hour" },
    ],
    total: "1 hour",
  },
]

const sessionSubtitles: Record<number, Record<string, string>> = {
  2: {
    "Profile Building": "Resume + Job Portal",
  },
}

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="bg-white py-20 md:py-28 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <FadeIn direction="up" delay={0}>
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-10 h-[3px] bg-red-600 rounded-full" />
            <span className="text-xs font-bold tracking-[0.18em] text-red-600 uppercase">
              Program Schedule
            </span>
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn direction="up" delay={0.08}>
          <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight mb-14">
            3 days.{" "}
            <span className="text-gray-400 font-normal">
              Structured for maximum impact.
            </span>
          </h2>
        </FadeIn>

        {/* Timeline row */}
        <StaggerContainer
          className="relative flex flex-col md:flex-row gap-8 md:gap-0"
          stagger={0.12}
          delay={0.15}
        >
          {/* Desktop connector line */}
          <div
            className="hidden md:block absolute top-10 left-[16.5%] right-[16.5%] h-[2px] bg-gray-200 z-0"
            aria-hidden="true"
          />

          {days.map((d, idx) => (
            <StaggerItem
              key={d.day}
              className="relative flex-1 md:px-4 first:md:pl-0 last:md:pr-0"
            >
              {/* Desktop dot on connector */}
              <div
                className={`hidden md:flex absolute top-[30px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md z-10 items-center justify-center`}
                style={{ background: d.accent }}
                aria-hidden="true"
              />

              {/* Card */}
              <div
                className={`relative bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 ${d.accentBorder} p-6 md:pt-14 overflow-hidden h-full`}
              >
                {/* Faint day number watermark */}
                <span
                  className="absolute top-2 right-4 text-7xl font-black leading-none select-none pointer-events-none"
                  style={{ color: d.accent, opacity: 0.07 }}
                  aria-hidden="true"
                >
                  {d.day}
                </span>

                {/* Day badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold text-white shadow-sm`}
                    style={{ background: d.accent }}
                  >
                    {d.day}
                  </span>
                  <span className={`text-sm font-semibold ${d.accentText}`}>
                    {d.label}
                  </span>
                </div>

                {/* Session list */}
                <ul className="space-y-3 mb-5">
                  {d.sessions.map((session) => {
                    const subtitle =
                      sessionSubtitles[d.day]?.[session.name]
                    return (
                      <li
                        key={session.name}
                        className="flex items-start justify-between gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 leading-snug">
                            {session.name}
                          </p>
                          {subtitle && (
                            <p className="text-xs text-gray-400 mt-0.5">
                              {subtitle}
                            </p>
                          )}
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

                {/* Divider */}
                <div className="h-px bg-gray-100 mb-4" />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Total
                  </span>
                  <span
                    className={`text-sm font-bold ${d.accentText}`}
                  >
                    {d.total}
                  </span>
                </div>
              </div>

              {/* Mobile arrow connector (between cards, not after last) */}
              {idx < days.length - 1 && (
                <div
                  className="flex md:hidden justify-center mt-2 mb-0"
                  aria-hidden="true"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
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

        {/* Disclaimer */}
        <FadeIn direction="up" delay={0.45}>
          <p className="mt-10 text-xs text-gray-400 text-center">
            <span className="font-semibold text-gray-500">Note:</span>{" "}
            Session order is subject to change based on batch scheduling.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
