import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('404')
  return (
    <div className="fe-container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
        <Compass className="h-12 w-12" />
      </div>
      <p className="mt-6 text-6xl font-extrabold tracking-tight text-navy-800 dark:text-white">404</p>
      <h1 className="mt-2 text-xl font-extrabold text-navy-800 dark:text-white">We couldn’t find that page</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        The link may be broken or the dish has already been eaten. Let’s get you back to something delicious.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="fe-btn-primary">Back to home</Link>
        <Link to="/products" className="fe-btn-outline">Browse menu</Link>
      </div>
    </div>
  )
}
