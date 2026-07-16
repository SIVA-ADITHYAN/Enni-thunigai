import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollProgress } from '../animations'

const NAV_LINKS = [
  { label: 'Home',     href: '#home'      },
  { label: 'About',   href: '#about'     },
  { label: 'Programs',href: '#services'  },
  { label: 'Pricing', href: '#pricing'   },
  { label: 'Contact', href: '#contact'   },
]

function scrollTo(href: string) {
  const el = document.getElementById(href.replace('#', ''))
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false)
  const [mobileOpen, setMobileOpen]   = useState(false)
  const prefersReduced                = useReducedMotion()
  const location                      = useLocation()
  const navigate                      = useNavigate()

  const onScroll = useCallback(() => setScrolled(window.scrollY > 50), [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [onScroll])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNav = (href: string) => {
    if (location.pathname === '/') {
      scrollTo(href)
    } else {
      navigate({ pathname: '/', hash: href })
    }
    setMobileOpen(false)
  }

  return (
    <>
      <ScrollProgress />

      {/* ── Main header ───────────────────────────────────────────────────────── */}
      <motion.header
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0)',
          boxShadow: scrolled ? '0 2px 24px rgba(15,23,42,0.08)' : 'none',
        }}
        transition={{ duration: prefersReduced ? 0 : 0.35, ease: 'easeOut' }}
        style={{ backdropFilter: scrolled ? 'blur(16px) saturate(1.6)' : 'none' }}
      >
        <div
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            padding: '0 1.5rem',
            height: '4.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          {/* ── Logo ─────────────────────────────────────────────────────────── */}
          <motion.button
            onClick={() => handleNav('#home')}
            aria-label="Enni Thuniga — go to home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              padding: 0,
              flexShrink: 0,
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded-xl"
          >
            <img
              src="/logo.png"
              alt="Enni Thuniga logo"
              style={{
                height: '3.75rem',
                width: 'auto',
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
          </motion.button>

          {/* ── Desktop nav links ─────────────────────────────────────────────── */}
          <nav
            aria-label="Site sections"
            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
            className="hidden md:flex"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <DesktopLink label={link.label} href={link.href} onClick={handleNav} />
              </motion.div>
            ))}
          </nav>

          {/* ── Desktop CTA ───────────────────────────────────────────────────── */}
          <motion.div
            className="hidden md:block flex-shrink-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <BookButton onClick={() => handleNav('#contact')} />
          </motion.div>

          {/* ── Mobile hamburger ──────────────────────────────────────────────── */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#141720',
              flexShrink: 0,
            }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu size={22} strokeWidth={1.8} />
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile fullscreen overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[60] flex flex-col"
            style={{ background: '#0A0C14' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header row inside overlay */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 1.5rem',
                height: '4.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                flexShrink: 0,
              }}
            >
              {/* Logo in overlay */}
              <button
                onClick={() => handleNav('#home')}
                aria-label="Go to home"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                }}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-xl"
              >
                <img
                  src="/logo.png"
                  alt="Enni Thuniga"
                  style={{ height: '3.25rem', width: 'auto', objectFit: 'contain', flexShrink: 0 }}
                />
              </button>

              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem',
                  border: '1px solid rgba(255,255,255,0.1)', background: 'transparent',
                  cursor: 'pointer', color: 'rgba(255,255,255,0.7)',
                }}
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 hover:text-white hover:border-white/20 transition-colors"
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>

            {/* Nav links */}
            <nav
              aria-label="Mobile site sections"
              style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 2rem', gap: '0.25rem' }}
            >
              {NAV_LINKS.map((link, i) => (
                <MobileLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  index={i}
                  onClick={handleNav}
                  reduced={!!prefersReduced}
                />
              ))}
            </nav>

            {/* Mobile CTA + tagline */}
            <motion.div
              style={{ padding: '1.5rem 2rem 2.5rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.4, delay: prefersReduced ? 0 : 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <BookButton onClick={() => handleNav('#contact')} fullWidth />
              <p style={{
                marginTop: '1rem', textAlign: 'center',
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
                fontWeight: 700, letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)',
              }}>
                +91 90429 09089 · williamjoshua@ennithuniga.com
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Desktop nav link ──────────────────────────────────────────────────────────
function DesktopLink({ label, href, onClick }: { label: string; href: string; onClick: (h: string) => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={() => onClick(href)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Go to ${label}`}
      style={{
        position: 'relative',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: '#374151',
        background: 'none',
        border: 'none',
        padding: '0.5rem 0.75rem',
        cursor: 'pointer',
        paddingBottom: '0.6rem',
      }}
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 rounded hover:text-gray-900 transition-colors duration-200"
    >
      {label}
      <motion.span
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: '4px', left: '0.75rem', right: '0.75rem',
          height: '1.5px', background: '#C21818', borderRadius: '9999px', display: 'block',
          transformOrigin: 'left',
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      />
    </button>
  )
}

// ── Mobile nav link ───────────────────────────────────────────────────────────
function MobileLink({ label, href, index, onClick, reduced }: {
  label: string; href: string; index: number; onClick: (h: string) => void; reduced: boolean
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.button
      onClick={() => onClick(href)}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      initial={{ opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.08 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      aria-label={`Go to ${label}`}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        textAlign: 'left', background: 'none', border: 'none',
        padding: '0.85rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        cursor: 'pointer', width: '100%',
      }}
      className="focus:outline-none focus-visible:text-red-400"
    >
      <motion.span
        aria-hidden="true"
        style={{ display: 'block', width: '1.5rem', height: '1.5px', background: '#C21818', flexShrink: 0, borderRadius: '9999px' }}
        animate={{ width: hovered ? '2.5rem' : '1.5rem' }}
        transition={{ duration: 0.2 }}
      />
      <span style={{
        fontFamily: 'var(--font-sans)', fontSize: '1.75rem', fontWeight: 800,
        letterSpacing: '-0.02em', lineHeight: 1,
        color: hovered ? '#ffffff' : 'rgba(255,255,255,0.55)',
        transition: 'color 0.2s ease',
      }}>
        {label}
      </span>
    </motion.button>
  )
}

// ── Book Now button ───────────────────────────────────────────────────────────
function BookButton({ onClick, fullWidth = false }: { onClick: () => void; fullWidth?: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      aria-label="Book a counselling session"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.45rem',
        background: '#C21818',
        color: '#ffffff',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: fullWidth ? '0.95rem' : '0.82rem',
        letterSpacing: '-0.01em',
        padding: fullWidth ? '0.9rem 1.5rem' : '0.6rem 1.25rem',
        borderRadius: '999px',
        border: 'none',
        cursor: 'pointer',
        width: fullWidth ? '100%' : 'auto',
        boxShadow: '0 2px 14px rgba(194,24,24,0.3)',
        whiteSpace: 'nowrap',
      }}
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 hover:bg-red-700 transition-colors"
    >
      Book Now
      <ArrowRight size={fullWidth ? 17 : 14} strokeWidth={2.2} aria-hidden="true" />
    </motion.button>
  )
}
