import logoMark from '../../assets/logo-mark.webp'
import logoWordmark from '../../assets/logo-wordmark.webp'

const MARK_RATIO = 395 / 297
const WORD_RATIO = 747 / 183

/** Apnazo emblem mark (ribbon A, swoosh, and cart). */
export function LogoMark({ size = 36, className = '' }: { size?: number; className?: string }) {
  const width = Math.round(size * MARK_RATIO)
  return (
    <img
      src={logoMark}
      alt=""
      aria-hidden="true"
      width={width}
      height={size}
      style={{ height: size, width: 'auto' }}
      className={`block shrink-0 object-contain select-none ${className}`}
      decoding="async"
      draggable={false}
    />
  )
}

/** Full horizontal Apnazo brand logo (emblem + wordmark). */
export function Logo({ light = false, size = 36, className = '' }: { light?: boolean; size?: number; className?: string }) {
  const wordHeight = Math.round(size * 0.72)
  const wordWidth = Math.round(wordHeight * WORD_RATIO)
  return (
    <span
      className={`inline-flex items-center gap-2 ${light ? 'rounded-2xl bg-white px-3.5 py-2 shadow-lg ring-1 ring-white/15' : ''} ${className}`}
    >
      <LogoMark size={size} />
      <img
        src={logoWordmark}
        alt="Apnazo"
        width={wordWidth}
        height={wordHeight}
        style={{ height: wordHeight, width: 'auto' }}
        className="block shrink-0 object-contain select-none"
        decoding="async"
        draggable={false}
      />
    </span>
  )
}
