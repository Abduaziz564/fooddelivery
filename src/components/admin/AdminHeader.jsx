import { useDispatch, useSelector } from 'react-redux'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { Menu, Sun, Moon, LogOut, Globe, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { logout } from '../../features/auth/authSlice'
import { toggleMode, setLanguage } from '../../features/theme/themeSlice'
import { LANGUAGES, translate } from '../../utils/i18n'
import { useT } from '../../hooks/useT'

const titles = {
  '/admin': 'dashboard',
  '/admin/products': 'manageProducts',
  '/admin/restaurants': 'manageRestaurants',
  '/admin/orders': 'manageOrders',
  '/admin/users': 'manageUsers',
  '/admin/promos': 'promoCodes',
  '/admin/banners': 'banners',
  '/admin/settings': 'settings',
}

export default function AdminHeader({ onMenuClick }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const t = useT()
  const location = useLocation()
  const { mode, language } = useSelector((state) => state.theme)
  const { currentUser } = useSelector((state) => state.auth)
  const title = translate(titles[location.pathname] || 'dashboard', language)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Signed out successfully')
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-slate-100 bg-white/95 px-4 backdrop-blur-xl dark:border-navy-700 dark:bg-navy-900/95 sm:px-6">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onMenuClick} className="rounded-xl p-2 text-navy-800 hover:bg-slate-100 dark:text-white dark:hover:bg-navy-800 lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-navy-800 dark:text-white">{title}</h1>
          <p className="hidden text-[11px] font-medium text-slate-400 sm:block">FoodExpress control center</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-navy-800 sm:flex">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => dispatch(setLanguage(lang.code))}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
                language === lang.code ? 'bg-white text-brand-500 shadow-sm dark:bg-navy-700' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => dispatch(toggleMode())} className="rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800" aria-label="Toggle theme">
          {mode === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
        </button>
        <Link to="/" className="hidden rounded-xl px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800 sm:inline-flex">
          <Globe className="mr-1.5 h-4 w-4" /> Storefront
        </Link>
        <div className="hidden h-8 w-px bg-slate-200 dark:bg-navy-700 sm:block" />
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-xs font-extrabold text-white">
            {currentUser?.name?.slice(0, 1).toUpperCase() || 'A'}
          </span>
          <div className="hidden text-left md:block">
            <p className="max-w-[130px] truncate text-xs font-extrabold text-navy-800 dark:text-white">{currentUser?.name}</p>
            <p className="flex items-center gap-1 text-[10px] font-bold text-brand-500"><ShieldCheck className="h-3 w-3" /> Admin</p>
          </div>
        </div>
        <button type="button" onClick={handleLogout} className="rounded-xl p-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10" aria-label="Logout" title={t('logout')}>
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
