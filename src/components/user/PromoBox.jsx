import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Tag, X, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { applyPromoCode, clearAppliedCode } from '../../features/promo/promoSlice'
import { selectCartTotals } from '../../features/cart/cartSlice'
import { formatPrice } from '../../utils/format'
import { useT } from '../../hooks/useT'

export default function PromoBox() {
  const dispatch = useDispatch()
  const t = useT()
  const appliedCode = useSelector((state) => state.promo.appliedCode)
  const promos = useSelector((state) => state.promo.items)
  const { subtotal } = useSelector(selectCartTotals)
  const [code, setCode] = useState('')

  const handleApply = (e) => {
    e.preventDefault()
    const result = dispatch(applyPromoCode(code, subtotal))
    if (result.ok) toast.success(`Promo ${result.promo.code} applied!`)
    else toast.error(result.error)
  }

  const appliedPromo = promos.find((p) => p.code === appliedCode)

  return (
    <div className="fe-card p-4">
      <p className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <Tag className="h-4 w-4 text-brand-500" /> {t('promoCode')}
      </p>
      {appliedPromo ? (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">{appliedPromo.code}</p>
              <p className="text-[11px] text-emerald-600/80 dark:text-emerald-400/80">
                {appliedPromo.type === 'percent' ? `${appliedPromo.value}% off` : `${formatPrice(appliedPromo.value)} off`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { dispatch(clearAppliedCode()); setCode('') }}
            className="rounded-lg p-1.5 text-emerald-700 hover:bg-emerald-100 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
            aria-label="Remove promo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="FOOD20"
            className="fe-input !py-2.5 text-xs uppercase"
          />
          <button type="submit" className="fe-btn-primary shrink-0 !px-4 !py-2.5 text-xs">
            {t('apply')}
          </button>
        </form>
      )}
    </div>
  )
}
