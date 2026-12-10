import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'p' }) {
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </M>
  )
}

/** Word-by-word staggered heading reveal (Framer Motion). */
export function SplitHeading({ text, className = '', as: Tag = 'h2', delay = 0, immediate = false, highlight }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3'; delay?: number; immediate?: boolean; highlight?: string[] }) {
  const lines = text.split('\n')
  const M = motion[Tag] as typeof motion.h2
  return (
    <M
      className={className}
      aria-label={text.replace('\n', ' ')}
      initial="hidden"
      {...(immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } })}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(' ').map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block ${highlight?.includes(w.replace(/[.,]/g, '')) ? 'text-coral-500' : ''}`}
                variants={{ hidden: { y: '110%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease } } }}
              >
                {w}
              </motion.span>
              {' '}
            </span>
          ))}
        </span>
      ))}
    </M>
  )
}
