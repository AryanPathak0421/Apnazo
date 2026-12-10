import { ComingSoon } from '../components/ui/ComingSoon'
import { motion } from 'framer-motion'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { scrollToId } from '../lib/scroll'
import { siteConfig } from '../config/site'

const shapes = [
  { cls: 'left-[6%] top-[18%] h-20 w-20 rounded-3xl bg-gradient-to-br from-electric-400 to-electric-600', r: 18, d: 7 },
  { cls: 'right-[8%] top-[14%] h-14 w-14 rounded-full bg-gradient-to-br from-coral-400 to-coral-600', r: 0, d: 6 },
  { cls: 'left-[14%] bottom-[16%] h-12 w-12 rounded-full bg-white/20 ring-1 ring-white/30', r: 0, d: 8 },
  { cls: 'right-[12%] bottom-[18%] h-24 w-24 rounded-[2rem] bg-gradient-to-br from-white/25 to-white/5 ring-1 ring-white/20', r: -14, d: 9 },
  { cls: 'left-[42%] top-[8%] h-8 w-8 rotate-45 rounded-lg bg-coral-500/80', r: 45, d: 5 },
]

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-electric-600 py-28 text-white lg:py-40" aria-labelledby="cta-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      {shapes.map((s, i) => (
        <motion.span key={i} aria-hidden className={`absolute hidden shadow-2xl sm:block ${s.cls}`} initial={{ opacity: 0, scale: 0.6, rotate: s.r }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 + i * 0.1 }}>
          <span className="block h-full w-full motion-safe:animate-[floaty_var(--d)_ease-in-out_infinite]" style={{ ['--d' as string]: `${s.d}s` }} />
        </motion.span>
      ))}
      <div className="container-x relative text-center">
        <div className="mb-6"><ComingSoon light /></div>
        <div id="cta-title"><SplitHeading text={'Your Everyday World\nStarts Here.'} className="h-display mx-auto max-w-4xl" /></div>
        <Reveal delay={0.1}><p className="mx-auto mt-7 max-w-xl text-lg text-white/75">Discover a connected world of fresh groceries, local shopping, food, services and rentals with Apnazo.</p></Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" variant="primary" arrow onClick={() => scrollToId('services')}>Explore Apnazo</Button>
          <Button size="lg" variant="outlineLight" href={siteConfig.partnerUrl}>Become a Partner</Button>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="mt-10 text-sm text-white/60">
            Questions? {siteConfig.contactEmail ? <a className="underline underline-offset-4 hover:text-white" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> : <a className="underline underline-offset-4 hover:text-white" href={siteConfig.officialSite} target="_blank" rel="noopener noreferrer">Reach us through apnazo.com</a>}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
