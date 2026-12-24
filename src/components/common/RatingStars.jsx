import { Star } from 'lucide-react'

export default function RatingStars({ rating = 5, size = 'sm', showValue = false, count }) {
  const starSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className="inline-flex items-center gap-1">
      <Star className={`${starSize} fill-amber-400 text-amber-400`} />
      <span className="text-xs font-bold text-navy-800 dark:text-slate-100">{Number(rating).toFixed(1)}</span>
      {showValue && count !== undefined && (
        <span className="text-xs text-slate-400">({count})</span>
      )}
    </div>
  )
}
