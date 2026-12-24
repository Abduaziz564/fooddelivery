import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ShoppingBag, Heart, Sun, Moon, Search, Menu, X, User as UserIcon,
  LogOut, Shield, ChevronDown, Globe, UtensilsCrossed,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { logout } from '../../features/auth/authSlice'
import { setFilter } from '../../features/filters/filterSlice'
import { selectCartTotals } from '../../features/cart/cartSlice'
import { toggleMode, setLanguage } from '../../features/theme/themeSlice'
import { LANGUAGES } from '../../utils/i18n'
import { useT } from '../../hooks/useT'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const t = useT()
  const { currentUser } = useSelector((state) => state.auth)
  const { totalQuantity } = useSelector(selectCartTotals)
  const favoritesCount = useSelector((state) => state.favorites.items.length)
  const { mode, language } = useSelector((state) => state.theme)
  const search = useSelector((state) => state.filters.search)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
    setUserMenuOpen(false)
    setLangOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/products')
  }

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Signed out successfully')
    navigate('/')
  }

  const navItems = [
    { to: '/', label: t('home'), end: true },
    { to: '/restaurants', label: t('restaurants') },
    { to: '/products', label: t('products') },
    { to: '/orders', label: t('orders') },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-xl dark:border-navy-800 dark:bg-navy-900/95">
      <div className="fe-container flex h-16 items-center gap-3 sm:h-[72px] sm:gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-glow">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-navy-800 dark:text-white">
            Food<span className="text-brand-500">Express</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy-800 dark:text-slate-300 dark:hover:bg-navy-800'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="relative ml-auto hidden max-w-xs flex-1 md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => dispatch(setFilter({ key: 'search', value: e.target.value }))}
            placeholder={t('search')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-medium outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:focus:bg-navy-800"
          />
        </form>

        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1 rounded-xl p-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
              aria-label="Language"
            >
              <Globe className="h-4 w-4" /> {language.toUpperCase()}
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-28 overflow-hidden rounded-xl border border-slate-100 bg-white p-1 shadow-xl dark:border-navy-700 dark:bg-navy-800">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => { dispatch(setLanguage(lang.code)); setLangOpen(false) }}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-bold transition ${
                      language === lang.code ? 'bg-brand-500 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-700'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleMode())}
            className="rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800"
            aria-label="Toggle theme"
          >
            {mode === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
          </button>

          <Link
            to="/favorites"
            className="relative hidden rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800 sm:block"
            aria-label="Favorites"
          >
            <Heart className="h-5 w-5" />
            {favoritesCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-extrabold text-white">
                {favoritesCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative rounded-xl bg-navy-800 p-2.5 text-white transition hover:bg-brand-500 dark:bg-brand-500 dark:hover:bg-brand-600"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalQuantity > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-extrabold text-white ring-2 ring-white dark:ring-navy-900">
                {totalQuantity}
              </span>
            )}
          </Link>

          {currentUser ? (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-xs font-extrabold text-brand-600 dark:bg-brand-500/15">
                  {currentUser.name?.slice(0, 1).toUpperCase()}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl dark:border-navy-700 dark:bg-navy-800">
                  <div className="border-b border-slate-100 px-3 py-2 dark:border-navy-700">
                    <p className="truncate text-xs font-extrabold text-navy-800 dark:text-white">{currentUser.name}</p>
                    <p className="truncate text-[11px] text-slate-400">{currentUser.email}</p>
                  </div>
                  <Link to="/profile" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-700">
                    <UserIcon className="h-4 w-4" /> {t('profile')}
                  </Link>
                  <Link to="/orders" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-700">
                    <ShoppingBag className="h-4 w-4" /> {t('orders')}
                  </Link>
                  {currentUser.role === 'admin' && (
                    <Link to="/admin" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10">
                      <Shield className="h-4 w-4" /> {t('admin')} panel
                    </Link>
                  )}
                  <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                    <LogOut className="h-4 w-4" /> {t('logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="fe-btn-primary hidden !px-4 !py-2.5 text-xs sm:inline-flex">
              {t('login')}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl p-2.5 text-navy-800 transition hover:bg-slate-100 dark:text-white dark:hover:bg-navy-800 lg:hidden"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 dark:border-navy-800 dark:bg-navy-900 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4 md:hidden">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => dispatch(setFilter({ key: 'search', value: e.target.value }))}
              placeholder={t('search')}
              className="fe-input !py-2.5 !pl-10 text-xs"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-bold ${
                    isActive ? 'bg-brand-500 text-white' : 'bg-slate-100 text-navy-700 dark:bg-navy-800 dark:text-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/favorites" className="rounded-xl bg-slate-100 px-4 py-3 text-sm font-bold text-navy-700 dark:bg-navy-800 dark:text-slate-200">
              {t('favorites')} ({favoritesCount})
            </Link>
            <Link to="/profile" className="rounded-xl bg-slate-100 px-4 py-3 text-sm font-bold text-navy-700 dark:bg-navy-800 dark:text-slate-200">
              {t('profile')}
            </Link>
            {currentUser?.role === 'admin' && (
              <Link to="/admin" className="rounded-xl bg-brand-50 px-4 py-3 text-sm font-bold text-brand-600 dark:bg-brand-500/15">
                Admin panel
              </Link>
            )}
            {currentUser ? (
              <button type="button" onClick={handleLogout} className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 dark:bg-rose-500/10">
                {t('logout')}
              </button>
            ) : (
              <Link to="/login" className="rounded-xl bg-brand-500 px-4 py-3 text-sm font-bold text-white">
                {t('login')}
              </Link>
            )}
          </div>
          <div className="mt-4 flex items-center gap-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => dispatch(setLanguage(lang.code))}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  language === lang.code ? 'bg-navy-800 text-white dark:bg-white dark:text-navy-900' : 'bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
