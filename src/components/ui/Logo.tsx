import { useId } from 'react'

export function LogoMark({ size = 36 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a74ff" />
          <stop offset="1" stopColor="#0a2a75" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${id})`} />
      <path d="M12 35 24 11l12 24" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="29" r="3.6" fill="#ff7a00" />
    </svg>
  )
}

export function Logo({ light = false, size = 36 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Apnazo">
      <LogoMark size={size} />
      <span className={`font-display text-[1.45rem] font-extrabold leading-none tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
        Apna<span className="text-coral-500">zo</span>
      </span>
    </span>
  )
}
