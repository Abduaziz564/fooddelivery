import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { MapPin, CreditCard, Banknote, Gift, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { createOrder } from '../../features/orders/ordersSlice'
import { clearCart, selectCartDetailed, selectCartTotals } from '../../features/cart/cartSlice'
import { clearAppliedCode } from '../../features/promo/promoSlice'
import { creditCashback, redeemCashback } from '../../features/auth/authSlice'
import SmartImage from '../../components/common/SmartImage'
import EmptyState from '../../components/common/EmptyState'
import { formatPrice, getProductName } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function CheckoutPage() {
  usePageTitle('Checkout')
  const t = useT()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser } = useSelector((state) => state.auth)
  const items = useSelector(selectCartDetailed)
  const { subtotal, discount, deliveryFee, total } = useSelector(selectCartTotals)
  const { appliedCode } = useSelector((state) => state.promo)
  const language = useSelector((state) => state.theme.language)

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
    note: '',
    paymentMethod: 'card',
  })
  const [useCashback, setUseCashback] = useState(false)
  const [errors, setErrors] = useState({})

  const availableCashback = currentUser?.cashback || 0
  const cashbackUsed = useCashback ? Math.min(availableCashback, Math.floor(total * 0.5)) : 0
  const payable = Math.max(0, total - cashbackUsed)
  const earned = Math.round(payable * 0.05)

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Please enter a valid phone number.'
    if (form.address.trim().length < 6) next.address = 'Please enter a complete delivery address.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!items.length) return toast.error('Your cart is empty')
    if (!validate()) return toast.error('Please fix the highlighted fields')

    const order = {
      id: `FE-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser.id,
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      note: form.note.trim(),
      items: items.map((i) => ({
        productId: i.productId,
        name: getProductName(i.product, language),
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image,
      })),
      subtotal,
      discount,
      deliveryFee,
      cashbackUsed,
      total: payable,
      cashbackEarned: earned,
      promoCode: appliedCode || '',
      paymentMethod: form.paymentMethod,
      status: 'Pending',
    }
    dispatch(createOrder(order))
    if (cashbackUsed > 0) dispatch(redeemCashback(currentUser.id, cashbackUsed))
    if (earned > 0) dispatch(creditCashback(currentUser.id, earned))
    dispatch(clearCart())
    dispatch(clearAppliedCode())
    toast.success('Order placed successfully!')
    navigate(`/orders/${order.id}`)
  }

  if (!items.length) {
    return (
      <div className="fe-container py-10">
        <EmptyState icon={ShoppingBag} title={t('emptyCart')} description="Add some delicious dishes before checking out." actionLabel="Browse menu" actionTo="/products" />
      </div>
    )
  }

  return (
    <div className="fe-container py-8">
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('checkout')}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Almost there — confirm your delivery details</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="fe-card p-5 sm:p-6">
            <h2 className="mb-5 flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
              <MapPin className="h-5 w-5 text-brand-500" /> Delivery information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="fe-label">Full name *</label>
                <input value={form.name} onChange={(e) => setField('name', e.target.value)} className="fe-input" placeholder="Aziz Karimov" />
                {errors.name && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>}
              </div>
              <div>
                <label className="fe-label">Phone number *</label>
                <input value={form.phone} onChange={(e) => setField('phone', e.target.value)} className="fe-input" placeholder="+998 90 123 45 67" />
                {errors.phone && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="fe-label">Delivery address *</label>
                <input value={form.address} onChange={(e) => setField('address', e.target.value)} className="fe-input" placeholder="Street, building, apartment, landmark" />
                {errors.address && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="fe-label">Delivery note (optional)</label>
                <input value={form.note} onChange={(e) => setField('note', e.target.value)} className="fe-input" placeholder="e.g. Ring the doorbell, leave at the door" />
              </div>
            </div>
          </div>

          <div className="fe-card p-5 sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
              <CreditCard className="h-5 w-5 text-brand-500" /> Payment method
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { id: 'card', label: 'Card on delivery', desc: 'Pay by card when your order arrives', icon: CreditCard },
                { id: 'cash', label: 'Cash on delivery', desc: 'Pay in cash to the courier', icon: Banknote },
              ].map(({ id, label, desc, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setField('paymentMethod', id)}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    form.paymentMethod === id
                      ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-500/10'
                      : 'border-slate-200 hover:border-brand-200 dark:border-navy-700'
                  }`}
                >
                  <Icon className={`mt-0.5 h-5 w-5 ${form.paymentMethod === id ? 'text-brand-500' : 'text-slate-400'}`} />
                  <div>
                    <p className="text-sm font-extrabold text-navy-800 dark:text-white">{label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {availableCashback > 0 && (
            <label className="fe-card flex cursor-pointer items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                  <Gift className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-navy-800 dark:text-white">Use cashback balance</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Available: {formatPrice(availableCashback)} · Use up to {formatPrice(Math.min(availableCashback, Math.floor(total * 0.5)))}
                  </p>
                </div>
              </div>
              <input type="checkbox" checked={useCashback} onChange={(e) => setUseCashback(e.target.checked)} className="h-5 w-5 accent-brand-500" />
            </label>
          )}
        </div>

        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="fe-card p-5">
            <h2 className="mb-4 text-base font-extrabold text-navy-800 dark:text-white">Your order</h2>
            <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-3">
                  <SmartImage src={item.product.image} alt={item.product.name} className="h-11 w-11 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-navy-800 dark:text-white">{getProductName(item.product, language)}</p>
                    <p className="text-[11px] text-slate-400">{item.quantity} × {formatPrice(item.product.price)}</p>
                  </div>
                  <span className="text-xs font-extrabold text-navy-800 dark:text-white">{formatPrice(item.lineTotal)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-xs dark:border-navy-700">
              <div className="flex justify-between text-slate-500 dark:text-slate-400"><span>{t('subtotal')}</span><span className="font-bold">{formatPrice(subtotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-emerald-600"><span>{t('discount')} ({appliedCode})</span><span className="font-bold">-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between text-slate-500 dark:text-slate-400"><span>{t('delivery')}</span><span className="font-bold">{deliveryFee ? formatPrice(deliveryFee) : 'Free'}</span></div>
              {cashbackUsed > 0 && <div className="flex justify-between text-brand-500"><span>Cashback used</span><span className="font-bold">-{formatPrice(cashbackUsed)}</span></div>}
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-navy-800 dark:border-navy-700 dark:text-white">
                <span>{t('total')}</span><span className="text-brand-500">{formatPrice(payable)}</span>
              </div>
              <p className="rounded-xl bg-brand-50 px-3 py-2 text-[11px] font-bold text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <Gift className="mr-1 inline h-3.5 w-3.5" /> You will earn {formatPrice(earned)} cashback
              </p>
            </div>
            <button type="submit" className="fe-btn-primary mt-5 w-full">
              {t('placeOrder')} · {formatPrice(payable)} <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-medium text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5" /> Demo checkout — no real payment is processed
            </p>
          </div>
          <Link to="/cart" className="block text-center text-xs font-bold text-slate-500 hover:text-brand-500">← Back to cart</Link>
        </div>
      </form>
    </div>
  )
}
