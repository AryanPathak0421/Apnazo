import { ComingSoon } from '../components/ui/ComingSoon'
import { useEffect, useRef } from 'react'
import { CheckCircle2, Package, CalendarCheck } from 'lucide-react'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Photo } from '../components/ui/Photo'
import { FloatCard } from '../components/ui/FloatCard'
import { Network } from '../components/ui/Network'
import { gsap } from '../lib/gsap'
import { usePrefersReducedMotion } from '../hooks/useMedia'

export default function BrandIntro() {
  const root = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    if (reduce) return
    const ctx = gsap.context(() => {
      // mask-based clip-path reveal tied to scroll
      gsap.fromTo(frame.current, { clipPath: 'inset(14% 10% 14% 10% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: frame.current, start: 'top 90%', end: 'top 25%', scrub: true } })
      // parallax inside the mask
      gsap.fromTo(inner.current, { yPercent: -9, scale: 1.2 }, { yPercent: 9, scale: 1.2, ease: 'none', scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  return (
    <section id="about" ref={root} className="relative bg-white py-24 lg:py-32" aria-labelledby="about-title">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-500">About Apnazo</span><ComingSoon /></p></Reveal>
          <div id="about-title" className="mt-4"><SplitHeading text={'One Platform.\nEndless Possibilities.'} className="h-section text-navy-900" /></div>
          <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-muted">Apnazo brings your city's everyday needs into one connected ecosystem. Order fresh groceries, discover local products, book trusted services and rent equipment — all through one convenient platform.</p></Reveal>
          <Reveal delay={0.2} className="mt-10"><Network /></Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <div ref={frame} className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-navy-900 sm:aspect-[4/3] lg:aspect-[5/6] xl:aspect-[4/4.6]">
            <div ref={inner} className="absolute inset-0 will-change-transform">
              <Photo name="city" alt="Aerial view of a dense city skyline beside the water at dusk" sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/10" />
            <p className="absolute bottom-6 left-6 right-6 font-display text-lg font-semibold text-white sm:text-xl">Local businesses, professionals and neighbours, connected.</p>
          </div>
          <FloatCard className="-left-2 top-[10%] sm:-left-8" delay={0.2} dur={6}>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-500 text-white"><Package className="h-4 w-4" /></span><div><p className="text-xs font-semibold">Order placed</p><p className="text-[11px] text-muted">Local grocery store</p></div></div>
          </FloatCard>
          <FloatCard className="-right-2 top-[34%] sm:-right-6" delay={0.4} dur={7}>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral-500 text-white"><CalendarCheck className="h-4 w-4" /></span><div><p className="text-xs font-semibold">Booking request</p><p className="text-[11px] text-muted">Home service professional</p></div></div>
          </FloatCard>
          <FloatCard className="bottom-[16%] left-3 sm:-left-6" delay={0.6} dur={8} dark>
            <div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-coral-400" /><div><p className="text-xs font-semibold">Rental request sent</p><p className="text-[11px] text-white/65">Camera and equipment</p></div></div>
          </FloatCard>
        </div>
      </div>
    </section>
  )
}
