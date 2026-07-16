import { Marquee } from "../animations"

const ITEMS = [
  "CAREER GUIDANCE",
  "INTERVIEW PREP",
  "PROFILE BUILDING",
  "JOB OPENINGS",
  "EXPERT CONNECTS",
  "APOP PROGRAM",
  "DREAM · DARE · DO",
]

function MarqueeItem({ label }: { label: string }) {
  return (
    <>
      <span className="font-mono font-bold uppercase tracking-[0.35em] text-white text-sm whitespace-nowrap">
        {label}
      </span>
      <span
        className="mx-6 inline-block w-[6px] h-[6px] rounded-full bg-white align-middle flex-shrink-0"
        aria-hidden="true"
      />
    </>
  )
}

export default function MarqueeBand() {
  return (
    <div className="w-full py-5 overflow-hidden" style={{ backgroundColor: "#C21818" }}>
      <Marquee speed="normal" duration={35} className="w-full">
        {ITEMS.map((item) => (
          <MarqueeItem key={item} label={item} />
        ))}
      </Marquee>
    </div>
  )
}
