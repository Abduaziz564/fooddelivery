import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { User as UserIcon, MapPin, Phone, Gift, ShoppingBag, Heart, ShieldCheck, LogOut, Save } from 'lucide-react'
import toast from 'react-hot-toast'
import { updateProfileDemo, logout } from '../../features/auth/authSlice'
import { formatPrice, formatDate } from '../../utils/format'
import { usePageTitle } from '../../hooks/usePageTitle'
import { useT } from '../../hooks/useT'

export default function ProfilePage() {
  usePageTitle('Profile')
  const t = useT()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser } = useSelector((state) => state.auth)
  const orders = useSelector((state) => state.orders.items.filter((o) => o.userId === currentUser?.id))
  const favoritesCount = useSelector((state) => state.favorites.items.length)

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || '',
  })
  const [errors, setErrors] = useState({})

  if (!currentUser) return null

  const totalSpent = orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + Number(o.total || 0), 0)

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Enter a valid phone number.'
    if (form.address.trim().length < 6) next.address = 'Enter a complete address.'
    setErrors(next)
    if (Object.keys(next).length) return toast.error('Please fix the highlighted fields')
    dispatch(updateProfileDemo({
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
    }))
    toast.success('Profile updated successfully')
  }

  return (
    <div className="fe-container py-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-800 sm:text-3xl dark:text-white">{t('profile')}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage your account and delivery details</p>
        </div>
        <button
          type="button"
          onClick={() => { dispatch(logout()); toast.success('Signed out'); navigate('/') }}
          className="fe-btn-outline !py-2.5 text-xs !text-rose-500"
        >
          <LogOut className="h-4 w-4" /> {t('logout')}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5">
          <div className="fe-card overflow-hidden">
            <div className="bg-gradient-to-r from-navy-900 to-navy-800 px-6 py-8 text-white">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500 text-2xl font-extrabold shadow-glow">
                {currentUser.name?.slice(0, 1).toUpperCase()}
              </div>
              <h2 className="mt-4 text-lg font-extrabold">{currentUser.name}</h2>
              <p className="text-xs text-slate-400">{currentUser.email}</p>
              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">
                <ShieldCheck className="h-3 w-3 text-brand-400" /> {currentUser.role}
              </span>
            </div>
            <div className="space-y-3 p-5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-500" /> {currentUser.phone || 'Not set'}</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-500" /> {currentUser.address || 'Not set'}</p>
              <p className="flex items-center gap-2"><UserIcon className="h-4 w-4 text-brand-500" /> Member since {formatDate(currentUser.createdAt)}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 p-5 text-white shadow-glow">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80"><Gift className="h-4 w-4" /> {t('cashback')} balance</p>
            <p className="mt-2 text-3xl font-extrabold">{formatPrice(currentUser.cashback || 0)}</p>
            <p className="mt-1 text-[11px] text-white/80">Earn 5% cashback on every order and spend it at checkout.</p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Orders', value: orders.length, icon: ShoppingBag },
              { label: 'Total spent', value: formatPrice(totalSpent), icon: Gift },
              { label: 'Favorites', value: favoritesCount, icon: Heart },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="fe-card p-4">
                <Icon className="h-5 w-5 text-brand-500" />
                <p className="mt-3 truncate text-lg font-extrabold text-navy-800 dark:text-white">{value}</p>
                <p className="text-[11px] font-semibold text-slate-400">{label}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSave} className="fe-card p-5 sm:p-6">
            <h3 className="mb-5 text-base font-extrabold text-navy-800 dark:text-white">Edit profile</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="fe-label">Full name</label>
                <input value={form.name} onChange={(e) => setField('name', e.target.value)} className="fe-input" />
                {errors.name && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="fe-label">Email (demo account)</label>
                <input value={currentUser.email} disabled className="fe-input opacity-60" />
              </div>
              <div>
                <label className="fe-label">Phone number</label>
                <input value={form.phone} onChange={(e) => setField('phone', e.target.value)} className="fe-input" />
                {errors.phone && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.phone}</p>}
              </div>
              <div>
                <label className="fe-label">Role</label>
                <input value={currentUser.role} disabled className="fe-input capitalize opacity-60" />
              </div>
              <div className="sm:col-span-2">
                <label className="fe-label">Delivery address</label>
                <input value={form.address} onChange={(e) => setField('address', e.target.value)} className="fe-input" />
                {errors.address && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.address}</p>}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" className="fe-btn-primary"><Save className="h-4 w-4" /> Save changes</button>
              {currentUser.role === 'admin' && (
                <Link to="/admin" className="fe-btn-dark"><ShieldCheck className="h-4 w-4" /> Open admin panel</Link>
              )}
            </div>
          </form>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
            <strong>Demo security notice:</strong> {t('demoNotice')}. Passwords are never stored in plain text; demo accounts use a local demo-only hash.
          </div>
        </div>
      </div>
    </div>
  )
}
