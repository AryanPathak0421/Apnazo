import { ComingSoon } from '../components/ui/ComingSoon'
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ShoppingBag, UtensilsCrossed, Wrench, PackageOpen, ShoppingBasket } from 'lucide-react'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { PhoneFrame, ExploreScreen, ChooseScreen, EnjoyScreen } from '../components/mockups/Phone'
import { useInterest } from '../components/ui/InterestModal'
import { useFinePointer, usePrefersReducedMotion } from '../hooks/useMedia'
import { siteConfig } from '../config/site'

const chips = [
  { I: ShoppingBag, c: 'bg-electric-500', pos: 'left-[2%] top-[10%]', d: 5 }, { I: UtensilsCrossed, c: 'bg-coral-500', pos: 'right-[4%] top-[6%]', d: 6.5 },
  { I: Wrench, c: 'bg-sky-500', pos: 'left-[-2%] top-[48%]', d: 7 }, { I: PackageOpen, c: 'bg-rose-500', pos: 'right-[0%] top-[50%]', d: 5.5 },
  { I: ShoppingBasket, c: 'bg-emerald-500', pos: 'left-[8%] bottom-[4%]', d: 6 },
]

export default function AppPromo() {
  const { open } = useInterest()
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 18 })
  const sy = useSpring(my, { stiffness: 80, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-14, 14])
  const rotX = useTransform(sy, [-1, 1], [8, -8])
  const on = fine && !reduce
  const { googlePlay, appStore } = siteConfig.stores

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-electric-600 py-24 text-white lg:py-32" aria-labelledby="app-title">
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-[-200px] h-[560px] w-[560px] rounded-full opacity-40 [background:radial-gradient(closest-side,rgba(255,122,0,.5),transparent)]" />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-400">The Apnazo app</span><ComingSoon light /></p></Reveal>
          <div id="app-title" className="mt-4"><SplitHeading text={'Your City. Your Needs.\nOne App.'} className="h-section" /></div>
          <Reveal delay={0.1}><p className="mt-6 max-w-lg text-lg text-white/75">Experience a smarter way to discover everyday products and services with Apnazo.</p></Reveal>
          <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" onClick={open} arrow>Get Started</Button>
            {googlePlay && <Button size="lg" variant="outlineLight" href={googlePlay}>Google Play</Button>}
            {appStore && <Button size="lg" variant="outlineLight" href={appStore}>App Store</Button>}
          </Reveal>
          {!googlePlay && !appStore && <Reveal delay={0.3}><p className="mt-5 text-sm text-white/55">The app is launching soon. Register your interest to hear first.</p></Reveal>}
        </div>

        <div
          ref={ref}
          className="relative mx-auto h-[520px] w-full max-w-[560px] [perspective:1400px] sm:h-[600px]"
          onPointerMove={on ? (e) => { const r = ref.current!.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1) } : undefined}
          onPointerLeave={() => { mx.set(0); my.set(0) }}
        >
          <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={on ? { rotateY: rotY, rotateX: rotX } : undefined}>
            <motion.div className="absolute left-[2%] top-[14%] w-[34%] [transform:translateZ(-60px)_rotateY(22deg)]" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }}><PhoneFrame><ChooseScreen /></PhoneFrame></motion.div>
            <motion.div className="absolute right-[2%] top-[14%] w-[34%] [transform:translateZ(-60px)_rotateY(-22deg)]" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}><PhoneFrame><EnjoyScreen /></PhoneFrame></motion.div>
            <motion.div className="absolute left-1/2 top-[2%] w-[44%] -translate-x-1/2 [transform:translateZ(60px)]" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
              <div className="motion-safe:animate-[floaty_6s_ease-in-out_infinite]"><PhoneFrame><ExploreScreen /></PhoneFrame></div>
            </motion.div>
            {chips.map(({ I, c, pos, d }, i) => (
              <span key={i} className={`absolute ${pos} [transform:translateZ(110px)]`}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xl ring-1 ring-white/30 motion-safe:animate-[floaty_var(--d)_ease-in-out_infinite] ${c}`} style={{ ['--d' as string]: `${d}s`, animationDelay: `${i * 0.4}s` }}><I className="h-5 w-5" /></span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
