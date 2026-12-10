import { Suspense, lazy, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero'
import { refreshScroll } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'

const loaders = {
  BrandIntro: () => import('../sections/BrandIntro'),
  Services: () => import('../sections/Services'),
  HorizontalStory: () => import('../sections/HorizontalStory'),
  HowItWorks: () => import('../sections/HowItWorks'),
  CustomerExperience: () => import('../sections/CustomerExperience'),
  Partners: () => import('../sections/Partners'),
  WhyChoose: () => import('../sections/WhyChoose'),
  AppPromo: () => import('../sections/AppPromo'),
  FAQ: () => import('../sections/FAQ'),
  FinalCTA: () => import('../sections/FinalCTA'),
}
const wrap = <K extends keyof typeof loaders>(k: K) => lazy(() => loaders[k]().then((m) => { refreshScroll(250); return m as never }))
const BrandIntro = wrap('BrandIntro'), Services = wrap('Services'), HorizontalStory = wrap('HorizontalStory'), HowItWorks = wrap('HowItWorks'), CustomerExperience = wrap('CustomerExperience'), Partners = wrap('Partners'), WhyChoose = wrap('WhyChoose'), AppPromo = wrap('AppPromo'), FAQ = wrap('FAQ'), FinalCTA = wrap('FinalCTA')

const Fallback = () => <div className="min-h-[80vh]" aria-hidden />

export default function Home() {
  const { hash } = useLocation()

  // Warm all section chunks after the hero is interactive.
  useEffect(() => {
    const warm = () => Object.values(loaders).forEach((l) => l())
    const w = window as unknown as { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(warm)
    else setTimeout(warm, 800)
  }, [])

  useEffect(() => {
    if (!hash) return
    const id = hash.slice(1)
    const t = setTimeout(() => scrollToId(id), 900)
    return () => clearTimeout(t)
  }, [hash])

  useEffect(() => {
    const onLoad = () => refreshScroll(100)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <main>
      <Hero />
      <Suspense fallback={<Fallback />}><BrandIntro /></Suspense>
      <Suspense fallback={<Fallback />}><Services /></Suspense>
      <Suspense fallback={<Fallback />}><HorizontalStory /></Suspense>
      <Suspense fallback={<Fallback />}><HowItWorks /></Suspense>
      <Suspense fallback={<Fallback />}><CustomerExperience /></Suspense>
      <Suspense fallback={<Fallback />}><Partners /></Suspense>
      <Suspense fallback={<Fallback />}><WhyChoose /></Suspense>
      <Suspense fallback={<Fallback />}><AppPromo /></Suspense>
      <Suspense fallback={<Fallback />}><FAQ /></Suspense>
      <Suspense fallback={<Fallback />}><FinalCTA /></Suspense>
    </main>
  )
}
