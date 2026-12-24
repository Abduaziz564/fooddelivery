import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  LayoutDashboard, UtensilsCrossed, Store, ClipboardList, Users,
  Tag, Images, Settings, ArrowLeft, ShieldCheck, X,
} from 'lucide-react'
import { useT } from '../../hooks/useT'

const links = [
  { to: '/admin', labelKey: 'dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', labelKey: 'manageProducts', icon: UtensilsCrossed },
  { to: '/admin/restaurants', labelKey: 'manageRestaurants', icon: Store },
  { to: '/admin/orders', labelKey: 'manageOrders', icon: ClipboardList },
  { to: '/admin/users', labelKey: 'manageUsers', icon: Users },
  { to: '/admin/promos', labelKey: 'promoCodes', icon: Tag },
  { to: '/admin/banners', labelKey: 'banners', icon: Images },
  { to: '/admin/settings', labelKey: 'settings', icon: Settings },
]

export default function Sidebar({ mobileOpen, onClose }) {
  const t = useT()
  const pendingCount = useSelector((state) => state.orders.items.filter((o) => o.status === 'Pending').length)

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy-900 text-slate-300 transition-transform duration-300 lg:static lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5 py-4">
          <NavLink to="/admin" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-glow">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-base font-extrabold text-white">
              Food<span className="text-brand-500">Express</span>
              <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider">Admin</span>
            </span>
          </NavLink>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 lg:hidden" aria-label="Close sidebar">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">Management</p>
          {links.map(({ to, labelKey, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-glow'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" />
              <span>{t(labelKey)}</span>
              {to === '/admin/orders' && pendingCount > 0 && (
                <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-navy-900">
                  {pendingCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <NavLink to="/" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-400 transition hover:bg-white/5 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to customer store
          </NavLink>
          <p className="mt-3 rounded-xl bg-white/5 px-3 py-2 text-[10px] leading-relaxed text-slate-500">
            Frontend-only demo dashboard. All changes are saved locally in your browser.
          </p>
        </div>
      </aside>
    </>
  )
}
