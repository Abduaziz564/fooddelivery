import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useNavigate, Link } from 'react-router-dom'
import { UtensilsCrossed, User as UserIcon, Mail, Phone, Lock, MapPin, ArrowRight, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { registerDemo } from '../../features/auth/authSlice'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function RegisterPage() {
  usePageTitle('Register')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser } = useSelector((state) => state.auth)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})

  if (currentUser) return <Navigate to="/" replace />

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Enter a valid phone number.'
    if (form.address.trim().length < 6) next.address = 'Enter your delivery address.'
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters (demo only).'
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match.'
    setErrors(next)
    if (Object.keys(next).length) return toast.error('Please fix the highlighted fields')

    const result = dispatch(registerDemo(form))
    if (!result.ok) return toast.error(result.error)
    toast.success('Account created! Welcome to FoodExpress.')
    navigate('/', { replace: true })
  }

  return (
    <div className="fe-container py-10 sm:py-14">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl bg-white shadow-card-hover dark:bg-navy-800 lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand-500 to-brand-600 p-9 text-white lg:flex">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <Link to="/" className="relative flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20"><UtensilsCrossed className="h-5 w-5" /></span>
            <span className="text-lg font-extrabold">Food<span className="text-white">Express</span></span>
          </Link>
          <div className="relative">
            <h2 className="text-3xl font-extrabold leading-tight">Good food is just a few taps away.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Join FoodExpress to unlock 5% cashback on every order, favorite dishes and instant order tracking.
            </p>
          </div>
          <p className="relative flex items-center gap-2 text-[11px] font-semibold text-white/80">
            <ShieldCheck className="h-4 w-4" /> Demo registration — no real passwords stored
          </p>
        </div>

        <div className="p-7 sm:p-9">
          <h1 className="text-2xl font-extrabold text-navy-800 dark:text-white">Create account</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Fill in your details to get started</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
            <div>
              <label className="fe-label">Full name</label>
              <div className="relative"><UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="Aziz Karimov" className="fe-input !pl-10" />
              </div>
              {errors.name && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.name}</p>}
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="fe-label">Email</label>
                <div className="relative"><Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="you@example.uz" className="fe-input !pl-10" />
                </div>
                {errors.email && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.email}</p>}
              </div>
              <div>
                <label className="fe-label">Phone</label>
                <div className="relative"><Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="+998 90 123 45 67" className="fe-input !pl-10" />
                </div>
                {errors.phone && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <label className="fe-label">Delivery address</label>
              <div className="relative"><MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={form.address} onChange={(e) => setField('address', e.target.value)} placeholder="Street, building, apartment" className="fe-input !pl-10" />
              </div>
              {errors.address && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.address}</p>}
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="fe-label">Password</label>
                <div className="relative"><Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input type="password" value={form.password} onChange={(e) => setField('password', e.target.value)} placeholder="••••••" className="fe-input !pl-10" />
                </div>
                {errors.password && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.password}</p>}
              </div>
              <div>
                <label className="fe-label">Confirm password</label>
                <div className="relative"><Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input type="password" value={form.confirm} onChange={(e) => setField('confirm', e.target.value)} placeholder="••••••" className="fe-input !pl-10" />
                </div>
                {errors.confirm && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.confirm}</p>}
              </div>
            </div>
            <button type="submit" className="fe-btn-primary mt-2 w-full">
              Create account <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
            Already have an account? <Link to="/login" className="font-extrabold text-brand-500 hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
