export function ComingSoon({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[.14em] ${light ? 'bg-coral-500 text-white' : 'bg-coral-100 text-coral-600'} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current motion-safe:animate-pulse" /> Coming Soon
    </span>
  )
}
