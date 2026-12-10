import { ComingSoon } from '../components/ui/ComingSoon'
import { motion } from 'framer-motion'
import { Layers, Search, Smartphone, Network, Repeat, ShoppingBasket, type LucideIcon } from 'lucide-react'
import { SplitHeading, Reveal } from '../components/ui/Reveal'
import { Photo } from '../components/ui/Photo'

interface F { t: string; d: string; I: LucideIcon; cls: string; img?: string; alt?: string; tone: 'img' | 'light' | 'coral' | 'navy' }

const features: F[] = [
  { t: 'Multiple Services', d: 'Shopping, food, home services, rentals and daily needs, together in one app.', I: Layers, cls: 'lg:col-span-7', img: 'city-street', alt: 'A busy city street lined with tall buildings', tone: 'img' },
  { t: 'Local Business Discovery', d: 'Find businesses from your own neighbourhood and see what they offer.', I: Search, cls: 'lg:col-span-5', img: 'partner-pos', alt: 'A shop owner using a point of sale tablet at the counter', tone: 'light' },
  { t: 'Convenient Digital Access', d: 'Browse, choose and connect from your phone, whenever you need something.', I: Smartphone, cls: 'lg:col-span-4', tone: 'coral' },
  { t: 'Connected Marketplace', d: 'Customers, businesses and providers meet in one connected local ecosystem.', I: Network, cls: 'lg:col-span-4', tone: 'navy' },
  { t: 'Flexible Rental Options', d: 'Access equipment, tools and products for exactly the time you need them.', I: Repeat, cls: 'lg:col-span-4', img: 'rent-tools', alt: 'Tools and a workbench seen from above', tone: 'img' },
]
const learn: F = { t: 'Groceries & Daily Needs Made Easy', d: 'Stock up on fresh produce, kirana staples and everyday household basics from stores near you.', I: ShoppingBasket, cls: 'lg:col-span-12', img: 'shop-aisle', alt: 'A supermarket aisle stocked with everyday household products', tone: 'img' }

function Card({ f, i }: { f: F; i: number }) {
  const dark = f.tone !== 'light'
  return (
    <motion.li
      className={`group relative isolate min-h-[260px] list-none overflow-hidden rounded-3xl p-7 ${f.cls} ${f.tone === 'light' ? 'bg-white ring-1 ring-navy-900/8' : f.tone === 'coral' ? 'bg-coral-500' : f.tone === 'navy' ? 'bg-navy-900' : 'bg-navy-900'} ${dark ? 'text-white' : 'text-navy-900'}`}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.75, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
    >
      {f.img && f.tone === 'img' && (<><div className="absolute inset-0 -z-10 transition-transform duration-[900ms] group-hover:scale-105"><Photo name={f.img} alt={f.alt ?? ''} sizes="(min-width: 1024px) 40vw, 100vw" /></div><div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/15" /></>)}
      {f.tone === 'navy' && (
        <svg aria-hidden viewBox="0 0 200 120" className="absolute -right-6 bottom-0 -z-10 h-36 w-56 opacity-40"><g stroke="#4f82ff" strokeWidth="1.5" fill="none" strokeDasharray="3 5"><path d="M20 90 L90 30 L170 70 L120 105 Z" /><path d="M90 30 L120 105" /></g><g fill="#ff9a3d"><circle cx="20" cy="90" r="5" /><circle cx="90" cy="30" r="5" /><circle cx="170" cy="70" r="5" /><circle cx="120" cy="105" r="5" /></g></svg>
      )}
      {f.tone === 'coral' && <div aria-hidden className="absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full bg-white/15" />}
      <div className="flex h-full min-h-[206px] flex-col justify-between">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.tone === 'light' ? 'bg-electric-100 text-electric-600' : 'bg-white/15 text-white backdrop-blur-sm'}`}><f.I className="h-6 w-6" /></span>
        <div className={f.tone === 'light' ? 'pr-0 sm:pr-40' : ''}><h3 className="text-xl font-bold sm:text-2xl">{f.t}</h3><p className={`mt-2 max-w-sm text-sm sm:text-base ${dark ? 'text-white/75' : 'text-muted'}`}>{f.d}</p></div>
      </div>
      {f.tone === 'light' && f.img && <div className="absolute bottom-5 right-5 hidden h-32 w-36 overflow-hidden rounded-2xl sm:block"><Photo name={f.img} alt={f.alt ?? ''} sizes="144px" /></div>}
    </motion.li>
  )
}

export default function WhyChoose() {
  return (
    <section id="why" className="bg-white py-24 lg:py-32" aria-labelledby="why-title">
      <div className="container-x">
        <div className="max-w-3xl">
          <Reveal><p className="flex items-center gap-3"><span className="eyebrow text-coral-500">Why choose Apnazo</span><ComingSoon /></p></Reveal>
          <div id="why-title" className="mt-4"><SplitHeading text="Everything Connected. Life Made Simpler." className="h-section text-navy-900" /></div>
        </div>
        <ul className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {features.map((f, i) => <Card key={f.t} f={f} i={i} />)}
          <Card f={learn} i={5} />
        </ul>
      </div>
    </section>
  )
}
