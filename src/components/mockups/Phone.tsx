import { type ReactNode } from 'react'
import { Search, ShoppingBag, UtensilsCrossed, Wrench, PackageOpen, ShoppingBasket, Milk, ChevronRight, Check, MapPin, Store, Home, User, Heart, Clock } from 'lucide-react'

/** Decorative CSS phone used in storytelling sections. Purely illustrative. */
export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative aspect-[9/19] w-full rounded-[2.6rem] bg-[#0c1633] p-[3.5%] shadow-[0_40px_80px_-24px_rgba(5,15,43,.55),inset_0_0_0_2px_rgba(255,255,255,.08)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-electric-50">
        <div className="absolute left-1/2 top-2 z-20 h-[3.2%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  )
}

const cats = [
  { l: 'Grocery', i: ShoppingBasket, c: 'bg-emerald-500' }, { l: 'Shop', i: ShoppingBag, c: 'bg-electric-500' }, { l: 'Food', i: UtensilsCrossed, c: 'bg-coral-500' },
  { l: 'Services', i: Wrench, c: 'bg-sky-500' }, { l: 'Rent', i: PackageOpen, c: 'bg-rose-500' }, { l: 'Daily', i: Milk, c: 'bg-teal-600' },
]

function Header({ title }: { title?: string }) {
  return (
    <div className="bg-gradient-to-br from-navy-800 to-electric-500 px-[7%] pb-[6%] pt-[13%] text-white">
      <div className="flex items-center justify-between">
        <span className="font-display text-[clamp(.8rem,2.1vw,1.15rem)] font-extrabold">Apna<span className="text-coral-400">zo</span></span>
        <span className="flex items-center gap-1 text-[clamp(.5rem,1.2vw,.7rem)] text-white/85"><MapPin className="h-[1.1em] w-[1.1em]" />Rourkela</span>
      </div>
      {title ? (
        <p className="mt-[6%] font-display text-[clamp(.7rem,1.9vw,1rem)] font-bold">{title}</p>
      ) : (
        <div className="mt-[6%] flex items-center gap-2 rounded-xl bg-white px-3 py-[3.2%] text-[clamp(.5rem,1.3vw,.72rem)] text-muted"><Search className="h-[1.4em] w-[1.4em]" />Search groceries, food, services</div>
      )}
    </div>
  )
}

function TabBar({ on = 0 }: { on?: number }) {
  const t = [Home, Heart, Clock, User]
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-navy-900/5 bg-white py-[3.5%]">
      {t.map((I, i) => <I key={i} className={`h-[clamp(.8rem,2vw,1.1rem)] w-[clamp(.8rem,2vw,1.1rem)] ${i === on ? 'text-electric-500' : 'text-slate-300'}`} />)}
    </div>
  )
}

export function ExploreScreen() {
  return (
    <div className="h-full">
      <Header />
      <div className="grid grid-cols-3 gap-[3.5%] px-[6%] pt-[6%]">
        {cats.map(({ l, i: I, c }) => (
          <div key={l} className="flex flex-col items-center gap-[10%] rounded-2xl bg-white py-[12%] shadow-sm">
            <span className={`flex h-[clamp(1.5rem,4vw,2.3rem)] w-[clamp(1.5rem,4vw,2.3rem)] items-center justify-center rounded-full text-white ${c}`}><I className="h-1/2 w-1/2" /></span>
            <span className="font-display text-[clamp(.5rem,1.3vw,.72rem)] font-semibold text-ink">{l}</span>
          </div>
        ))}
      </div>
      <div className="mx-[6%] mt-[5%] rounded-2xl bg-gradient-to-br from-navy-900 to-electric-600 p-[5%] text-white">
        <span className="rounded-full bg-coral-500 px-2 py-0.5 text-[clamp(.4rem,1vw,.6rem)] font-semibold">Launching soon</span>
        <p className="mt-2 font-display text-[clamp(.65rem,1.7vw,.95rem)] font-bold leading-tight">Five services,<br />one app.</p>
      </div>
      <TabBar />
    </div>
  )
}

const rows = [
  { n: 'Neighbourhood grocery', s: 'Nearby store', i: Store, sel: true },
  { n: 'Local cafe', s: 'Nearby store', i: UtensilsCrossed },
  { n: 'Home electrician', s: 'Local professional', i: Wrench },
  { n: 'Equipment rental', s: 'Local partner', i: PackageOpen },
]
export function ChooseScreen() {
  return (
    <div className="h-full">
      <Header title="Choose a local provider" />
      <div className="grid gap-[3%] px-[6%] pt-[6%]">
        {rows.map(({ n, s, i: I, sel }) => (
          <div key={n} className={`flex items-center gap-[4%] rounded-2xl bg-white p-[4%] shadow-sm ${sel ? 'ring-2 ring-electric-500' : ''}`}>
            <span className="flex h-[clamp(1.5rem,4vw,2.2rem)] w-[clamp(1.5rem,4vw,2.2rem)] shrink-0 items-center justify-center rounded-xl bg-electric-100 text-electric-600"><I className="h-1/2 w-1/2" /></span>
            <div className="min-w-0 flex-1"><p className="truncate font-display text-[clamp(.5rem,1.35vw,.75rem)] font-semibold text-ink">{n}</p><p className="text-[clamp(.4rem,1vw,.6rem)] text-muted">{s}</p></div>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          </div>
        ))}
      </div>
      <TabBar on={1} />
    </div>
  )
}

export function ConnectScreen() {
  return (
    <div className="h-full">
      <Header title="Confirm your request" />
      <div className="px-[6%] pt-[6%]">
        <div className="rounded-2xl bg-white p-[5%] shadow-sm">
          <p className="font-display text-[clamp(.5rem,1.35vw,.75rem)] font-semibold text-ink">Neighbourhood grocery</p>
          {[80, 62, 70].map((w, i) => (
            <div key={i} className="mt-[6%] flex items-center justify-between"><span className="h-2 rounded bg-electric-100" style={{ width: `${w}%` }} /><span className="h-2 w-[10%] rounded bg-slate-200" /></div>
          ))}
        </div>
        <div className="mt-[6%] rounded-full bg-coral-500 py-[3.5%] text-center font-display text-[clamp(.5rem,1.35vw,.75rem)] font-semibold text-white">Send request</div>
        <p className="mt-[4%] text-center text-[clamp(.4rem,1vw,.6rem)] text-muted">You connect directly with the provider</p>
      </div>
      <TabBar on={2} />
    </div>
  )
}

export function EnjoyScreen() {
  const items = ['Request sent', 'Provider confirmed', 'On the way', 'Completed']
  return (
    <div className="h-full">
      <Header title="Request status" />
      <div className="px-[6%] pt-[6%]">
        <div className="rounded-2xl bg-white p-[6%] shadow-sm">
          {items.map((t, i) => (
            <div key={t} className="flex items-center gap-[5%] py-[3.6%]">
              <span className={`flex h-[clamp(.9rem,2.4vw,1.3rem)] w-[clamp(.9rem,2.4vw,1.3rem)] items-center justify-center rounded-full ${i < 3 ? 'bg-electric-500 text-white' : 'bg-slate-200 text-slate-400'}`}>{i < 3 && <Check className="h-2/3 w-2/3" />}</span>
              <span className={`font-display text-[clamp(.5rem,1.3vw,.72rem)] ${i < 3 ? 'font-semibold text-ink' : 'text-muted'}`}>{t}</span>
            </div>
          ))}
        </div>
        <p className="mt-[4%] text-center text-[clamp(.4rem,1vw,.6rem)] text-muted">Illustrative. Status options vary by service.</p>
      </div>
      <TabBar on={2} />
    </div>
  )
}

export const stepScreens = [ExploreScreen, ChooseScreen, ConnectScreen, EnjoyScreen]
