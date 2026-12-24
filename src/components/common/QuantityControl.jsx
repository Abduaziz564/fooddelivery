import { Minus, Plus } from 'lucide-react'

export default function QuantityControl({ quantity, onIncrease, onDecrease, size = 'sm' }) {
  const btn = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-brand-200 bg-brand-50 p-1 dark:border-brand-500/30 dark:bg-brand-500/10">
      <button
        type="button"
        onClick={onDecrease}
        className={`${btn} flex items-center justify-center rounded-lg text-brand-600 transition hover:bg-white hover:shadow-sm dark:text-brand-400 dark:hover:bg-navy-700`}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[1.75rem] text-center text-sm font-extrabold text-navy-800 dark:text-white">{quantity}</span>
      <button
        type="button"
        onClick={onIncrease}
        className={`${btn} flex items-center justify-center rounded-lg bg-brand-500 text-white transition hover:bg-brand-600`}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
