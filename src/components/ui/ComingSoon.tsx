import { FadeIn } from '../../animations'
import SectionLabel from './SectionLabel'
import Button from './Button'

export default function ComingSoon({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <section
      style={{ minHeight: '70vh', background: '#F8F8F8' }}
      className="flex items-center justify-center px-6 py-32"
    >
      <div className="max-w-2xl text-center">
        <FadeIn direction="up" delay={0}>
          <div className="flex justify-center">
            <SectionLabel text={label} className="justify-center" />
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.1}>
          <h1 className="font-heading font-bold text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.15] tracking-[-0.02em] text-gray-900 mb-6">
            {title}
          </h1>
        </FadeIn>

        <FadeIn direction="up" delay={0.18}>
          <p className="text-base md:text-lg text-gray-600 leading-[1.75] mb-10">
            {description}
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={0.26}>
          <Button to="/" variant="filled-red" size="md">
            Back to Home
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}
