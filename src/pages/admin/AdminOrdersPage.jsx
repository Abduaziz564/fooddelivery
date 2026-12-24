import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Search, ClipboardList, Check, XCircle, Eye } from 'lucide-react'
import toast from 'react-hot-toast'
import { updateOrderStatus, cancelOrder } from '../../features/orders/ordersSlice'
import { ORDER_STATUSES, formatDateTime, formatPrice } from '../../utils/format'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import StatusBadge from '../../components/common/StatusBadge'
import Modal from '../../components/common/Modal'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import SmartImage from '../../components/common/SmartImage'
import EmptyState from '../../components/common/EmptyState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { useTemporaryLoading } from '../../hooks/useTemporaryLoading'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminOrdersPage() {
  usePageTitle('Manage orders')
  const dispatch = useDispatch()
  const loading = useTemporaryLoading(240)
  const orders = useSelector((state) => state.orders.items)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewing, setViewing] = useState(null)
  const [cancelTarget, setCancelTarget] = useState(null)

  const filtered = orders.filter((o) => {
    const q = query.trim().toLowerCase()
    return (statusFilter === 'all' || o.status === statusFilter) &&
      (!q || o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.phone?.toLowerCase().includes(q))
  })

  const changeStatus = (id, status) => {
    dispatch(updateOrderStatus({ id, status }))
    toast.success(`Order #${id} marked as ${status}`)
  }

  return (
    <div>
      <AdminPageHeader
        title="Orders management"
        subtitle="Accept incoming orders, update delivery status and handle cancellations"
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by order ID, customer or phone..." className="fe-input !pl-11" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="fe-input !w-auto min-w-[180px] text-xs font-bold">
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <TableSkeleton rows={6} /> : filtered.length ? (
        <div className="fe-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
                <tr>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-5 py-3.5">Customer</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                    <td className="px-5 py-3 font-extrabold text-navy-800 dark:text-white">#{order.id}</td>
                    <td className="px-5 py-3">
                      <p className="font-bold text-navy-800 dark:text-white">{order.customerName}</p>
                      <p className="text-[11px] text-slate-400">{order.phone}</p>
                    </td>
                    <td className="px-5 py-3 text-slate-400">{formatDateTime(order.createdAt)}</td>
                    <td className="px-5 py-3 font-extrabold text-navy-800 dark:text-white">{formatPrice(order.total)}</td>
                    <td className="px-5 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => changeStatus(order.id, e.target.value)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold outline-none focus:border-brand-500 dark:border-navy-600 dark:bg-navy-900 dark:text-white"
                        aria-label="Change order status"
                      >
                        {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        {order.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => changeStatus(order.id, 'Accepted')}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-400"
                          >
                            <Check className="h-3.5 w-3.5" /> Accept
                          </button>
                        )}
                        <button type="button" onClick={() => setViewing(order)} className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-500 dark:hover:bg-navy-700" aria-label="View order">
                          <Eye className="h-4 w-4" />
                        </button>
                        {!['Delivered', 'Cancelled'].includes(order.status) && (
                          <button type="button" onClick={() => setCancelTarget(order)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10" aria-label="Cancel order">
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={ClipboardList} title="No orders found" description="Try a different status filter or search term." actionLabel="Show all orders" onAction={() => { setQuery(''); setStatusFilter('all') }} />
      )}

      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title={viewing ? `Order #${viewing.id}` : ''} size="max-w-lg">
        {viewing && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <StatusBadge status={viewing.status} />
              <span className="text-lg font-extrabold text-brand-500">{formatPrice(viewing.total)}</span>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-xs dark:bg-navy-900/50">
              <p className="font-extrabold text-navy-800 dark:text-white">{viewing.customerName}</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">{viewing.phone}</p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">{viewing.address}</p>
              <p className="mt-1 text-slate-400">Payment: {viewing.paymentMethod === 'cash' ? 'Cash on delivery' : 'Card on delivery'}</p>
            </div>
            <div>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">Items</p>
              <div className="space-y-3">
                {viewing.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="flex items-center gap-3">
                    <SmartImage src={item.image} alt={item.name} className="h-11 w-11 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-navy-800 dark:text-white">{item.name}</p>
                      <p className="text-[11px] text-slate-400">{item.quantity} × {formatPrice(item.price)}</p>
                    </div>
                    <span className="text-xs font-extrabold">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
            {!['Delivered', 'Cancelled'].includes(viewing.status) && (
              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-navy-700">
                {ORDER_STATUSES.filter((s) => s !== 'Cancelled').map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => { changeStatus(viewing.id, s); setViewing((prev) => ({ ...prev, status: s })) }}
                    className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                      viewing.status === s ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-brand-50 dark:bg-navy-700 dark:text-slate-300'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel order?"
        message={`Order #${cancelTarget?.id} from ${cancelTarget?.customerName} will be marked as Cancelled.`}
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
