import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState, type ReactNode } from 'react'

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const h = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])
  return reduced
}

export function FadeIn({ children, direction = 'up', delay = 0, duration = 0.7, className = '' }: {
  children: ReactNode; direction?: 'up'|'down'|'left'|'right'|'none'; delay?: number; duration?: number; className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduced = useReducedMotion()
  const offsets = { up:{y:50,x:0}, down:{y:-50,x:0}, left:{y:0,x:50}, right:{y:0,x:-50}, none:{y:0,x:0} }
  if (reduced) return <div ref={ref} className={className}>{children}</div>
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity:0, ...offsets[direction], filter:'blur(6px)' }}
      animate={inView ? { opacity:1, y:0, x:0, filter:'blur(0px)' } : {}}
      transition={{ duration, delay, ease:[0.16,1,0.3,1] }}>
      {children}
    </motion.div>
  )
}

export function SplitText({ text, className = '', delay = 0, as = 'div' }: {
  text:string; className?:string; delay?:number; as?: 'div'|'h1'|'h2'|'h3'|'p'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })
  const reduced = useReducedMotion()
  const Tag = as as any
  if (reduced) return <Tag ref={ref} className={className}>{text}</Tag>
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w,wi) => (
        <span key={wi} className="inline-block whitespace-nowrap mr-[0.3em]">
          {w.split('').map((c,ci) => (
            <motion.span key={ci} className="inline-block"
              initial={{ opacity:0, y:30, rotateX:-80, filter:'blur(4px)' }}
              animate={inView ? { opacity:1, y:0, rotateX:0, filter:'blur(0px)' } : {}}
              transition={{ duration:0.6, delay: delay + (wi*w.length+ci)*0.014, ease:[0.16,1,0.3,1] }}
              style={{ transformOrigin:'bottom' }} aria-hidden="true">
              {c}
            </motion.span>
          ))}
        </span>
      ))}
    </Tag>
  )
}

export function StaggerContainer({ children, className = '', stagger = 0.08, delay = 0 }: {
  children: ReactNode; className?:string; stagger?:number; delay?:number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })
  const reduced = useReducedMotion()
  if (reduced) return <div ref={ref} className={className}>{children}</div>
  return (
    <motion.div ref={ref} className={className}
      initial="hidden" animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden:{}, visible:{ transition:{ staggerChildren:stagger, delayChildren:delay } } }}>
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }: { children:ReactNode; className?:string }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div className={className}
      variants={{ hidden:{ opacity:0, y:24, filter:'blur(4px)' }, visible:{ opacity:1, y:0, filter:'blur(0px)', transition:{ duration:0.6, ease:[0.16,1,0.3,1] } } }}>
      {children}
    </motion.div>
  )
}

export function Counter({ end, suffix='', prefix='', duration=2, className='' }: {
  end:number; suffix?:string; prefix?:string; duration?:number; className?:string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once:true })
  const [count, setCount] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!inView) return
    if (reduced) { setCount(end); return }
    let start: number
    let raf: number
    const animate = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts-start)/(duration*1000), 1)
      setCount(Math.floor((1-Math.pow(1-progress,3))*end))
      if (progress < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [inView, end, duration, reduced])
  return <span ref={ref} className={className}>{prefix}{count}{suffix}</span>
}

export function TiltCard({ children, className='', strength=8 }: { children:ReactNode; className?:string; strength?:number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness:200, damping:20 })
  const sry = useSpring(ry, { stiffness:200, damping:20 })
  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    rx.set(-((e.clientY-rect.top)/rect.height-0.5)*strength*2)
    ry.set(((e.clientX-rect.left)/rect.width-0.5)*strength*2)
  }
  const onLeave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div ref={ref} style={{ rotateX:srx, rotateY:sry, transformPerspective:800 }}
      onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      {children}
    </motion.div>
  )
}

export function Marquee({ children, speed='normal', duration, className='' }: {
  children:ReactNode; speed?:'slow'|'normal'|'fast'; duration?:number; className?:string
}) {
  const reduced = useReducedMotion()
  const cls = reduced ? '' : speed==='slow' ? 'animate-marquee-left-slow' : 'animate-marquee-left'
  const style = !reduced && duration ? { animationDuration: `${duration}s` } : undefined
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div className={`flex shrink-0 gap-0 ${cls}`} style={style}>{children}{!reduced && children}</div>
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness:80, damping:25 })
  return (
    <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[9999] origin-left"
      style={{ scaleX, background:'linear-gradient(90deg, #C21818, #D92020)', boxShadow:'0 0 12px rgba(194,24,24,0.5)' }} />
  )
}

export function ParallaxText({ text, className='' }: { text:string; className?:string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target:ref, offset:['start end','end start'] })
  const x = useTransform(scrollYProgress, [0,1], ['8%','-55%'])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={reduced ? {} : { x }} className="whitespace-nowrap">
        <span className="font-heading font-extrabold text-[clamp(2rem,6vw,7rem)] leading-none tracking-[-0.02em]">{text}</span>
      </motion.div>
    </div>
  )
}

export function LineReveal({ className='' }: { className?:string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once:true, margin:'-40px' })
  const reduced = useReducedMotion()
  return (
    <motion.div ref={ref} className={`h-[1px] bg-gray-200 ${className}`}
      initial={{ scaleX:0 }} animate={inView && !reduced ? { scaleX:1 } : {}}
      transition={{ duration:0.8, ease:[0.16,1,0.3,1] }} style={{ transformOrigin:'left' }} />
  )
}
