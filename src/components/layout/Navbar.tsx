import { ComingSoon } from '../ui/ComingSoon'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { useInterest } from '../ui/InterestModal'
import { navLinks } from '../../data/content'
import { scrollToId } from '../../lib/scroll'
import { siteConfig } from '../../config/site'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname } = useLocation()
  const nav = useNavigate()
  const { open } = useInterest()
  const home = pathname === '/'

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!home) return
    const onScroll = () => {
      const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
      const mid = window.innerHeight * 0.4
      let cur = 'home'
      for (const el of els) {
        if (el.getBoundingClientRect().top <= mid) cur = el.id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [home, pathname])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menu])

  const go = (id: string) => {
    setMenu(false)
    if (home) setTimeout(() => scrollToId(id), menu ? 250 : 0)
    else { nav('/'); setTimeout(() => scrollToId(id), 600) }
  }

  const solid = scrolled || menu || !home
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'glass border-b border-navy-900/5 shadow-[0_8px_30px_-18px_rgba(10,31,82,.35)]' : 'bg-transparent'}`}>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <Link to="/" onClick={(e) => { if (home) { e.preventDefault(); scrollToId('home') } }} aria-label="Apnazo home"><Logo /></Link>

        <ul className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button onClick={() => go(l.id)} data-active={home && active === l.id} className={`nav-link relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${home && active === l.id ? 'text-electric-600' : 'text-navy-900/80 hover:text-navy-900'}`}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ComingSoon className="mr-1 hidden xl:inline-flex" />
          <Button variant="ghost" href={siteConfig.loginUrl} magnetic={false}>Login</Button>
          <Button variant="blue" onClick={open}>Get Started</Button>
        </div>

        <button className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900 lg:hidden" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={menu ? 'x' : 'm'} initial={{ rotate: -80, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 80, opacity: 0 }} transition={{ duration: 0.2 }}>
              {menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div className="overflow-hidden border-t border-navy-900/5 bg-white lg:hidden" initial={{ height: 0 }} animate={{ height: 'calc(100dvh - 4rem)' }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <ul className="container-x flex flex-col gap-1 pt-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                  <button onClick={() => go(l.id)} className="flex min-h-12 w-full items-center border-b border-navy-900/5 py-3 text-left font-display text-2xl font-semibold text-navy-900">{l.label}</button>
                </motion.li>
              ))}
              <motion.li className="mt-6 flex gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                <Button variant="outline" href={siteConfig.loginUrl} magnetic={false}>Login</Button>
                <Button variant="blue" onClick={() => { setMenu(false); open() }} magnetic={false}>Get Started</Button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
