import { FadeIn, StaggerContainer, StaggerItem } from "../animations"
import SectionLabel from './ui/SectionLabel'
import { days, sessionSubtitles } from '../data/schedule'

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="bg-white py-20 md:py-28 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <FadeIn direction="up" delay={0}>
          <SectionLabel text="Program Schedule" />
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
                            <p className="text-xs text-gray-600 mt-0.5">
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
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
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
          <p className="mt-10 text-xs text-gray-600 text-center">
            <span className="font-semibold text-gray-500">Note:</span>{" "}
            Session order is subject to change based on batch scheduling.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
