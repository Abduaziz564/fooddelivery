import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ShoppingBag, CheckCircle2, Wallet, Users, ArrowRight, Flame } from 'lucide-react'
import { selectAdminStats } from '../../features/orders/ordersSlice'
import StatCard from '../../components/admin/StatCard'
import RevenueChart from '../../components/admin/RevenueChart'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import StatusBadge from '../../components/common/StatusBadge'
import SmartImage from '../../components/common/SmartImage'
import { formatDateTime, formatPrice } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminDashboardPage() {
  usePageTitle('Dashboard')
  const stats = useSelector(selectAdminStats)
  const orders = useSelector((state) => state.orders.items)

  return (
    <div>
      <AdminPageHeader
        title="Dashboard overview"
        subtitle="Everything happening across your FoodExpress marketplace"
        action={<Link to="/admin/orders" className="fe-btn-primary text-xs">View orders <ArrowRight className="h-4 w-4" /></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total orders" value={stats.totalOrders} icon={ShoppingBag} tone="brand" sub={`${stats.pendingOrders} awaiting action`} />
        <StatCard title="Delivered orders" value={stats.deliveredOrders} icon={CheckCircle2} tone="emerald" sub="Successfully completed" />
        <StatCard title="Revenue (delivered)" value={formatPrice(stats.totalRevenue)} icon={Wallet} tone="sky" sub="From delivered orders only" />
        <StatCard title="Total customers" value={stats.totalUsers} icon={Users} tone="violet" sub="Registered demo users" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart data={stats.revenueByDay} />
        </div>
        <div className="fe-card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
              <Flame className="h-5 w-5 text-brand-500" /> Popular products
            </h3>
            <Link to="/admin/products" className="text-xs font-bold text-brand-500 hover:underline">Manage</Link>
          </div>
          {stats.popularProducts.length ? (
            <div className="space-y-4">
              {stats.popularProducts.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-3">
                  <span className="w-4 text-xs font-extrabold text-slate-400">{idx + 1}</span>
                  <SmartImage src={item.image} alt={item.name} className="h-11 w-11 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-navy-800 dark:text-white">{item.name}</p>
                    <p className="text-[11px] text-slate-400">{item.quantity} sold · {formatPrice(item.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-xs text-slate-400">No sales data yet.</p>
          )}
        </div>
      </div>

      <div className="fe-card mt-6 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-navy-700">
          <h3 className="text-base font-extrabold text-navy-800 dark:text-white">Recent orders</h3>
          <Link to="/admin/orders" className="text-xs font-bold text-brand-500 hover:underline">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:bg-navy-900/50">
              <tr>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Items</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
              {orders.slice(0, 6).map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-700/30">
                  <td className="px-5 py-3.5 font-extrabold text-navy-800 dark:text-white">#{order.id}</td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{order.customerName}</td>
                  <td className="px-5 py-3.5 text-slate-400">{formatDateTime(order.createdAt)}</td>
                  <td className="px-5 py-3.5 text-slate-500">{order.items.length} items</td>
                  <td className="px-5 py-3.5 font-extrabold text-navy-800 dark:text-white">{formatPrice(order.total)}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={order.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
