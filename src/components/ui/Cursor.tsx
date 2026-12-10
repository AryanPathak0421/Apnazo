import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'
import { useState } from 'react'

export function Cursor() {
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 })
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const on = fine && !reduce

  useEffect(() => {
    if (!on) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      setHover(!!t?.closest?.('a,button,[data-cursor="hover"],summary,[role="button"]'))
    }
    const d = () => setDown(true)
    const u = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', d)
    window.addEventListener('pointerup', u)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', d)
      window.removeEventListener('pointerup', u)
    }
  }, [on, x, y])

  if (!on) return null
  return (
    <motion.div className="cursor-ring" style={{ x: sx, y: sy }} aria-hidden>
      <motion.div
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-coral-500/80 mix-blend-multiply"
        animate={{ scale: down ? 0.7 : hover ? 1.9 : 1, backgroundColor: hover ? 'rgba(255,122,0,0.12)' : 'rgba(255,122,0,0)' }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </motion.div>
  )
}
