export default function SectionLabel({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`section-label ${className}`}>
      <span className="section-label-line" aria-hidden="true" />
      <span className="section-label-text">{text}</span>
    </div>
  )
}
