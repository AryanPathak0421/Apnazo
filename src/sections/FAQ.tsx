import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data/faqs'
import { SplitHeading, Reveal } from '../components/ui/Reveal'

export function Accordion({ items, multiple = false }: { items: { q: string; a: string }[]; multiple?: boolean }) {
  const [open, setOpen] = useState<number[]>([0])
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]))
  return (
    <ul className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {items.map((f, i) => {
        const isOpen = open.includes(i)
        return (
          <li key={f.q}>
            <h3>
              <button id={`faq-b-${i}`} aria-expanded={isOpen} aria-controls={`faq-p-${i}`} onClick={() => toggle(i)} className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left">
                <span className={`font-display text-lg font-semibold transition-colors sm:text-xl ${isOpen ? 'text-electric-600' : 'text-navy-900 group-hover:text-electric-600'}`}>{f.q}</span>
                <motion.span animate={{ rotate: isOpen ? 135 : 0, backgroundColor: isOpen ? '#ff7a00' : '#e6edff', color: isOpen ? '#fff' : '#0f43b3' }} transition={{ duration: 0.3 }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"><Plus className="h-4 w-4" /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-24 lg:py-32" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal><p className="eyebrow text-coral-500">FAQ</p></Reveal>
          <div id="faq-title" className="mt-4"><SplitHeading text={'Frequently Asked\nQuestions'} className="h-section text-navy-900" /></div>
          <Reveal delay={0.1}><p className="mt-5 max-w-sm text-muted">Quick answers about how Apnazo works for customers, businesses and service professionals.</p></Reveal>
        </div>
        <Reveal><Accordion items={faqs} /></Reveal>
      </div>
    </section>
  )
}
