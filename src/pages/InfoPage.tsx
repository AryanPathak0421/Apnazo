import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { siteConfig } from '../config/site'
import { Button } from '../components/ui/Button'

const pages: Record<string, { title: string; body: string }> = {
  terms: { title: 'Terms & Conditions', body: 'The official Terms & Conditions will be published here before the Apnazo app launches.' },
  privacy: { title: 'Privacy Policy', body: 'The official Privacy Policy will be published here before the Apnazo app launches.' },
  help: { title: 'Help Center', body: 'The Apnazo Help Center is being prepared. Until then, the official website is the best place for the latest information.' },
}

export default function InfoPage({ kind }: { kind: 'terms' | 'privacy' | 'help' }) {
  const p = pages[kind]
  return (
    <main className="min-h-[80vh] bg-electric-50 pt-32 pb-24">
      <div className="container-x max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
        <h1 className="mt-6 text-4xl font-bold text-navy-900 sm:text-5xl">{p.title}</h1>
        <p className="mt-5 text-lg text-muted">{p.body}</p>
        <div className="mt-8"><Button variant="blue" href={siteConfig.officialSite} arrow>Visit apnazo.com</Button></div>
      </div>
    </main>
  )
}
