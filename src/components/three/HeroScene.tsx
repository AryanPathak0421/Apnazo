import { useEffect, useMemo, useRef, type ReactNode, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { makeScreenTexture } from './screenTexture'

export interface HeroState { p: number }

const NAVY = '#0a2a75'
const BLUE = '#1f5cff'
const CORAL = '#ff7a00'

interface Pointer { x: number; y: number }

/* ---------- 3D props ---------- */

function Phone() {
  const { tex } = useMemo(() => makeScreenTexture(), [])
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <group>
      <RoundedBox args={[1.52, 3.12, 0.16]} radius={0.2} smoothness={5}>
        <meshStandardMaterial color="#0c1633" metalness={0.9} roughness={0.28} envMapIntensity={1.2} />
      </RoundedBox>
      <mesh position={[0, 0, 0.082]}>
        <planeGeometry args={[1.4, 3.0]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.5} toneMapped={false} />
      </mesh>
      {/* glass sheen */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[1.4, 3.0]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.035} depthWrite={false} />
      </mesh>
      {/* camera island */}
      <group position={[-0.38, 1.12, -0.1]}>
        <RoundedBox args={[0.62, 0.62, 0.07]} radius={0.14} smoothness={3}>
          <meshStandardMaterial color="#15204a" metalness={0.8} roughness={0.35} />
        </RoundedBox>
        {[[-0.14, 0.14], [0.14, 0.14], [0, -0.14]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.05, 20]} />
            <meshStandardMaterial color="#050810" metalness={1} roughness={0.15} />
          </mesh>
        ))}
      </group>
      {/* side buttons */}
      <mesh position={[0.77, 0.6, 0]}><boxGeometry args={[0.03, 0.5, 0.07]} /><meshStandardMaterial color="#1b2650" metalness={0.9} roughness={0.3} /></mesh>
      <mesh position={[-0.77, 0.7, 0]}><boxGeometry args={[0.03, 0.22, 0.07]} /><meshStandardMaterial color="#1b2650" metalness={0.9} roughness={0.3} /></mesh>
    </group>
  )
}

const Mat = ({ color, metal = 0.1, rough = 0.45 }: { color: string; metal?: number; rough?: number }) => (
  <meshStandardMaterial color={color} metalness={metal} roughness={rough} />
)

function ShoppingBag() {
  return (
    <group>
      <mesh rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.62]}>
        <cylinderGeometry args={[0.52, 0.64, 0.86, 4, 1]} />
        <Mat color={BLUE} rough={0.38} />
      </mesh>
      <mesh position={[0, 0.02, 0.2]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.34, 0.34, 0.012]} />
        <Mat color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.02, 0.208]}>
        <circleGeometry args={[0.07, 20]} />
        <meshBasicMaterial color={CORAL} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.2, 0.032, 12, 28, Math.PI]} />
        <Mat color="#0a1f52" metal={0.4} />
      </mesh>
    </group>
  )
}

function FoodPackage() {
  return (
    <group rotation={[0, 0.4, 0]}>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.95, 0.62, 0.7]} />
        <Mat color={CORAL} rough={0.5} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[1.0, 0.1, 0.76]} />
        <Mat color="#ff9a3d" rough={0.5} />
      </mesh>
      <mesh position={[0, -0.05, 0.352]}>
        <boxGeometry args={[0.95, 0.14, 0.01]} />
        <Mat color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.37, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.15, 0.028, 10, 24, Math.PI]} />
        <Mat color="#8a3d00" />
      </mesh>
      {/* cup */}
      <mesh position={[0.62, -0.1, 0.25]}>
        <cylinderGeometry args={[0.2, 0.15, 0.52, 20]} />
        <Mat color="#ffffff" />
      </mesh>
      <mesh position={[0.62, 0.2, 0.25]}>
        <cylinderGeometry args={[0.22, 0.22, 0.05, 20]} />
        <Mat color={NAVY} />
      </mesh>
    </group>
  )
}

function Hammer() {
  return (
    <group rotation={[0, 0, Math.PI / 5]}>
      <mesh>
        <cylinderGeometry args={[0.055, 0.07, 1.05, 14]} />
        <Mat color="#d98a3d" rough={0.6} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.52, 0.22, 0.2]} />
        <Mat color="#9aa6c4" metal={0.9} rough={0.25} />
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.26, 14]} />
        <Mat color={NAVY} />
      </mesh>
    </group>
  )
}

function Basket() {
  return (
    <group rotation={[0.15, -0.4, 0]}>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.62, 0.46, 0.5, 8, 1, true]} />
        <meshStandardMaterial color="#12b886" metalness={0.1} roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.46, 8]} /><Mat color="#0e8f69" /></mesh>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.62, 0.035, 8, 32]} /><Mat color="#0a6b4f" /></mesh>
      <mesh position={[0, 0.2, 0]}><torusGeometry args={[0.6, 0.03, 8, 28, Math.PI]} /><Mat color="#0a6b4f" /></mesh>
      <mesh position={[-0.2, 0.3, 0.05]}><sphereGeometry args={[0.2, 18, 14]} /><Mat color="#ff3b3b" rough={0.35} /></mesh>
      <mesh position={[0.22, 0.28, -0.05]}><sphereGeometry args={[0.19, 18, 14]} /><Mat color="#ff9a1f" rough={0.35} /></mesh>
      <mesh position={[0.02, 0.42, 0.0]}><cylinderGeometry args={[0.1, 0.12, 0.5, 14]} /><Mat color="#ffffff" /></mesh>
    </group>
  )
}

function CameraGear() {
  return (
    <group rotation={[0.1, -0.5, 0]}>
      <RoundedBox args={[1.0, 0.64, 0.42]} radius={0.08} smoothness={3}>
        <Mat color="#151d3b" metal={0.6} rough={0.35} />
      </RoundedBox>
      <mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.27, 0.22, 28]} />
        <Mat color="#d7def2" metal={0.8} rough={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.03, 28]} />
        <meshStandardMaterial color="#1f5cff" metalness={0.9} roughness={0.08} emissive="#0a2a75" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.32, 0.38, 0]}><boxGeometry args={[0.22, 0.1, 0.2]} /><Mat color={CORAL} /></mesh>
      <mesh position={[-0.32, 0.22, 0.213]}><boxGeometry args={[0.18, 0.1, 0.01]} /><Mat color="#ffffff" /></mesh>
    </group>
  )
}

/* ---------- layout / motion ---------- */

interface SatProps { base: [number, number, number]; children: ReactNode; speed: number; depth: number; progress: MutableRefObject<HeroState>; pointer: MutableRefObject<Pointer>; reduce: boolean; size?: number }

function Satellite({ base, children, speed, depth, progress, pointer, reduce, size = 1 }: SatProps) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    const o = g.current
    if (!o) return
    const p = progress.current.p
    const spread = 1 + p * 1.6
    const tx = base[0] * spread + (reduce ? 0 : pointer.current.x * depth * 0.5)
    const ty = base[1] * spread + p * 0.8 + (reduce ? 0 : pointer.current.y * depth * 0.35)
    const k = 1 - Math.pow(0.0001, dt)
    o.position.x += (tx - o.position.x) * k
    o.position.y += (ty - o.position.y) * k
    o.position.z = base[2] - p * 1.6
    o.scale.setScalar(size * (1 - p * 0.3))
  })
  return (
    <group ref={g} position={base}>
      <Float speed={reduce ? 0 : speed} rotationIntensity={reduce ? 0 : 0.7} floatIntensity={reduce ? 0 : 1.1} floatingRange={[-0.12, 0.12]}>
        {children}
      </Float>
    </group>
  )
}

function Rig({ progress, pointer, reduce, mobile }: { progress: MutableRefObject<HeroState>; pointer: MutableRefObject<Pointer>; reduce: boolean; mobile: boolean }) {
  const { viewport, invalidate } = useThree()
  const root = useRef<THREE.Group>(null)
  const phone = useRef<THREE.Group>(null)
  const wide = viewport.width / viewport.height > 1.15
  const unit = wide ? Math.min(viewport.height / 4.6, viewport.width / 12.2) : Math.min(viewport.height / 5.0, viewport.width / 4.1)
  const aspect = viewport.width / viewport.height
  const xs = Math.min(1, Math.max(0.68, 0.68 + (aspect - 1.3) * 0.64))
  const ox = wide ? viewport.width * (0.2 + (1 - xs) * 0.15) : 0

  useEffect(() => { invalidate() })

  useFrame((s, dt) => {
    const p = progress.current.p
    const r = root.current, ph = phone.current
    if (!r || !ph) return
    const sc = unit * (1 - p * 0.32)
    r.scale.setScalar(sc)
    r.position.set(ox * (1 - p * 0.6), p * viewport.height * 0.12 + (wide ? 0 : viewport.height * 0.02), 0)
    const t = s.clock.elapsedTime
    const sway = reduce ? -0.28 : Math.sin(t * 0.45) * 0.4 - 0.18 + pointer.current.x * 0.28
    ph.rotation.y += (sway + p * 0.9 - ph.rotation.y) * (1 - Math.pow(0.001, dt))
    ph.rotation.x += ((reduce ? 0.08 : -pointer.current.y * 0.18 + 0.06) - ph.rotation.x) * (1 - Math.pow(0.001, dt))
    ph.rotation.z = reduce ? -0.05 : Math.sin(t * 0.3) * 0.05 - 0.04
    ph.position.y = reduce ? 0 : Math.sin(t * 0.9) * 0.08
    if (reduce) invalidate()
  })

  const P = wide
    ? { bag: [-2.2 * xs, 1.15, 0.7], food: [2.3 * xs, 1.75, 0.6], tool: [-2.4 * xs, -0.5, 0.9], car: [2.4 * xs, -0.55, 0.9], cam: [-1.5 * xs, -2.15, 1.1], book: [1.55 * xs, -2.2, 1.0] }
    : { bag: [-1.45, 1.6, 0.7], food: [1.4, 2.05, 0.6], tool: [-1.25, -0.1, 0.9], car: [1.2, -0.2, 0.9], cam: [-0.95, -2.2, 1.1], book: [1.0, -2.3, 1.0] }
  const sats: { base: [number, number, number]; speed: number; depth: number; node: ReactNode; size?: number }[] = [
    { base: P.bag as [number, number, number], speed: 1.3, depth: 0.9, node: <ShoppingBag />, size: wide ? 1.05 : 0.8 },
    { base: P.food as [number, number, number], speed: 1.0, depth: 0.7, node: <FoodPackage />, size: wide ? 0.95 : 0.72 },
    { base: P.tool as [number, number, number], speed: 1.6, depth: 1.1, node: <Basket />, size: wide ? 1.05 : 0.8 },
    { base: P.car as [number, number, number], speed: 1.15, depth: 1.0, node: <CameraGear />, size: wide ? 0.95 : 0.78 },
    { base: P.cam as [number, number, number], speed: 1.45, depth: 1.2, node: <Hammer />, size: wide ? 1.0 : 0.78 },
  ]
  return (
    <group ref={root}>
      <group ref={phone}><Phone /></group>
      {sats.map((s, i) => (
        <Satellite key={i} base={s.base} speed={s.speed} depth={s.depth} progress={progress} pointer={pointer} reduce={reduce} size={s.size}>{s.node}</Satellite>
      ))}
      {!mobile && <ContactShadows position={[0, -2.9, 0]} opacity={0.28} scale={9} blur={2.6} far={4.2} resolution={256} color="#0a1f52" frames={reduce ? 1 : Infinity} />}
    </group>
  )
}

interface Props { progress: MutableRefObject<HeroState>; active: boolean; reduce: boolean; mobile: boolean; onReady?: () => void }

export default function HeroScene({ progress, active, reduce, mobile, onReady }: Props) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [])

  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 9], fov: 35 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? (reduce ? 'demand' : 'always') : 'never'}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); onReady?.() }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#4f82ff" distance={14} />
      <pointLight position={[5, 1, 2]} intensity={14} color="#ff9a3d" distance={12} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 5, -4]} scale={[10, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.5} position={[-6, 1, 2]} scale={[2, 6, 1]} color="#6f98ff" />
        <Lightformer form="rect" intensity={1.4} position={[6, 0, 2]} scale={[2, 6, 1]} color="#ffb067" />
        <Lightformer form="ring" intensity={1.2} position={[0, -4, 3]} scale={5} color="#ffffff" />
      </Environment>
      <Rig progress={progress} pointer={pointer} reduce={reduce} mobile={mobile} />
    </Canvas>
  )
}
