import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

const MotionLink = motion.create(Link)

type ButtonVariant = 'filled-red' | 'filled-white' | 'outline-dark' | 'outline-white'
type ButtonSize = 'md' | 'lg'

interface ButtonProps {
  href?: string
  to?: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  ariaLabel?: string
  className?: string
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  'filled-red': 'bg-primary text-white shadow-[0_4px_24px_rgba(194,24,24,0.35)] hover:bg-primary-light focus-visible:ring-red-500',
  'filled-white': 'bg-white text-primary shadow-[0_6px_28px_rgba(0,0,0,0.18)] hover:bg-gray-100 focus-visible:ring-white',
  'outline-dark': 'bg-transparent text-[#141720] border-[1.5px] border-black/20 hover:border-primary hover:text-primary focus-visible:ring-red-500',
  'outline-white': 'bg-transparent text-white border-2 border-white/85 hover:bg-white/10 hover:border-white focus-visible:ring-white',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-8 py-4 text-[1.05rem]',
}

export default function Button({ href, to, children, variant = 'filled-red', size = 'lg', fullWidth, ariaLabel, className = '' }: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight no-underline cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`
  const motionProps = {
    whileHover: { scale: 1.025, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.18 },
  }

  if (to) {
    return (
      <MotionLink to={to} aria-label={ariaLabel} className={classes} {...motionProps}>
        {children}
      </MotionLink>
    )
  }

  return (
    <motion.a href={href} aria-label={ariaLabel} className={classes} {...motionProps}>
      {children}
    </motion.a>
  )
}
