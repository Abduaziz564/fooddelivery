import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { formatPrice } from '../../utils/format'

export default function RevenueChart({ data }) {
  return (
    <div className="fe-card p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-navy-800 dark:text-white">Revenue overview</h3>
          <p className="text-xs text-slate-400">Last 7 days of orders</p>
        </div>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-extrabold text-brand-500 dark:bg-brand-500/15">
          Live demo data
        </span>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="feRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B2C" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#FF6B2C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={52} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 30px rgba(15,23,42,0.15)', fontSize: 12 }}
              formatter={(value) => [formatPrice(value), 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#FF6B2C" strokeWidth={3} fill="url(#feRevenue)" activeDot={{ r: 5, fill: '#FF6B2C' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
