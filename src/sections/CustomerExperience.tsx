import { ComingSoon } from '../components/ui/ComingSoon'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check, BellRing, MapPin } from 'lucide-react'
import { benefits } from '../data/content'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Photo } from '../components/ui/Photo'
import { FloatCard } from '../components/ui/FloatCard'
import { gsap } from '../lib/gsap'
import { usePrefersReducedMotion } from '../hooks/useMedia'

export default function CustomerExperience() {
  const root = useRef<HTMLElement>(null)
  const img = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.fromTo(img.current, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo(frame.current, { y: 60 }, { y: -30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section ref={root} className="relative overflow-hidden bg-electric-50 py-24 lg:py-32" aria-labelledby="cx-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-xl">
          <div ref={frame} className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(10,31,82,.55)]">
            <div ref={img} className="absolute inset-0 will-change-transform"><Photo name="customer" alt="A person using a smartphone, tapping the screen with one hand" sizes="(min-width: 1024px) 40vw, 100vw" /></div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
          </div>
          <FloatCard className="-right-3 top-[12%] sm:-right-10" delay={0.2} dur={6}>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral-500 text-white"><BellRing className="h-4 w-4" /></span><div><p className="text-xs font-semibold">Request received</p><p className="text-[11px] text-muted">Your provider has been notified</p></div></div>
          </FloatCard>
          <FloatCard className="-left-3 bottom-[14%] sm:-left-10" delay={0.4} dur={7} dark>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-500 text-white"><MapPin className="h-4 w-4" /></span><div><p className="text-xs font-semibold">Near you</p><p className="text-[11px] text-white/65">Local businesses and providers</p></div></div>
          </FloatCard>
        </div>

        <div>
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-500">Customer experience</span><ComingSoon /></p></Reveal>
          <div id="cx-title" className="mt-4"><SplitHeading text={'Designed Around\nYour Everyday Life.'} className="h-section text-navy-900" /></div>
          <ul className="mt-10 grid gap-4">
            {benefits.map((b, i) => (
              <motion.li key={b} className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-900/5 sm:p-5" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }} whileHover={{ x: 6 }}>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-electric-500 text-white"><Check className="h-4 w-4" /></span>
                <span className="font-display text-lg font-semibold text-navy-900">{b}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
