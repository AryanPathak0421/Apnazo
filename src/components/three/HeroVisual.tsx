import { Component, lazy, Suspense, useEffect, useState, type MutableRefObject, type ReactNode } from 'react'
import type { HeroState } from './HeroScene'
import { PhoneFrame, ExploreScreen } from '../mockups/Phone'

const HeroScene = lazy(() => import('./HeroScene'))

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { err: boolean }> {
  state = { err: false }
  static getDerivedStateFromError() { return { err: true } }
  render() { return this.state.err ? this.props.fallback : this.props.children }
}

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center lg:justify-end lg:pr-[12%]">
      <div className="w-[min(46vw,230px)] rotate-[-6deg] lg:w-[min(22vw,300px)]"><PhoneFrame><ExploreScreen /></PhoneFrame></div>
    </div>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

export function HeroVisual({ progress, active, reduce, mobile }: { progress: MutableRefObject<HeroState>; active: boolean; reduce: boolean; mobile: boolean }) {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => setOk(hasWebGL()), [])
  if (ok === false) return <Fallback />
  if (ok === null) return null
  return (
    <Boundary fallback={<Fallback />}>
      <Suspense fallback={null}>
        <HeroScene progress={progress} active={active} reduce={reduce} mobile={mobile} />
      </Suspense>
    </Boundary>
  )
}
