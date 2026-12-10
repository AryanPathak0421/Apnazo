import { ComingSoon } from '../components/ui/ComingSoon'
import { motion } from 'framer-motion'
import { Store, Wrench, Route, LayoutGrid, ClipboardList, CalendarClock, Settings, BarChart3, Bell } from 'lucide-react'
import { partnerCards } from '../data/content'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Photo } from '../components/ui/Photo'
import { FloatCard } from '../components/ui/FloatCard'
import { siteConfig } from '../config/site'

const icon = { store: Store, wrench: Wrench, route: Route }
const bars = [38, 56, 44, 72, 52, 84, 63, 90]

function Dashboard() {
  return (
    <div aria-hidden className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,.7)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 border-b border-navy-900/5 bg-electric-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 h-4 flex-1 rounded bg-white" />
      </div>
      <div className="grid grid-cols-[48px_1fr] sm:grid-cols-[56px_1fr]">
        <div className="flex flex-col items-center gap-4 border-r border-navy-900/5 bg-navy-900 py-5 text-white/70">
          <LayoutGrid className="h-5 w-5 text-coral-400" /><ClipboardList className="h-5 w-5" /><CalendarClock className="h-5 w-5" /><BarChart3 className="h-5 w-5" /><Settings className="mt-auto h-5 w-5" />
        </div>
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-bold text-navy-900 sm:text-base">Business dashboard</p>
            <span className="rounded-full bg-electric-100 px-2.5 py-1 text-[10px] font-semibold text-electric-600">Illustrative preview</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {['Catalogue', 'Orders', 'Bookings'].map((t, i) => (
              <div key={t} className="rounded-xl border border-navy-900/5 p-3">
                <p className="text-[10px] font-semibold text-muted">{t}</p>
                <span className={`mt-2 block h-3 w-3/5 rounded ${i === 0 ? 'bg-electric-500' : i === 1 ? 'bg-coral-500' : 'bg-navy-800'}`} />
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-28 items-end gap-2 rounded-xl bg-electric-50 p-3 sm:h-36">
            {bars.map((h, i) => (
              <motion.span key={i} className="flex-1 rounded-t bg-gradient-to-t from-electric-600 to-electric-400" initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }} />
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            {[70, 55, 62].map((w, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-navy-900/5 p-2.5"><span className="h-6 w-6 rounded-md bg-electric-100" /><span className="h-2.5 rounded bg-slate-200" style={{ width: `${w}%` }} /></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Partners() {
  return (
    <section id="partners" className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32" aria-labelledby="partners-title">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full opacity-40 [background:radial-gradient(closest-side,rgba(31,92,255,.45),transparent)]" />
      <div className="container-x relative">
        <div className="max-w-3xl">
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-400">Business and partner ecosystem</span><ComingSoon light /></p></Reveal>
          <div id="partners-title" className="mt-4"><SplitHeading text="Grow Your Business with Apnazo." className="h-section" /></div>
          <Reveal delay={0.1}><p className="mt-6 max-w-2xl text-lg text-white/70">Bring your business into a connected local marketplace and make your products and services accessible to more customers.</p></Reveal>
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="grid gap-4">
            {partnerCards.map((c, i) => {
              const I = icon[c.icon]
              return (
                <motion.article key={c.title} className="group rounded-3xl border border-white/10 bg-white/[.04] p-6 transition-colors hover:border-electric-400/50 hover:bg-white/[.07] sm:p-7" initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.75, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -4 }}>
                  <div className="flex items-start gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric-500 text-white transition-colors group-hover:bg-coral-500"><I className="h-6 w-6" /></span>
                    <div><h3 className="text-xl font-bold">{c.title}</h3><p className="mt-2 text-white/65">{c.text}</p></div>
                  </div>
                </motion.article>
              )
            })}
            <div className="mt-4"><Button size="lg" variant="primary" href={siteConfig.partnerUrl} arrow>Become an Apnazo Partner</Button></div>
          </div>

          <div className="relative pb-12 pt-4 lg:pt-0">
            <div className="absolute -top-6 right-0 hidden h-56 w-64 overflow-hidden rounded-3xl border border-white/10 sm:block lg:-right-6"><Photo name="partner-shop" alt="A shop owner handing a phone payment terminal to a customer at the counter" sizes="256px" /><div aria-hidden className="absolute inset-0 bg-navy-950/20" /></div>
            <div className="relative mt-24 sm:mt-28"><Dashboard /></div>
            <FloatCard className="-left-2 bottom-0 sm:-left-8" delay={0.3} dur={6} dark>
              <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral-500"><Bell className="h-4 w-4" /></span><div><p className="text-xs font-semibold">New request</p><p className="text-[11px] text-white/65">Illustrative notification</p></div></div>
            </FloatCard>
          </div>
        </div>
      </div>
    </section>
  )
}
