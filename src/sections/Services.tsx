import { ComingSoon } from '../components/ui/ComingSoon'
import { ArrowUpRight, ShoppingBasket } from 'lucide-react'
import { motion } from 'framer-motion'
import { services, groceryCategories, type Service } from '../data/content'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Photo } from '../components/ui/Photo'
import { Tilt } from '../components/ui/Tilt'
import { scrollToService } from '../lib/scroll'

const ease = [0.22, 1, 0.36, 1] as const

function Cta({ s, light }: { s: Service; light?: boolean }) {
  return (
    <a
      href={`#story-${s.key}`}
      onClick={(e) => { e.preventDefault(); scrollToService(s.key) }}
      className={`group/cta inline-flex items-center gap-2 font-display text-sm font-semibold after:absolute after:inset-0 after:content-[''] ${light ? 'text-white' : 'text-navy-900'}`}
      aria-label={`Explore Service: ${s.label}`}
      data-cursor="hover"
    >
      Explore Service
      <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover/cta:rotate-45 group-hover/cta:scale-110 ${light ? 'bg-white text-navy-900' : 'bg-navy-900 text-white'} group-hover/cta:bg-coral-500 group-hover/cta:text-white`}>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  )
}

const Tag = ({ s, light }: { s: Service; light?: boolean }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[.14em] ${light ? 'bg-white/15 text-white backdrop-blur-sm' : 'bg-navy-900/5 text-navy-900'}`}>
    <s.icon className="h-3.5 w-3.5" /> {s.label}<ComingSoon light={light} className="!px-2 !py-0.5 !text-[9px]" />
  </span>
)

const zoom = 'transition-transform duration-[900ms] ease-out group-hover:scale-110'

function Card({ s, i }: { s: Service; i: number }) {
  const base = 'group relative isolate h-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_-34px_rgba(10,31,82,.45)]'
  const h = <h3 className="text-2xl font-bold leading-tight sm:text-[1.7rem]">{s.title}</h3>

  let body
  switch (s.key) {
    case 'shop':
      body = (
        <div className={`${base} min-h-[460px] text-white lg:min-h-[640px]`}>
          <div className={`absolute inset-0 ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 58vw, 100vw" /></div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
          <div className="relative flex h-full min-h-[460px] flex-col justify-between p-7 sm:p-9 lg:min-h-[640px]">
            <Tag s={s} light />
            <div className="max-w-md"><div className="[&_h3]:text-3xl sm:[&_h3]:text-4xl">{h}</div><p className="mt-3 text-white/80">{s.description}</p><div className="mt-6"><Cta s={s} light /></div></div>
          </div>
        </div>
      )
      break
    case 'food':
      body = (
        <div className={`${base} flex min-h-[340px] bg-navy-900 text-white`}>
          <div className="relative z-10 flex w-[62%] flex-col justify-between p-7 sm:p-8">
            <Tag s={s} light />
            <div><div>{h}</div><p className="mt-3 text-sm text-white/70">{s.description}</p><div className="mt-5"><Cta s={s} light /></div></div>
          </div>
          <div className="absolute inset-y-0 right-0 w-[48%] [clip-path:ellipse(100%_100%_at_100%_50%)]"><div className={`h-full ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 24vw, 50vw" /></div><div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/30 to-transparent" /></div>
        </div>
      )
      break
    case 'services':
      body = (
        <div className={`${base} flex min-h-[340px] flex-col bg-electric-100`}>
          <div className="relative h-44 overflow-hidden sm:h-52"><div className={`h-full ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 42vw, 100vw" /></div><div className="absolute left-5 top-5"><Tag s={s} /></div></div>
          <div className="relative flex flex-1 flex-col justify-between p-7 text-navy-900 sm:p-8"><div>{h}<p className="mt-3 text-sm text-navy-900/70">{s.description}</p></div><div className="mt-5"><Cta s={s} /></div></div>
        </div>
      )
      break
    case 'rent':
      body = (
        <div className={`${base} flex min-h-[460px] flex-col bg-coral-100 text-navy-900`}>
          <div className="relative z-10 p-7 sm:p-8"><Tag s={s} />{<div className="mt-4">{h}</div>}<p className="mt-3 text-sm text-navy-900/70">{s.description}</p><div className="mt-5"><Cta s={s} /></div></div>
          <div className="relative mx-6 mt-auto h-44 overflow-hidden rounded-t-[999px] sm:h-52"><div className={`h-full ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 30vw, 100vw" /></div></div>
        </div>
      )
      break
    case 'daily':
      body = (
        <div className={`${base} min-h-[460px] text-white`}>
          <div className={`absolute inset-0 ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 30vw, 100vw" /></div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-navy-950/30" />
          <div className="relative flex h-full min-h-[460px] flex-col justify-between p-6 sm:p-7">
            <Tag s={s} light />
            <div className="glass-dark rounded-2xl p-5"><div>{h}</div><p className="mt-2 text-sm text-white/75">{s.description}</p><div className="mt-4"><Cta s={s} light /></div></div>
          </div>
        </div>
      )
      break
    default:
      body = (
        <div className={`${base} flex min-h-[460px] flex-col bg-gradient-to-br from-navy-900 to-navy-700 text-white`}>
          <div className="relative h-52 overflow-hidden sm:h-56"><div className={`h-full ${zoom}`}><Photo name={s.image} alt={s.alt} sizes="(min-width: 1024px) 30vw, 100vw" /></div><div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" /><div className="absolute left-6 top-6"><Tag s={s} light /></div></div>
          <div className="relative flex flex-1 flex-col justify-between p-7 sm:p-8"><div>{h}<p className="mt-3 text-sm text-white/70">{s.description}</p></div><div className="mt-5"><Cta s={s} light /></div></div>
        </div>
      )
  }

  return (
    <motion.li
      className={`list-none ${s.key === 'shop' ? 'lg:col-span-7 lg:row-span-2' : s.key === 'food' || s.key === 'services' ? 'lg:col-span-5' : 'lg:col-span-6'}`}
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.85, delay: (i % 3) * 0.08, ease }}
    >
      <Tilt className="h-full" max={s.key === 'shop' ? 3 : 5}>{body}</Tilt>
    </motion.li>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative bg-soft py-24 lg:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow text-coral-500">Core services</p></Reveal>
          <div id="services-title" className="mt-4"><SplitHeading text="Your Everyday World, Connected." className="h-section text-navy-900" /></div>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {services.map((s, i) => <Card key={s.key} s={s} i={i} />)}
        </ul>

        <motion.div
          className="relative mt-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#062b26] via-[#0a3a33] to-navy-900 p-7 text-white shadow-[0_24px_60px_-34px_rgba(10,31,82,.45)] sm:p-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.85, ease }}
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[.14em] text-white backdrop-blur-sm">
                <ShoppingBasket className="h-3.5 w-3.5 text-emerald-300" /> Grocery Delivery
                <ComingSoon light className="!px-2 !py-0.5 !text-[9px]" />
              </span>
              <h3 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Fresh Groceries From Your Neighbourhood Stores.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                From farm-fresh fruits and vegetables to dairy, atta, rice, spices and household essentials — get everything your kitchen needs from trusted local kirana stores and supermarkets.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Grocery categories">
                {groceryCategories.map((cat) => (
                  <li key={cat} className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm">
                    {cat}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => scrollToService('daily')}
                  className="group/cta inline-flex items-center gap-2 font-display text-sm font-semibold text-white"
                  data-cursor="hover"
                >
                  Explore Grocery &amp; Daily
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-900 transition-all duration-300 group-hover/cta:rotate-45 group-hover/cta:scale-110 group-hover/cta:bg-coral-500 group-hover/cta:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/15">
                <div className={`h-full ${zoom}`}><Photo name="shop" alt="Fresh vegetables and fruit arranged on grocery shelves" sizes="(min-width: 1024px) 20vw, 45vw" /></div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">Fresh Produce</span>
              </div>
              <div className="group relative mt-5 aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/15 sm:mt-7">
                <div className={`h-full ${zoom}`}><Photo name="shop-aisle" alt="A supermarket aisle stocked with fresh groceries and everyday household products" sizes="(min-width: 1024px) 20vw, 45vw" /></div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">Kirana &amp; Staples</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
