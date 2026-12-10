import { ComingSoon } from '../components/ui/ComingSoon'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { steps } from '../data/content'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { PhoneFrame, stepScreens } from '../components/mockups/Phone'
import { FloatCard } from '../components/ui/FloatCard'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMedia'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { Search, MousePointerClick, Link2, Sparkles } from 'lucide-react'

const icons = [Search, MousePointerClick, Link2, Sparkles]

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const desktop = useIsDesktop()
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.fromTo(fill.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 55%', end: 'bottom 55%', scrub: true } })
      } else if (fill.current) fill.current.style.transform = 'scaleY(1)'
      const stepEls = gsap.utils.toArray<HTMLElement>('[data-step]')
      // Active step is derived from live geometry so it stays correct after lazy sections change layout.
      const compute = () => {
        const mid = window.innerHeight * 0.55
        let cur = 0
        stepEls.forEach((el, i) => { if (el.getBoundingClientRect().top <= mid) cur = i })
        setActive(cur)
      }
      ScrollTrigger.create({ trigger: list.current, start: 'top bottom', end: 'bottom top', onUpdate: compute, onRefresh: compute, onToggle: compute })
      stepEls.forEach((el) => {
        if (!reduce) gsap.fromTo(el.querySelector('[data-node]'), { scale: 0.6 }, { scale: 1, ease: 'back.out(2)', duration: 0.6, scrollTrigger: { trigger: el, start: 'top 65%', toggleActions: 'play none none reverse' } })
      })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  const Screen = stepScreens[active]
  return (
    <section id="how" ref={root} className="relative bg-white py-24 lg:py-32" aria-labelledby="how-title">
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-500">How Apnazo works</span><ComingSoon /></p></Reveal>
          <div id="how-title" className="mt-4"><SplitHeading text="Simple Steps. Seamless Experiences." className="h-section text-navy-900" /></div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_minmax(300px,380px)] lg:gap-24">
          <div className="relative">
            <div aria-hidden className="absolute bottom-8 left-[27px] top-8 w-[3px] rounded bg-electric-100">
              <div ref={fill} className="h-full origin-top rounded bg-gradient-to-b from-electric-500 to-coral-500" style={{ transform: 'scaleY(0)' }} />
            </div>
            <ol ref={list} className="relative">
              {steps.map((s, i) => {
                const Icon = icons[i]
                const Mobile = stepScreens[i]
                return (
                  <li key={s.n} data-step className="relative flex gap-6 pb-14 last:pb-0 lg:min-h-[58vh] lg:items-center lg:pb-0">
                    <div data-node className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-lg transition-colors duration-500 ${i <= active ? 'bg-electric-500 text-white' : 'bg-electric-100 text-electric-600'}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="font-display text-sm font-semibold tracking-widest text-coral-500">STEP {s.n}</p>
                      <h3 className={`mt-2 text-3xl font-bold transition-colors duration-500 sm:text-4xl ${i === active || !desktop ? 'text-navy-900' : 'text-navy-900/35'}`}>{s.title}</h3>
                      <p className="mt-3 max-w-md text-lg text-muted">{s.text}</p>
                      <div className="mt-6 w-44 lg:hidden"><PhoneFrame><Mobile /></PhoneFrame></div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-[calc(50vh-300px)]">
              <div className="relative mx-auto w-[min(100%,300px)]">
                <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-electric-500/10 blur-3xl" />
                <PhoneFrame>
                  <AnimatePresence mode="wait">
                    <motion.div key={active} className="h-full" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
                      <Screen />
                    </motion.div>
                  </AnimatePresence>
                </PhoneFrame>
                <FloatCard className="-left-20 top-[14%]" delay={0.1} dur={6}>
                  <p className="text-[11px] font-semibold text-muted">Step {steps[active].n}</p>
                  <p className="font-display text-sm font-bold text-navy-900">{steps[active].title}</p>
                </FloatCard>
                <div className="absolute -right-16 bottom-[18%] flex gap-1.5 rounded-full bg-white px-3 py-2 shadow-lg">
                  {steps.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-coral-500' : 'w-2 bg-electric-100'}`} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-12 max-w-2xl text-sm text-muted">Interface previews are illustrative. Ordering, booking and status options can differ between services and providers.</p>
      </div>
    </section>
  )
}
