import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ShoppingBag, Trash2, ArrowRight, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import {
  increaseQuantity, decreaseQuantity, removeFromCart, clearCart, selectCartDetailed, selectCartTotals,
} from '../../features/cart/cartSlice'
import SmartImage from '../../components/common/SmartImage'
import QuantityControl from '../../components/common/QuantityControl'
import CartSummary from '../../components/user/CartSummary'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatPrice, getProductName } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function CartPage() {
  usePageTitle('Cart')
  const t = useT()
  const dispatch = useDispatch()
  const items = useSelector(selectCartDetailed)
  const { totalQuantity } = useSelector(selectCartTotals)
  const language = useSelector((state) => state.theme.language)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <div className="fe-container py-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('cart')}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your cart</p>
        </div>
        {items.length > 0 && (
          <button type="button" onClick={() => setConfirmOpen(true)} className="fe-btn-outline !py-2.5 text-xs !text-rose-500">
            <Trash2 className="h-4 w-4" /> Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState icon={ShoppingBag} title={t('emptyCart')} description="Looks like you haven't added any dishes yet. Explore our menu and treat yourself!" actionLabel="Browse menu" actionTo="/products" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map((item) => (
              <div key={item.productId} className="fe-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <Link to={`/products/${item.product.id}`} className="h-24 w-full shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
                  <SmartImage src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-500">{item.restaurant?.name || item.product.category}</p>
                  <Link to={`/products/${item.product.id}`} className="block truncate text-sm font-extrabold text-navy-800 hover:text-brand-500 dark:text-white">
                    {getProductName(item.product, language)}
                  </Link>
                  <p className="mt-1 text-xs text-slate-400">{formatPrice(item.product.price)} each</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <QuantityControl
                    quantity={item.quantity}
                    onIncrease={() => dispatch(increaseQuantity(item.productId))}
                    onDecrease={() => dispatch(decreaseQuantity(item.productId))}
                  />
                  <span className="min-w-[100px] text-right text-sm font-extrabold text-navy-800 dark:text-white">
                    {formatPrice(item.lineTotal)}
                  </span>
                  <button
                    type="button"
                    onClick={() => { dispatch(removeFromCart(item.productId)); toast.success('Item removed from cart') }}
                    className="rounded-xl p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <Link to="/products" className="inline-flex items-center gap-2 text-xs font-bold text-brand-500 hover:gap-3">
              <Plus className="h-4 w-4" /> Add more dishes <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <CartSummary />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Clear your cart?"
        message="All items will be removed from your shopping cart. You can always add them again."
        confirmLabel="Clear cart"
        onConfirm={() => {
          dispatch(clearCart())
          setConfirmOpen(false)
          toast.success('Cart cleared')
        }}
      />
    </div>
  )
}
