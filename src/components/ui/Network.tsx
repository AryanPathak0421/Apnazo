import { motion } from 'framer-motion'
import { Users, Store, Wrench } from 'lucide-react'
import { LogoMark } from './Logo'

const nodes = [
  { l: 'Customers', x: 14, y: 50, I: Users, c: 'bg-electric-500' },
  { l: 'Local businesses', x: 86, y: 20, I: Store, c: 'bg-coral-500' },
  { l: 'Service providers', x: 86, y: 80, I: Wrench, c: 'bg-navy-800' },
]

/** Animated connection diagram between customers, businesses and providers. */
export function Network() {
  const paths = ['M14 50 C 30 50, 36 50, 50 50', 'M50 50 C 66 50, 70 20, 86 20', 'M50 50 C 66 50, 70 80, 86 80']
  return (
    <div className="relative aspect-[360/230] w-full rounded-3xl border border-navy-900/10 bg-white p-4 shadow-[0_24px_60px_-30px_rgba(10,42,117,.35)]" role="img" aria-label="Diagram: customers, local businesses and service providers connected through Apnazo">
      <div className="relative h-full w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {paths.map((d, i) => (
            <g key={d}>
              <motion.path d={d} fill="none" stroke="#c9d7ff" strokeWidth="0.9" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 + i * 0.25 }} />
              <path d={d} fill="none" stroke="#1f5cff" strokeWidth="1.4" strokeDasharray="1.5 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="motion-safe:animate-[dash_1.6s_linear_infinite]" />
            </g>
          ))}
        </svg>
        <motion.div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white p-2.5 shadow-lg ring-2 ring-electric-500/20 sm:h-20 sm:w-20" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 16 }}>
          <LogoMark size={38} className="!h-[72%] !w-auto" />
        </motion.div>
        {nodes.map((n, i) => (
          <motion.div key={n.l} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1" style={{ left: `${n.x}%`, top: `${n.y}%` }} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.2, type: 'spring', stiffness: 220, damping: 18 }}>
            <span className={`flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md sm:h-12 sm:w-12 ${n.c}`}><n.I className="h-5 w-5" /></span>
            <span className="whitespace-nowrap text-[11px] font-semibold text-navy-900 sm:text-xs">{n.l}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
