import { type ReactNode, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'

type Variant = 'primary' | 'blue' | 'outline' | 'outlineLight' | 'ghost' | 'white'

const styles: Record<Variant, string> = {
  primary: 'bg-coral-500 text-white shadow-[0_10px_30px_-8px_rgba(255,122,0,.6)] hover:bg-coral-600',
  blue: 'bg-electric-600 text-white shadow-[0_10px_30px_-10px_rgba(15,67,179,.7)] hover:bg-navy-800',
  white: 'bg-white text-navy-900 shadow-[0_10px_30px_-10px_rgba(0,0,0,.35)] hover:bg-electric-50',
  outline: 'border border-navy-900/20 text-navy-900 hover:border-navy-900 hover:bg-navy-900/5',
  outlineLight: 'border border-white/30 text-white hover:border-white hover:bg-white/10',
  ghost: 'text-navy-900 hover:bg-navy-900/5',
}

interface Props {
  children: ReactNode
  variant?: Variant
  href?: string
  to?: string
  onClick?: () => void
  arrow?: boolean
  size?: 'md' | 'lg'
  className?: string
  magnetic?: boolean
  ariaLabel?: string
}

export function Button({ children, variant = 'primary', href, to, onClick, arrow, size = 'md', className = '', magnetic = true, ariaLabel }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const active = magnetic && fine && !reduce

  const onMove = (e: React.PointerEvent) => {
    if (!active || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const reset = () => { x.set(0); y.set(0) }

  const cls = `group relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-display font-semibold transition-colors duration-300 ${size === 'lg' ? 'px-7 py-4 text-base' : 'px-5 py-2.5 text-sm'} ${styles[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </>
  )
  const external = href && /^https?:/.test(href)
  const node = to ? (
    <Link to={to} className={cls} aria-label={ariaLabel} data-cursor="hover">{inner}</Link>
  ) : href ? (
    <a href={href} className={cls} aria-label={ariaLabel} data-cursor="hover" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
  ) : (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel} data-cursor="hover">{inner}</button>
  )

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.96 }}
      className="inline-block"
    >
      {node}
    </motion.div>
  )
}
