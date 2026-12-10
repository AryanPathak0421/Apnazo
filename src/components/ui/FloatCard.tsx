import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Floating UI card: entrance by Framer, idle float by CSS transform animation on an inner wrapper. */
export function FloatCard({ children, className = '', delay = 0, dur = 6, dark = false }: { children: ReactNode; className?: string; delay?: number; dur?: number; dark?: boolean }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`${dark ? 'glass-dark text-white' : 'glass text-navy-900'} rounded-2xl p-3.5 shadow-[0_20px_50px_-20px_rgba(5,15,43,.45)] motion-safe:animate-[floaty_var(--d)_ease-in-out_infinite]`} style={{ ['--d' as string]: `${dur}s`, animationDelay: `${delay}s` }}>
        {children}
      </div>
    </motion.div>
  )
}
