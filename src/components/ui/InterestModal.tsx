import { createContext, useContext, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowUpRight, Mail } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { LogoMark } from './Logo'

interface Ctx { open: () => void }
const InterestCtx = createContext<Ctx>({ open: () => {} })
export const useInterest = () => useContext(InterestCtx)

const paths = [
  { title: 'I am a customer', text: 'Get notified when Apnazo launches in your area.', href: siteConfig.officialSite },
  { title: 'I run a local business', text: 'List your shop, restaurant or store on Apnazo.', href: siteConfig.partnerUrl },
  { title: 'I am a service professional', text: 'Offer your skills to customers nearby.', href: siteConfig.partnerUrl },
  { title: 'I am a delivery partner', text: 'Explore ways to join the local ecosystem.', href: siteConfig.partnerUrl },
]

export function InterestProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const open = useCallback(() => setOpen(true), [])
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [isOpen])

  return (
    <InterestCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/70" onClick={() => setOpen(false)} aria-hidden />
            <motion.div
              role="dialog" aria-modal="true" aria-labelledby="interest-title"
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              initial={{ y: 40, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 30, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            >
              <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-navy-900 transition hover:bg-navy-900/5">
                <X className="h-5 w-5" />
              </button>
              <LogoMark size={40} />
              <h2 id="interest-title" className="mt-4 text-2xl font-bold text-navy-900 sm:text-3xl">Get started with Apnazo</h2>
              <p className="mt-2 text-muted">Apnazo is launching in {siteConfig.launchCity}. Choose the option that fits you and continue on the official Apnazo website.</p>
              <ul className="mt-6 grid gap-3">
                {paths.map((p, i) => (
                  <motion.li key={p.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.06 }}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-navy-900/10 p-4 transition hover:border-electric-500 hover:bg-electric-50">
                      <span>
                        <span className="block font-display font-semibold text-navy-900">{p.title}</span>
                        <span className="block text-sm text-muted">{p.text}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-electric-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </motion.li>
                ))}
              </ul>
              {siteConfig.contactEmail && (
                <a href={`mailto:${siteConfig.contactEmail}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-electric-600"><Mail className="h-4 w-4" /> Write to us</a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </InterestCtx.Provider>
  )
}
