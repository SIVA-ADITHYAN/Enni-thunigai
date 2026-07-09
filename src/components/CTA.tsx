import { FadeIn, StaggerContainer, StaggerItem } from "../animations"

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ background: "#C21818" }}
    >
      {/* Geometric diagonal lines pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 28px,
            rgba(255,255,255,0.045) 28px,
            rgba(255,255,255,0.045) 30px
          )`,
        }}
      />

      {/* Pulsing glow orb behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.13) 0%, rgba(255,100,100,0.07) 50%, transparent 75%)",
          animation: "ctaGlowPulse 3.2s ease-in-out infinite",
          filter: "blur(2px)",
        }}
      />

      <style>{`
        @keyframes ctaGlowPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50%       { transform: translate(-50%, -50%) scale(1.18); opacity: 1; }
        }
      `}</style>

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
        {/* Headline */}
        <FadeIn direction="up" delay={0}>
          <h2
            className="font-heading text-white"
            style={{
              fontSize: "clamp(2.6rem, 6.5vw, 5rem)",
              fontStyle: "italic",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              textShadow: "0 4px 32px rgba(0,0,0,0.25)",
              marginBottom: "1.5rem",
            }}
          >
            Dream it. Dare it. Do&nbsp;it.
          </h2>
        </FadeIn>

        {/* Sub-text */}
        <FadeIn direction="up" delay={0.12}>
          <p
            className="mx-auto text-white/85"
            style={{
              fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
              lineHeight: 1.75,
              maxWidth: "640px",
              marginBottom: "2.75rem",
            }}
          >
            Whether you&apos;re a fresh graduate or a professional ready for a
            pivot&nbsp;&mdash; our APOP program is designed for exactly where
            you are right now.
          </p>
        </FadeIn>

        {/* CTA Buttons */}
        <FadeIn direction="up" delay={0.22}>
          <div
            className="flex flex-wrap items-center justify-center gap-4"
            style={{ marginBottom: "3rem" }}
          >
            {/* Primary button */}
            <a
              href="#apop"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.875rem 2.25rem",
                borderRadius: "9999px",
                fontSize: "1.05rem",
                fontWeight: 700,
                background: "#ffffff",
                color: "#C21818",
                border: "2px solid #ffffff",
                textDecoration: "none",
                letterSpacing: "0.01em",
                boxShadow: "0 6px 28px rgba(0,0,0,0.18)",
                transition: "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 10px 36px rgba(0,0,0,0.26)"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"
                ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 6px 28px rgba(0,0,0,0.18)"
              }}
            >
              Book Your APOP Session
            </a>

            {/* Secondary button */}
            <a
              href="#contact-form"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.875rem 2.25rem",
                borderRadius: "9999px",
                fontSize: "1.05rem",
                fontWeight: 700,
                background: "transparent",
                color: "#ffffff",
                border: "2px solid rgba(255,255,255,0.85)",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "transform 0.18s ease, background 0.18s ease, border-color 0.18s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"
                ;(e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.1)"
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#ffffff"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"
                ;(e.currentTarget as HTMLAnchorElement).style.background = "transparent"
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.85)"
              }}
            >
              Talk to Us First
            </a>
          </div>
        </FadeIn>

        {/* Contact info row */}
        <StaggerContainer delay={0.32} stagger={0.12} className="flex flex-wrap items-center justify-center gap-6">
          {/* Phone */}
          <StaggerItem>
            <a
              href="tel:+919042909089"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              style={{ textDecoration: "none", fontSize: "0.97rem", fontWeight: 500 }}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 5.999 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +91 90429 09089
            </a>
          </StaggerItem>

          {/* Divider dot */}
          <StaggerItem>
            <span aria-hidden="true" className="text-white/30 hidden sm:block" style={{ fontSize: "1.2rem" }}>
              &bull;
            </span>
          </StaggerItem>

          {/* Email */}
          <StaggerItem>
            <a
              href="mailto:williamjoshua@ennithuniga.com"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              style={{ textDecoration: "none", fontSize: "0.97rem", fontWeight: 500 }}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              williamjoshua@ennithuniga.com
            </a>
          </StaggerItem>
        </StaggerContainer>

        {/* Thirukkural quote */}
        <FadeIn direction="up" delay={0.5}>
          <div
            style={{
              marginTop: "3.5rem",
              paddingTop: "2rem",
              borderTop: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.8vw, 1.05rem)",
                color: "rgba(255,255,255,0.72)",
                fontStyle: "italic",
                lineHeight: 1.7,
                marginBottom: "0.4rem",
              }}
            >
              &ldquo;வினைத்திட்பம் என்பது ஒருவன் வினைத்திட்பம்
              <br className="hidden sm:block" />
              &nbsp;தன்னினைந்தான் கொண்ட தொழில்.&rdquo;
            </p>
            <p
              style={{
                fontSize: "clamp(0.82rem, 1.5vw, 0.9rem)",
                color: "rgba(255,255,255,0.55)",
                letterSpacing: "0.01em",
              }}
            >
              &ldquo;Firmness of action is the strength of a person; it is the
              work undertaken with determined resolve.&rdquo;
              <span
                style={{
                  display: "inline-block",
                  marginLeft: "0.5rem",
                  opacity: 0.7,
                }}
              >
                &mdash; Thirukkural
              </span>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
