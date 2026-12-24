import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ClipboardList, ArrowRight, RotateCcw, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { cancelOrder } from '../../features/orders/ordersSlice'
import { addToCart } from '../../features/cart/cartSlice'
import SmartImage from '../../components/common/SmartImage'
import StatusBadge from '../../components/common/StatusBadge'
import EmptyState from '../../components/common/EmptyState'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { formatDateTime, formatPrice } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function OrderHistoryPage() {
  usePageTitle('Orders')
  const t = useT()
  const dispatch = useDispatch()
  const { currentUser } = useSelector((state) => state.auth)
  const orders = useSelector((state) => state.orders.items.filter((o) => o.userId === currentUser?.id))
  const products = useSelector((state) => state.products.items)
  const [cancelTarget, setCancelTarget] = useState(null)

  const reorder = (order) => {
    let added = 0
    order.items.forEach((item) => {
      if (products.some((p) => p.id === item.productId)) {
        for (let i = 0; i < item.quantity; i += 1) {
          dispatch(addToCart(item.productId))
          added += 1
        }
      }
    })
    toast.success(added ? `${added} items added back to cart` : 'These dishes are no longer available')
  }

  return (
    <div className="fe-container py-8">
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('orders')}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track and manage all your FoodExpress orders</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState icon={ClipboardList} title={t('emptyOrders')} description="Once you place an order, you'll be able to track it here in real time." actionLabel="Explore menu" actionTo="/products" />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="fe-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-navy-700">
                <div>
                  <p className="text-sm font-extrabold text-navy-800 dark:text-white">#{order.id}</p>
                  <p className="text-[11px] text-slate-400">{formatDateTime(order.createdAt)} · {order.items.length} items</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.status} />
                  <span className="text-base font-extrabold text-brand-500">{formatPrice(order.total)}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 py-4">
                <div className="flex -space-x-2">
                  {order.items.slice(0, 4).map((item, idx) => (
                    <SmartImage key={`${item.productId}-${idx}`} src={item.image} alt={item.name} className="h-11 w-11 rounded-xl border-2 border-white object-cover dark:border-navy-800" />
                  ))}
                </div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-navy-700">
                <Link to={`/orders/${order.id}`} className="fe-btn-primary !py-2 text-xs">
                  Track order <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button type="button" onClick={() => reorder(order)} className="fe-btn-outline !py-2 text-xs">
                  <RotateCcw className="h-3.5 w-3.5" /> Reorder
                </button>
                {['Pending', 'Accepted'].includes(order.status) && (
                  <button type="button" onClick={() => setCancelTarget(order)} className="fe-btn-ghost !py-2 text-xs !text-rose-500">
                    <XCircle className="h-3.5 w-3.5" /> Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel this order?"
        message={`Order #${cancelTarget?.id} will be cancelled. You can place a new order anytime.`}
        confirmLabel="Cancel order"
        onConfirm={() => {
          dispatch(cancelOrder(cancelTarget.id))
          setCancelTarget(null)
          toast.success('Order cancelled')
        }}
      />
    </div>
  )
}
