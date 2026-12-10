import { ComingSoon } from '../components/ui/ComingSoon'
import { useEffect, useRef, useState } from 'react'
import { services, type Service } from '../data/content'
import { Photo } from '../components/ui/Photo'
import { useIsDesktop, usePrefersReducedMotion } from '../hooks/useMedia'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { scrollToService, story } from '../lib/scroll'

const pad = (n: number) => String(n).padStart(2, '0')

function Panel({ s, i, pinned }: { s: Service; i: number; pinned: boolean }) {
  const Icon = s.icon
  return (
    <article
      id={`story-${s.key}`}
      data-panel
      className={pinned ? 'flex h-full w-screen shrink-0 items-center px-[6vw] pt-24' : 'overflow-hidden rounded-3xl'}
      style={pinned ? undefined : { background: s.bg }}
      aria-label={s.label}
    >
      <div className={pinned ? 'grid w-full grid-cols-[1fr_1.1fr] items-center gap-[5vw]' : 'grid'}>
        <div className={pinned ? 'order-1 max-w-xl text-white' : 'order-2 p-7 text-white sm:p-10'}>
          <div className="story-seq flex items-center gap-3">
            <span className="font-display text-sm font-semibold tracking-widest" style={{ color: s.accent }}>{pad(i + 1)}</span>
            <span className="h-px w-10 bg-white/30" />
            <span className="eyebrow text-white/70">{s.chapter}</span>
          </div>
          <h3 className="story-seq mt-5 text-[clamp(2rem,3.6vw,3.6rem)] font-bold leading-[1.04]">{s.title}</h3>
          <p className="story-seq mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">{s.description}</p>
          <div className="story-seq mt-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold">
            <Icon className="h-4 w-4" style={{ color: s.accent }} /> {s.label} <ComingSoon light />
          </div>
        </div>
        <div className={pinned ? 'order-2' : 'order-1'}>
          <div className={`story-img relative ${pinned ? 'h-[58svh] max-h-[620px]' : 'aspect-[4/3]'} overflow-hidden ${pinned ? 'rounded-[36px]' : ''}`}>
            <div data-inner className="absolute inset-0 will-change-transform"><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 50vw, 100vw" /></div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent" />
            <div className="absolute bottom-5 right-5 hidden h-24 w-36 overflow-hidden rounded-2xl border-2 border-white/80 shadow-2xl lg:block" data-sub>
              <Photo name={s.image2} alt="" sizes="144px" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function HorizontalStory() {
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const desktop = useIsDesktop()
  const reduce = usePrefersReducedMotion()
  const pinned = desktop && !reduce

  useEffect(() => {
    if (!pinned) return
    const rootEl = root.current!
    const trackEl = track.current!
    const colors = services.map((s) => s.bg)
    const dist = () => Math.max(0, trackEl.scrollWidth - window.innerWidth)
    let last = 0

    const ctx = gsap.context(() => {
      const tween = gsap.to(trackEl, { x: () => -dist(), ease: 'none' })
      const st = ScrollTrigger.create({
        trigger: rootEl,
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: pin.current,
        scrub: 0.6,
        animation: tween,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const f = self.progress * (services.length - 1)
          const a = Math.floor(f), b = Math.min(services.length - 1, a + 1)
          rootEl.style.backgroundColor = gsap.utils.interpolate(colors[a], colors[b], f - a) as string
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
          const n = Math.round(f)
          if (n !== last) { last = n; setIdx(n) }
        },
      })
      story.keys = services.map((s) => s.key)
      story.start = () => st.start
      story.end = () => st.end
      story.pinned = true

      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', trackEl)
      panels.forEach((p, i) => {
        const img = p.querySelector('.story-img')
        const inner = p.querySelector('[data-inner]')
        const seq = p.querySelectorAll('.story-seq')
        const sub = p.querySelector('[data-sub]')
        const ca = i === 0 ? undefined : tween
        const trig = (start: string, end?: string, scrub?: boolean) => i === 0
          ? { trigger: rootEl, start: 'top 75%', toggleActions: 'play none none reverse' as const }
          : { trigger: p, containerAnimation: ca, start, end, scrub, toggleActions: 'play none none reverse' as const }

        gsap.fromTo(img, { clipPath: 'inset(0% 100% 0% 0% round 36px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', duration: 1.1, ease: 'power3.out', scrollTrigger: trig('left 85%') })
        gsap.fromTo(seq, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: trig('left 70%') })
        if (sub) gsap.fromTo(sub, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out', scrollTrigger: trig('left 70%') })
        if (inner) gsap.fromTo(inner, { xPercent: -10, scale: 1.25 }, { xPercent: 10, scale: 1.25, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    }, rootEl)

    return () => {
      ctx.revert()
      story.pinned = false
      rootEl.style.backgroundColor = ''
      if (bar.current) bar.current.style.transform = 'scaleX(0)'
    }
  }, [pinned])

  const active = services[idx]
  return (
    <section id="experience" ref={root} className="relative bg-navy-900" style={{ backgroundColor: pinned ? services[0].bg : undefined }} aria-labelledby="story-title">
      <div ref={pin} className={pinned ? 'relative h-svh overflow-hidden' : 'container-x py-20'}>
        <div className={pinned ? 'absolute inset-x-0 top-0 z-20 px-[6vw] pt-24' : ''}>
          <div className={pinned ? 'flex items-end justify-between gap-10' : ''}>
            <div>
              <p className="eyebrow text-coral-400">Inside the app</p>
              <h2 id="story-title" className={`mt-3 font-bold text-white ${pinned ? 'text-[clamp(1.6rem,2.6vw,2.6rem)] leading-tight' : 'h-section'}`}>One App. Five Ways to Make Life Easier.</h2>
            </div>
            {pinned && (
              <div className="w-[min(34vw,420px)] shrink-0 pb-1">
                <div className="flex items-center justify-between font-display text-sm text-white/70">
                  <span><span className="text-2xl font-bold text-white">{pad(idx + 1)}</span> / {pad(services.length)}</span>
                  <span style={{ color: active.accent }} className="font-semibold">{active.label}</span>
                </div>
                <div className="mt-3 h-[3px] w-full overflow-hidden rounded bg-white/15"><div ref={bar} className="h-full origin-left rounded bg-coral-500" style={{ transform: 'scaleX(0)' }} /></div>
                <ul className="mt-3 flex justify-between" aria-label="Services">
                  {services.map((s, i) => (
                    <li key={s.key}><button onClick={() => scrollToService(s.key)} className={`min-h-8 px-1 text-xs font-medium transition-colors ${i === idx ? 'text-white' : 'text-white/45 hover:text-white/80'}`}>{s.label}</button></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div ref={track} className={pinned ? 'flex h-full w-max will-change-transform' : 'mt-10 grid gap-6'}>
          {services.map((s, i) => <Panel key={s.key} s={s} i={i} pinned={pinned} />)}
        </div>
      </div>
    </section>
  )
}
