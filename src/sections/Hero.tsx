import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { SplitHeading } from '../components/ui/Reveal'
import { HeroVisual } from '../components/three/HeroVisual'
import type { HeroState } from '../components/three/HeroScene'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMedia'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { siteConfig } from '../config/site'

const ease = [0.22, 1, 0.36, 1] as const
const fade = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } })

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const copy = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const progress = useRef<HeroState>({ p: 0 })
  const [active, setActive] = useState(true)
  const desktop = useIsDesktop()
  const reduce = usePrefersReducedMotion()

  // Pause rendering when the hero leaves the viewport.
  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // GSAP: scroll-driven hero transformation.
  useEffect(() => {
    if (reduce) { progress.current.p = 0; return }
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: stage.current,
        start: desktop ? 'top top' : 'top top',
        end: desktop ? '+=85%' : 'bottom top',
        pin: desktop,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (s) => { progress.current.p = s.progress },
      })
      gsap.to(copy.current, { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: section.current, start: desktop ? 'top top' : 'top -5%', end: desktop ? '+=60%' : 'bottom 35%', scrub: true } })
      gsap.to(glow.current, { scale: 1.6, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top top', end: desktop ? '+=85%' : 'bottom top', scrub: true } })
      return () => st.kill()
    }, section)
    return () => { ctx.revert(); progress.current.p = 0 }
  }, [desktop, reduce])

  return (
    <section id="home" ref={section} className="relative bg-white" aria-label="Introduction">
      <div ref={stage} className="relative flex min-h-svh flex-col overflow-hidden bg-gradient-to-b from-white via-electric-50 to-[#e9f0ff] lg:block lg:h-svh">
        {/* animated lighting (GPU transforms only) */}
        <div ref={glow} aria-hidden className="pointer-events-none absolute -right-[10%] top-[-12%] h-[70vmax] w-[70vmax] rounded-full opacity-35 [background:radial-gradient(closest-side,rgba(31,92,255,.35),transparent)] motion-safe:animate-[glow_9s_ease-in-out_infinite]" />
        <div aria-hidden className="pointer-events-none absolute -left-[15%] bottom-[-25%] h-[55vmax] w-[55vmax] rounded-full opacity-30 [background:radial-gradient(closest-side,rgba(255,122,0,.28),transparent)] motion-safe:animate-[glow_12s_ease-in-out_infinite_reverse]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.5] [background-image:linear-gradient(rgba(10,42,117,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(10,42,117,.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />

        {/* 3D canvas */}
        <div className="pointer-events-none relative order-2 h-[56svh] min-h-[360px] w-full lg:absolute lg:inset-0 lg:h-full" aria-hidden>
          <HeroVisual progress={progress} active={active} reduce={reduce} mobile={!desktop} />
        </div>

        <div ref={copy} className="container-x relative z-10 order-1 flex flex-1 items-center pb-2 pt-28 lg:h-full lg:pb-0 lg:pt-20">
          <div className="max-w-[640px]">
            <motion.p {...fade(0.1)} className="eyebrow inline-flex items-center gap-2 rounded-full border border-electric-500/20 bg-white/70 px-3 py-1.5 text-[.65rem] text-electric-600 sm:px-3.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500" /> Coming Soon in {siteConfig.launchCity}
            </motion.p>
            <SplitHeading as="h1" immediate delay={0.25} text={'Everything You Need.\nAll in One Place.'} className="h-display mt-5 text-navy-900" />
            <motion.p {...fade(0.9)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              From fresh groceries and everyday essentials to food delivery, home services and rentals — discover a smarter way to access everything your city offers with Apnazo.
            </motion.p>
            <motion.div {...fade(1.1)} className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" variant="primary" arrow onClick={() => scrollToId('services')}>Explore Apnazo</Button>
              <Button size="lg" variant="outline" href={siteConfig.partnerUrl}>Become a Partner</Button>
            </motion.div>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 bg-gradient-to-b from-transparent to-white" />
        <motion.button
          onClick={() => scrollToId('about')}
          aria-label="Scroll to next section"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-navy-900/60 lg:flex"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        >
          Scroll
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}><ArrowDown className="h-4 w-4" /></motion.span>
        </motion.button>
      </div>
    </section>
  )
}
