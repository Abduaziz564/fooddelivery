import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useNavigate, useLocation, Link } from 'react-router-dom'
import { UtensilsCrossed, Mail, Lock, ArrowRight, ShieldCheck, User as UserIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { loginDemo } from '../../features/auth/authSlice'
import { usePageTitle } from '../../hooks/usePageTitle'

export default function LoginPage() {
  usePageTitle('Sign in')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser } = useSelector((state) => state.auth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const from = location.state?.from

  if (currentUser && !from) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/'} replace />
  }

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    if (!form.password) next.password = 'Password is required.'
    setErrors(next)
    if (Object.keys(next).length) return

    const result = dispatch(loginDemo(form.email, form.password))
    if (!result.ok) return toast.error(result.error)
    toast.success(`Welcome back, ${result.user.name}!`)
    if (from) navigate(from, { replace: true })
    else navigate(result.user.role === 'admin' ? '/admin' : '/', { replace: true })
  }

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@foodexpress.uz', password: 'admin123' })
    else setForm({ email: 'user@foodexpress.uz', password: 'user123' })
    setErrors({})
  }

  return (
    <div className="fe-container py-10 sm:py-14">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl bg-white shadow-card-hover dark:bg-navy-800 lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-navy-900 p-9 text-white lg:flex">
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
          <Link to="/" className="relative flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500"><UtensilsCrossed className="h-5 w-5" /></span>
            <span className="text-lg font-extrabold">Food<span className="text-brand-500">Express</span></span>
          </Link>
          <div className="relative">
            <h2 className="text-3xl font-extrabold leading-tight">Welcome back to the good stuff.</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Sign in to track your orders, collect 5% cashback, save favorites and manage your delivery profile.
            </p>
          </div>
          <p className="relative flex items-center gap-2 text-[11px] font-semibold text-slate-400">
            <ShieldCheck className="h-4 w-4 text-brand-400" /> Frontend-only demo authentication
          </p>
        </div>

        <div className="p-7 sm:p-9">
          <h1 className="text-2xl font-extrabold text-navy-800 dark:text-white">Sign in</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Use a demo account below to explore FoodExpress</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="fe-label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="you@example.uz" className="fe-input !pl-10" />
              </div>
              {errors.email && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.email}</p>}
            </div>
            <div>
              <label className="fe-label">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input type="password" value={form.password} onChange={(e) => setField('password', e.target.value)} placeholder="••••••••" className="fe-input !pl-10" />
              </div>
              {errors.password && <p className="mt-1 text-xs font-semibold text-rose-500">{errors.password}</p>}
            </div>
            <button type="submit" className="fe-btn-primary w-full">
              Sign in <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-7 rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 p-4 dark:border-brand-500/30 dark:bg-brand-500/5">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">Demo accounts · click to fill</p>
            <div className="space-y-2">
              <button type="button" onClick={() => fillDemo('admin')} className="flex w-full items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-left text-xs shadow-sm transition hover:ring-2 hover:ring-brand-500 dark:bg-navy-900">
                <span className="flex items-center gap-2 font-bold text-navy-800 dark:text-white"><ShieldCheck className="h-4 w-4 text-brand-500" /> Admin</span>
                <span className="text-[11px] text-slate-500">admin@foodexpress.uz / admin123</span>
              </button>
              <button type="button" onClick={() => fillDemo('customer')} className="flex w-full items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-left text-xs shadow-sm transition hover:ring-2 hover:ring-brand-500 dark:bg-navy-900">
                <span className="flex items-center gap-2 font-bold text-navy-800 dark:text-white"><UserIcon className="h-4 w-4 text-brand-500" /> Customer</span>
                <span className="text-[11px] text-slate-500">user@foodexpress.uz / user123</span>
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
            New to FoodExpress? <Link to="/register" className="font-extrabold text-brand-500 hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
