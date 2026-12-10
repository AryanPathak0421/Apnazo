import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center bg-electric-50 pt-24">
      <div className="container-x">
        <p className="eyebrow text-coral-500">Error 404</p>
        <h1 className="mt-3 text-5xl font-bold text-navy-900">This page could not be found.</h1>
        <div className="mt-8"><Button variant="blue" to="/" arrow>Back to home</Button></div>
      </div>
    </main>
  )
}
