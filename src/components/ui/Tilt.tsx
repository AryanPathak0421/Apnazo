import { type ReactNode, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'

export function Tilt({ children, className = '', max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 160, damping: 18 })
  const sy = useSpring(py, { stiffness: 160, damping: 18 })
  const rx = useTransform(sy, [-0.5, 0.5], [max, -max])
  const ry = useTransform(sx, [-0.5, 0.5], [-max, max])
  const on = fine && !reduce
  return (
    <motion.div
      ref={ref}
      className={className}
      style={on ? { rotateX: rx, rotateY: ry, transformPerspective: 1100, transformStyle: 'preserve-3d' } : undefined}
      onPointerMove={on ? (e) => {
        const r = ref.current!.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width - 0.5)
        py.set((e.clientY - r.top) / r.height - 0.5)
      } : undefined}
      onPointerLeave={() => { px.set(0); py.set(0) }}
    >
      {children}
    </motion.div>
  )
}
