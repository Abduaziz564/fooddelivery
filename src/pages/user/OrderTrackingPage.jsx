import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft, Check, Clock, ChefHat, Bike, PackageCheck, XCircle, MapPin, Phone,
  CreditCard, Gift, X,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { cancelOrder } from '../../features/orders/ordersSlice'
import SmartImage from '../../components/common/SmartImage'
import StatusBadge from '../../components/common/StatusBadge'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatDateTime, formatPrice } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'

const STEPS = [
  { key: 'Pending', label: 'Order received', icon: Clock },
  { key: 'Accepted', label: 'Accepted', icon: Check },
  { key: 'Preparing', label: 'Preparing', icon: ChefHat },
  { key: 'On the way', label: 'On the way', icon: Bike },
  { key: 'Delivered', label: 'Delivered', icon: PackageCheck },
]

export default function OrderTrackingPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  usePageTitle(`Order #${id}`)
  const { currentUser } = useSelector((state) => state.auth)
  const order = useSelector((state) => state.orders.items.find((o) => o.id === id))
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (!order || (currentUser?.role !== 'admin' && order.userId !== currentUser?.id)) {
    return (
      <div className="fe-container py-10">
        <EmptyState icon={PackageCheck} title="Order not found" description="We couldn't find this order in your account." actionLabel="My orders" actionTo="/orders" />
      </div>
    )
  }

  const stepIndex = STEPS.findIndex((s) => s.key === order.status)
  const isCancelled = order.status === 'Cancelled'

  return (
    <div className="fe-container py-8">
      <button type="button" onClick={() => navigate(-1)} className="mb-5 inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-500">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">Order #{order.id}</h1>
          <p className="mt-1 text-xs text-slate-400">Placed {formatDateTime(order.createdAt)} · Last update {formatDateTime(order.updatedAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="fe-card p-5 sm:p-7">
            <h2 className="mb-6 text-base font-extrabold text-navy-800 dark:text-white">Delivery status</h2>
            {isCancelled ? (
              <div className="flex items-center gap-3 rounded-2xl bg-rose-50 p-5 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                <XCircle className="h-6 w-6 shrink-0" />
                <div>
                  <p className="text-sm font-extrabold">This order was cancelled</p>
                  <p className="text-xs">You can reorder these dishes from your order history.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
                {STEPS.map((step, idx) => {
                  const Icon = step.icon
                  const done = idx <= stepIndex
                  const current = idx === stepIndex
                  return (
                    <div key={step.key} className="flex flex-col items-center text-center">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                        done ? 'bg-brand-500 text-white shadow-glow' : 'bg-slate-100 text-slate-300 dark:bg-navy-700 dark:text-slate-500'
                      } ${current ? 'ring-4 ring-brand-500/20' : ''}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className={`mt-2 text-[11px] font-bold ${done ? 'text-navy-800 dark:text-white' : 'text-slate-400'}`}>{step.label}</p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="fe-card p-5 sm:p-6">
            <h2 className="mb-4 text-base font-extrabold text-navy-800 dark:text-white">Items</h2>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="flex items-center gap-3">
                  <SmartImage src={item.image} alt={item.name} className="h-14 w-14 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy-800 dark:text-white">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <span className="text-sm font-extrabold text-navy-800 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="fe-card p-5">
            <h3 className="mb-4 text-sm font-extrabold text-navy-800 dark:text-white">Delivery details</h3>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" /> {order.address}</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-brand-500" /> {order.phone}</p>
              <p className="flex items-center gap-2"><CreditCard className="h-4 w-4 shrink-0 text-brand-500" /> {order.paymentMethod === 'cash' ? 'Cash on delivery' : 'Card on delivery'}</p>
              {order.note && <p className="rounded-xl bg-slate-50 p-3 dark:bg-navy-900">“{order.note}”</p>}
            </div>
          </div>

          <div className="fe-card p-5">
            <h3 className="mb-4 text-sm font-extrabold text-navy-800 dark:text-white">Payment summary</h3>
            <div className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex justify-between"><span>Subtotal</span><span className="font-bold">{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && <div className="flex justify-between text-emerald-600"><span>Promo discount</span><span className="font-bold">-{formatPrice(order.discount)}</span></div>}
              {order.cashbackUsed > 0 && <div className="flex justify-between text-brand-500"><span>Cashback used</span><span className="font-bold">-{formatPrice(order.cashbackUsed)}</span></div>}
              <div className="flex justify-between"><span>Delivery</span><span className="font-bold">{order.deliveryFee ? formatPrice(order.deliveryFee) : 'Free'}</span></div>
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-extrabold text-navy-800 dark:border-navy-700 dark:text-white">
                <span>Total</span><span className="text-brand-500">{formatPrice(order.total)}</span>
              </div>
              <p className="flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-2 font-bold text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <Gift className="h-4 w-4" /> Cashback earned: {formatPrice(order.cashbackEarned || 0)}
              </p>
            </div>
          </div>

          {['Pending', 'Accepted'].includes(order.status) && (
            <button type="button" onClick={() => setConfirmOpen(true)} className="fe-btn-outline w-full !text-rose-500">
              <X className="h-4 w-4" /> Cancel order
            </button>
          )}
          <Link to="/orders" className="block text-center text-xs font-bold text-slate-500 hover:text-brand-500">← All orders</Link>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Cancel this order?"
        message={`Order #${order.id} will be marked as cancelled.`}
        confirmLabel="Cancel order"
        onConfirm={() => {
          dispatch(cancelOrder(order.id))
          setConfirmOpen(false)
          toast.success('Order cancelled')
        }}
      />
    </div>
  )
}
