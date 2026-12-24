import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowRight, Gift, Truck, Tag } from 'lucide-react'
import PromoBox from './PromoBox'
import { selectCartTotals } from '../../features/cart/cartSlice'
import { formatPrice } from '../../utils/format'
import { useT } from '../../hooks/useT'

export default function CartSummary({ checkoutMode = false, onCheckout }) {
  const t = useT()
  const { subtotal, discount, deliveryFee, total, cashbackEarned, totalQuantity } = useSelector(selectCartTotals)

  return (
    <div className="space-y-4">
      <div className="fe-card p-5">
        <h3 className="mb-5 text-base font-extrabold text-navy-800 dark:text-white">Order summary</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-slate-500 dark:text-slate-400">
            <span>{t('subtotal')} ({totalQuantity} items)</span>
            <span className="font-bold text-navy-800 dark:text-slate-100">{formatPrice(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
              <span className="inline-flex items-center gap-1"><Tag className="h-3.5 w-3.5" /> {t('discount')}</span>
              <span className="font-bold">-{formatPrice(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> {t('delivery')}</span>
            <span className="font-bold text-navy-800 dark:text-slate-100">
              {deliveryFee === 0 ? <span className="text-emerald-600 dark:text-emerald-400">Free</span> : formatPrice(deliveryFee)}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-brand-50 px-3.5 py-2.5 text-xs font-bold text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            <span className="inline-flex items-center gap-1.5"><Gift className="h-4 w-4" /> {t('cashback')} (5%)</span>
            <span>+{formatPrice(cashbackEarned)}</span>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-4 text-base font-extrabold text-navy-800 dark:border-navy-700 dark:text-white">
            <span>{t('total')}</span>
            <span className="text-brand-500">{formatPrice(total)}</span>
          </div>
        </div>
        {!checkoutMode && totalQuantity > 0 && (
          onCheckout ? (
            <button type="button" onClick={onCheckout} className="fe-btn-primary mt-6 w-full">
              {t('checkout')} <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <Link to="/checkout" className="fe-btn-primary mt-6 w-full">
              {t('checkout')} <ArrowRight className="h-4 w-4" />
            </Link>
          )
        )}
      </div>
      <PromoBox />
    </div>
  )
}
