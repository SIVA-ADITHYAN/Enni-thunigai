import { useState, useEffect, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Phone, Mail, MessageCircle } from 'lucide-react'
import { FadeIn, SplitText, StaggerContainer, StaggerItem } from '../animations'
import SectionLabel from '../components/ui/SectionLabel'
import usePageTitle from '../hooks/usePageTitle'
import { plans } from '../data/pricing'

const PHONE_DISPLAY = '+91 90429 09089'
const PHONE_TEL = '+919042909089'
const PHONE_WA = '919042909089'
const EMAIL = 'williamjoshua@ennithuniga.com'

const contactMethods = [
  {
    Icon: Phone,
    label: 'Call Us',
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_TEL}`,
  },
  {
    Icon: Mail,
    label: 'Email Us',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    Icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Message us directly',
    href: `https://wa.me/${PHONE_WA}?text=${encodeURIComponent('Hi, I’d like to know more about the APOP program.')}`,
  },
]

interface FormState {
  name: string
  email: string
  phone: string
  message: string
}

const EMPTY_FORM: FormState = { name: '', email: '', phone: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  usePageTitle(
    'Contact',
    'Get in touch with Enni Thuniga to ask about the APOP career counselling program or book a session.'
  )

  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const planSlug = searchParams.get('plan')
    if (!planSlug) return
    const plan = plans.find(p => p.slug === planSlug)
    if (!plan) return
    setForm(f => ({
      ...f,
      message: `I'm interested in the ${plan.title} (${plan.price}) plan. Please share the next steps to book.`,
    }))
  }, [])

  const setField = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
  }

  const validate = (): boolean => {
    const next: Partial<FormState> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'That email doesn’t look right.'
    if (!form.message.trim()) next.message = 'Tell us a little about what you need.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const subject = `APOP enquiry from ${form.name}`
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section
        style={{ background: '#F8F8F8', paddingTop: 'clamp(7rem, 14vh, 9rem)' }}
        className="pb-16 md:pb-20 px-6"
      >
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn direction="up" delay={0}>
            <div className="flex justify-center">
              <SectionLabel text="Contact" className="justify-center" />
            </div>
          </FadeIn>

          <SplitText
            as="h1"
            text="Let's talk about your career."
            className="font-heading font-bold text-[clamp(2.25rem,5vw,4rem)] leading-[1.12] tracking-[-0.02em] text-gray-900 mb-6"
            delay={0.1}
          />

          <FadeIn direction="up" delay={0.3}>
            <p className="text-base md:text-lg text-gray-600 leading-[1.75] max-w-xl mx-auto">
              Questions about APOP, pricing, or scheduling for your college? Reach us directly, or
              send a message below and we'll get back to you within 24 hours.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Contact methods + form ─────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
          {/* Left — contact method cards */}
          <StaggerContainer className="flex flex-col gap-4" stagger={0.1} delay={0.1}>
            {contactMethods.map(({ Icon, label, value, href }) => (
              <StaggerItem key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-red-300 hover:bg-red-50 transition-colors duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-red-600 flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-red-700 transition-colors">
                      {value}
                    </p>
                  </div>
                </a>
              </StaggerItem>
            ))}

            <StaggerItem>
              <div className="rounded-2xl p-5" style={{ background: '#0A0C14' }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#C21818' }}>
                  Response Time
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(209,213,219,0.85)' }}>
                  We typically reply within 24 hours, Monday through Saturday. For urgent
                  scheduling requests, WhatsApp is fastest.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Right — form */}
          <FadeIn direction="right" delay={0.15}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5" aria-label="Contact form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-gray-700">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={setField('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:border-red-500"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className="text-sm font-semibold text-gray-700">
                    Phone <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={setField('phone')}
                    className="rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:border-red-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-semibold text-gray-700">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={setField('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="rounded-xl border border-gray-300 px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:border-red-500"
                />
                {errors.email && (
                  <p id="contact-email-error" className="text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-sm font-semibold text-gray-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={setField('message')}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="rounded-xl border border-gray-300 px-4 py-3 text-sm resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:border-red-500"
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight bg-primary text-white px-8 py-4 text-[1.05rem] shadow-[0_4px_24px_rgba(194,24,24,0.35)] hover:bg-primary-light transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
              >
                Send Message
              </button>

              <p role="status" aria-live="polite" className="text-sm text-gray-500 min-h-[1.25rem]">
                {sent && 'Opening your email client to send this message — thanks for reaching out!'}
              </p>

              <p className="text-xs text-gray-400 leading-relaxed">
                This form opens your email app with your message pre-filled — we don't have a
                server behind it yet, so nothing is sent automatically.
              </p>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
