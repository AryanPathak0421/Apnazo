import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { services } from '../../data/content'
import { siteConfig, type SocialKey } from '../../config/site'
import { scrollToId, scrollToService } from '../../lib/scroll'

type IconProps = { className?: string }
const svg = (d: string) => ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d} /></svg>
)
const Instagram = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>
)
const Facebook = svg('M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z')
const Linkedin = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M7 10v8M7 6.5v.01M11 18v-8m0 3a3 3 0 0 1 6 0v5" /><rect x="3" y="3" width="18" height="18" rx="3" /></svg>
)
const Youtube = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></svg>
)
const socialIcons: Record<SocialKey, { Icon: (p: IconProps) => React.JSX.Element; label: string }> = {
  instagram: { Icon: Instagram, label: 'Instagram' },
  facebook: { Icon: Facebook, label: 'Facebook' },
  linkedin: { Icon: Linkedin, label: 'LinkedIn' },
  youtube: { Icon: Youtube, label: 'YouTube' },
}

const colHead = 'font-display text-sm font-semibold text-white'
const link = 'text-sm text-white/65 transition hover:text-white'

export function Footer() {
  const socials = (Object.keys(siteConfig.social) as SocialKey[]).filter((k) => siteConfig.social[k])
  return (
    <footer className="relative bg-navy-950 text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">Apnazo is a hyperlocal super app connecting customers, local businesses, service providers and delivery partners in one digital ecosystem.</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map((k) => {
                  const { Icon, label } = socialIcons[k]
                  return (
                    <li key={k}><a href={siteConfig.social[k]} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white"><Icon className="h-4 w-4" /></a></li>
                  )
                })}
              </ul>
            )}
          </div>
          <div>
            <h3 className={colHead}>Explore</h3>
            <ul className="mt-4 grid gap-3">
              {services.map((s) => (
                <li key={s.key}><button className={link} onClick={() => scrollToService(s.key)}>{s.label}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={colHead}>Company</h3>
            <ul className="mt-4 grid gap-3">
              <li><Link className={link} to="/#about" onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); scrollToId('about') } }}>About Us</Link></li>
              <li><Link className={link} to="/#contact" onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); scrollToId('contact') } }}>Contact</Link></li>
              <li><a className={link} href={siteConfig.partnerUrl} target="_blank" rel="noopener noreferrer">Become a Partner</a></li>
            </ul>
          </div>
          <div>
            <h3 className={colHead}>Support</h3>
            <ul className="mt-4 grid gap-3">
              <li><Link className={link} to="/#faq" onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); scrollToId('faq') } }}>FAQs</Link></li>
              <li><Link className={link} to="/help">Help Center</Link></li>
              <li><Link className={link} to="/terms">Terms &amp; Conditions</Link></li>
              <li><Link className={link} to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Apnazo. All rights reserved.</p>
          <a href={siteConfig.officialSite} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">apnazo.com</a>
        </div>
      </div>
    </footer>
  )
}
