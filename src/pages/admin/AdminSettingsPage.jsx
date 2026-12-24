import { useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Sun, Moon, Globe, Database, RotateCcw, ShieldCheck, Info } from 'lucide-react'
import toast from 'react-hot-toast'
import { setMode, setLanguage } from '../../features/theme/themeSlice'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import ConfirmDialog from '../../components/common/ConfirmDialog'
import { LANGUAGES } from '../../utils/i18n'
import { formatPrice } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function AdminSettingsPage() {
  usePageTitle('Settings')
  const dispatch = useDispatch()
  const { mode, language } = useSelector((state) => state.theme)
  const productCount = useSelector((state) => state.products.items.length)
  const restaurantCount = useSelector((state) => state.restaurants.items.length)
  const orderCount = useSelector((state) => state.orders.items.length)
  const userCount = useSelector((state) => state.users.items.length)
  const promoCount = useSelector((state) => state.promo.items.length)
  const bannerCount = useSelector((state) => state.banners.items.length)
  const counts = useMemo(() => ({
    products: productCount,
    restaurants: restaurantCount,
    orders: orderCount,
    users: userCount,
    promos: promoCount,
    banners: bannerCount,
  }), [productCount, restaurantCount, orderCount, userCount, promoCount, bannerCount])
  const [resetOpen, setResetOpen] = useState(false)

  const handleReset = () => {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith('foodexpress:v1:'))
      .forEach((key) => window.localStorage.removeItem(key))
    toast.success('Demo data reset. Reloading…')
    setTimeout(() => window.location.reload(), 500)
  }

  return (
    <div>
      <AdminPageHeader title="Settings" subtitle="Appearance, localization and local demo data controls" />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="fe-card p-5 sm:p-6">
          <h3 className="mb-5 flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
            <Sun className="h-5 w-5 text-brand-500" /> Appearance
          </h3>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Theme mode</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'light', label: 'Light mode', icon: Sun },
              { value: 'dark', label: 'Dark mode', icon: Moon },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => { dispatch(setMode(value)); toast.success(`${label} enabled`) }}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-xs font-extrabold transition ${
                  mode === value ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : 'border-slate-200 text-slate-600 hover:border-brand-200 dark:border-navy-700 dark:text-slate-300'
                }`}
              >
                <Icon className="h-5 w-5" /> {label}
              </button>
            ))}
          </div>

          <p className="mb-3 mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">Default storefront language</p>
          <div className="flex gap-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => { dispatch(setLanguage(lang.code)); toast.success(`Language set to ${lang.code.toUpperCase()}`) }}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                  language === lang.code ? 'bg-navy-800 text-white dark:bg-brand-500' : 'bg-slate-100 text-slate-600 dark:bg-navy-700 dark:text-slate-300'
                }`}
              >
                <Globe className="h-3.5 w-3.5" /> {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fe-card p-5 sm:p-6">
          <h3 className="mb-5 flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
            <Database className="h-5 w-5 text-brand-500" /> Local demo data
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Object.entries(counts).map(([key, value]) => (
              <div key={key} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-navy-900/60">
                <p className="text-xl font-extrabold text-navy-800 dark:text-white">{value}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{key}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            All catalog changes, orders, cart items and preferences are stored in your browser’s localStorage and restored on reload.
          </p>
          <button type="button" onClick={() => setResetOpen(true)} className="fe-btn-outline mt-5 !text-rose-500">
            <RotateCcw className="h-4 w-4" /> Reset all demo data
          </button>
        </div>

        <div className="fe-card p-5 sm:p-6 lg:col-span-2">
          <h3 className="mb-4 flex items-center gap-2 text-base font-extrabold text-navy-800 dark:text-white">
            <ShieldCheck className="h-5 w-5 text-brand-500" /> Demo authentication & cashback
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 text-xs dark:bg-navy-900/60">
              <p className="font-extrabold text-navy-800 dark:text-white">Demo credentials</p>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Admin: <strong>admin@foodexpress.uz</strong> / <strong>admin123</strong></p>
              <p className="mt-1 text-slate-500 dark:text-slate-400">Customer: <strong>user@foodexpress.uz</strong> / <strong>user123</strong></p>
            </div>
            <div className="rounded-2xl bg-brand-50/70 p-4 text-xs dark:bg-brand-500/10">
              <p className="font-extrabold text-navy-800 dark:text-white">Loyalty program</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">Customers earn <strong>5% cashback</strong> on every order ({formatPrice(50000)} order = {formatPrice(2500)} cashback), redeemable at checkout up to 50% of the order total.</p>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            This is a frontend-only demo. Authentication is simulated locally and is not production security. Never use these patterns with real credentials or payments.
          </p>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset all demo data?"
        message="This will clear your local cart, orders, edits, favorites and theme settings, then restore the original demo dataset."
        confirmLabel="Reset data"
        onConfirm={() => { setResetOpen(false); handleReset() }}
      />
    </div>
  )
}
