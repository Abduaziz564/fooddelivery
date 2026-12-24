import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="fe-card flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-500 dark:bg-brand-500/10">
        <Icon className="h-9 w-9" />
      </div>
      <h3 className="text-lg font-extrabold text-navy-800 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {(actionTo || onAction) && (
        actionTo ? (
          <Link to={actionTo} className="fe-btn-primary mt-6">
            {actionLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <button type="button" onClick={onAction} className="fe-btn-primary mt-6">
            {actionLabel} <ArrowRight className="h-4 w-4" />
          </button>
        )
      )}
    </div>
  )
}
